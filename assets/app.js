/* 掌上星布谷地 · 工具箱
 * 纯静态实现：无框架、无构建步骤。
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const DATA = window.FLOWER_DATA || {};
  const SPECIES = Array.isArray(DATA.species) ? DATA.species : [];
  const FLOWERS = Array.isArray(DATA.flowers) ? DATA.flowers : [];
  const QUALITIES = (Array.isArray(DATA.qualities) ? DATA.qualities.slice() : [])
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const CATEGORIES = Array.isArray(DATA.categories) ? DATA.categories : [];

  const SPECIES_MAP = new Map(SPECIES.map((s) => [s.id, s]));
  const FLOWER_MAP = new Map(FLOWERS.map((f) => [f.id, f]));
  const QUALITY_MAP = new Map(QUALITIES.map((q) => [q.id, q]));
  const SPECIES_ORDER = new Map(SPECIES.map((s, i) => [s.id, i]));
  const FLOWERS_BY_SPECIES = new Map();
  FLOWERS.forEach((f) => {
    if (!FLOWERS_BY_SPECIES.has(f.speciesId)) FLOWERS_BY_SPECIES.set(f.speciesId, []);
    FLOWERS_BY_SPECIES.get(f.speciesId).push(f);
  });

  // 反向索引：亲本花色 ID -> [{ flower: 子代, recipe: 配方 }]
  const OFFSPRING_BY_PARENT = new Map();
  FLOWERS.forEach((f) => {
    (f.recipes || []).forEach((recipe) => {
      const seen = new Set();
      (recipe.parents || []).forEach((pid) => {
        if (!FLOWER_MAP.has(pid) || seen.has(pid)) return;
        seen.add(pid);
        if (!OFFSPRING_BY_PARENT.has(pid)) OFFSPRING_BY_PARENT.set(pid, []);
        OFFSPRING_BY_PARENT.get(pid).push({ flower: f, recipe: recipe });
      });
    });
  });

  const Q_COLORS = { common: "#7fa184", blue: "#6e93b8", purple: "#9a79c9", gold: "#c39a4a", other: "#a9a190" };
  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  const enc = (v) => encodeURIComponent(String(v == null ? "" : v));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const STORAGE_KEY = String(CFG.storageKey || "flower-atlas-progress");

  /* ------------------------------------------------------------------ */
  /* 状态与本地存储                                                       */
  /* ------------------------------------------------------------------ */

  const state = {
    owned: loadOwned(),
    q: "",
    filters: { owned: "all", category: "all", quality: "all", status: "all", species: "all" }
  };

  let storageBroken = false;
  let route = parseRoute();
  let lastRouteKey = null;
  let toastTimer = null;

  function loadOwned() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const ids = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(ids) ? ids.filter((id) => FLOWER_MAP.has(id)) : []);
    } catch (err) {
      return new Set();
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.owned)));
      storageBroken = false;
    } catch (err) {
      if (!storageBroken) {
        storageBroken = true;
        toast("浏览器存储不可用，进度只在本次打开中有效", "warn");
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* 小工具                                                              */
  /* ------------------------------------------------------------------ */

  function safeColor(value, fallback) {
    const s = String(value || "");
    return /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s) ? s : fallback;
  }

  function hexToRgb(hex) {
    let h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n = parseInt(h, 16);
    if (!Number.isFinite(n)) return { r: 180, g: 160, b: 120 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgba(hex, alpha) {
    const c = hexToRgb(hex);
    return "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + alpha + ")";
  }

  function shade(hex, amount) {
    const c = hexToRgb(hex);
    const f = 1 - amount;
    return "#" + [c.r, c.g, c.b].map((v) => Math.round(v * f).toString(16).padStart(2, "0")).join("");
  }

  function safeImageUrl(url) {
    const s = String(url || "").trim();
    return /^(https?:\/\/|\/|\.\/|\.\.\/|data:image\/)/i.test(s) ? s : "";
  }

  function qSlug(id) {
    const slug = String(id || "common").replace(/[^a-z0-9_-]/gi, "") || "other";
    return "q-" + slug;
  }

  function qualityLabel(id) {
    const q = QUALITY_MAP.get(id);
    return q ? q.label : (id || "未定");
  }

  function qualityRank(id) {
    const q = QUALITY_MAP.get(id);
    return q ? (q.order || 0) : 99;
  }

  function recipeSummary(f) {
    if (f.initial) return "初始花色";
    const recipe = (f.recipes || [])[0];
    if (!recipe) return "配方待补充";
    const parents = (recipe.parents || []).map((id) => FLOWER_MAP.get(id)?.name || "未知亲本");
    if (recipe.type === "self") {
      return (parents[0] || "未知亲本") + " · 自交";
    }
    return parents.join(" + ") + " · 杂交";
  }

  function isComplete(f) {
    return Boolean(f.initial || (f.recipes && f.recipes.length));
  }

  function repFlower(sp) {
    const list = FLOWERS_BY_SPECIES.get(sp.id) || [];
    return list.find((f) => f.initial) || list[0] || {
      speciesId: sp.id,
      name: sp.name,
      color: sp.color,
      accent: sp.accent
    };
  }

  function flowerSort(a, b) {
    const sa = SPECIES_ORDER.get(a.speciesId) ?? 999;
    const sb = SPECIES_ORDER.get(b.speciesId) ?? 999;
    if (sa !== sb) return sa - sb;
    const qa = qualityRank(a.quality);
    const qb = qualityRank(b.quality);
    if (qa !== qb) return qa - qb;
    return String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
  }

  /* ------------------------------------------------------------------ */
  /* 花朵 SVG                                                             */
  /* ------------------------------------------------------------------ */

  function flowerSVG(f) {
    const flower = f || {};
    const color = safeColor(flower.color, "#b48ac2");
    const accent = safeColor(flower.accent, "#f0d79a");
    const sp = SPECIES_MAP.get(flower.speciesId);
    const lily = sp && sp.shape === "lily";
    const count = lily ? 6 : 5;
    const petal = lily
      ? '<ellipse cx="0" cy="-25" rx="11.5" ry="25"></ellipse>'
      : '<ellipse cx="0" cy="-22" rx="15" ry="21"></ellipse>';
    let outer = "";
    let inner = "";
    for (let i = 0; i < count; i += 1) {
      const angle = (i * 360) / count;
      outer += '<g transform="rotate(' + angle + ')">' + petal + "</g>";
      inner += '<g transform="rotate(' + (angle + 180 / count) + ') scale(.58)">' + petal + "</g>";
    }
    const dark = shade(color, 0.22);
    return (
      '<svg class="flower-svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<path d="M60 71c0 14-1 23-3 33" fill="none" stroke="#5f7e58" stroke-width="3" stroke-linecap="round"></path>' +
      '<path d="M58.5 87c-12-3-20-10-23-21 13 1 21 9 23 21Z" fill="#7f9c6d"></path>' +
      '<path d="M60.5 94c11-3 19-10 22-20-12 1-20 9-22 20Z" fill="#6d8b5c"></path>' +
      '<g transform="translate(60 48)">' +
      '<g fill="' + color + '" stroke="' + dark + '" stroke-width="1.1">' + outer + "</g>" +
      '<g fill="' + color + '" opacity=".5">' + inner + "</g>" +
      '<circle r="8.5" fill="' + accent + '" stroke="' + dark + '" stroke-width="1.1"></circle>' +
      '<circle cx="-2.8" cy="-2.8" r="2.6" fill="#fff" opacity=".5"></circle>' +
      "</g></svg>"
    );
  }

  function artInnerHTML(f) {
    const sp = SPECIES_MAP.get(f.speciesId);
    const src = safeImageUrl(f.image || (sp && sp.image));
    return (
      '<span class="art-svg">' + flowerSVG(f) + "</span>" +
      (src
        ? '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.remove(\'has-img\');this.remove()">'
        : "")
    );
  }

  function artHTML(f, extraClass) {
    const sp = SPECIES_MAP.get(f.speciesId);
    const src = safeImageUrl(f.image || (sp && sp.image));
    const color = safeColor(f.color, "#b48ac2");
    return (
      '<span class="flower-art ' + (extraClass || "") + (src ? " has-img" : "") + '" style="--flower-soft:' + rgba(color, 0.16) + '">' +
      artInnerHTML(f) +
      "</span>"
    );
  }

  function speciesArtHTML(sp, extraClass) {
    const f = repFlower(sp);
    const src = safeImageUrl(f.image || (sp && sp.image));
    const color = safeColor(f.color || sp.color, "#b48ac2");
    return (
      '<span class="' + extraClass + (src ? " has-img" : "") + '" style="--flower-soft:' + rgba(color, 0.16) + '">' +
      artInnerHTML(f) +
      "</span>"
    );
  }

  function detailArt(f) {
    const sp = SPECIES_MAP.get(f.speciesId);
    const src = safeImageUrl(f.image || (sp && sp.image));
    return (
      '<div class="detail-art">' +
      '<div class="detail-art-inner' + (src ? " has-img" : "") + '">' + artInnerHTML(f) + "</div></div>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 共用小部件                                                          */
  /* ------------------------------------------------------------------ */

  function qualityBadge(id) {
    return '<span class="chip quality ' + qSlug(id) + '">' + esc(qualityLabel(id)) + "</span>";
  }

  function categoryBadge(category) {
    return '<span class="chip category">' + esc(category || "未分类") + "</span>";
  }

  function speciesChip(sp) {
    return sp ? '<span class="chip species">' + esc(sp.name) + "</span>" : "";
  }

  function ownToggle(f) {
    const owned = state.owned.has(f.id);
    const label = owned ? "将" + f.name + "移出我的收集" : "将" + f.name + "标记为已拥有";
    return (
      '<button class="own-toggle' + (owned ? " is-owned" : "") + '" type="button" ' +
      'data-action="toggle-owned" data-id="' + esc(f.id) + '" aria-pressed="' + owned + '" ' +
      'title="' + (owned ? "移出我的收集" : "标记为已拥有") + '" aria-label="' + esc(label) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"></path></svg>' +
      "</button>"
    );
  }

  function ownTextButton(f, extraClass) {
    const owned = state.owned.has(f.id);
    return (
      '<button class="btn ' + (owned ? "ghost" : "primary") + " " + (extraClass || "") + '" type="button" ' +
      'data-action="toggle-owned" data-id="' + esc(f.id) + '" aria-pressed="' + owned + '">' +
      (owned ? "已拥有 · 点击移出" : "标记为已拥有") +
      "</button>"
    );
  }

  function flowerCard(f) {
    const sp = SPECIES_MAP.get(f.speciesId);
    const owned = state.owned.has(f.id);
    const pending = !isComplete(f);
    return (
      '<article class="flower-card' + (owned ? " is-owned" : "") + '">' +
      '<a class="card-main" href="#/flower/' + enc(f.id) + '" aria-label="' + esc(f.name) + '详情">' +
      artHTML(f) +
      '<div class="flower-info">' +
      "<h3>" + esc(f.name) + "</h3>" +
      '<div class="flower-meta">' + qualityBadge(f.quality) + speciesChip(sp) +
      (pending ? '<span class="chip pending">待补充</span>' : "") + "</div>" +
      '<div class="flower-recipe">' + esc(recipeSummary(f)) + "</div>" +
      "</div></a>" +
      ownToggle(f) +
      "</article>"
    );
  }

  function emptyState(opts) {
    const art = '<div class="empty-art">' +
      flowerSVG({ color: "#c8bda4", accent: "#e9dcc0", speciesId: "" }) +
      "</div>";
    return (
      '<div class="empty">' + art +
      "<h3>" + esc(opts.title) + "</h3>" +
      "<p>" + esc(opts.text) + "</p>" +
      (opts.actions ? '<div class="empty-actions">' + opts.actions + "</div>" : "") +
      "</div>"
    );
  }

  function toast(message, type) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.className = "toast show" + (type === "warn" ? " warn" : "");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.className = "toast";
    }, 2400);
  }

  function getStats() {
    const total = FLOWERS.length;
    const owned = FLOWERS.filter((f) => state.owned.has(f.id)).length;
    const initial = FLOWERS.filter((f) => f.initial).length;
    const recipes = FLOWERS.reduce((n, f) => n + ((f.recipes && f.recipes.length) || 0), 0);
    const complete = FLOWERS.filter(isComplete).length;
    const pending = total - complete;
    return { total: total, owned: owned, initial: initial, recipes: recipes, complete: complete, pending: pending };
  }

  /* ------------------------------------------------------------------ */
  /* 路由与渲染                                                          */
  /* ------------------------------------------------------------------ */

  function parseRoute() {
    const raw = String(location.hash || "").replace(/^#\/?/, "").replace(/\/+$/, "");
    const parts = raw.split("/").filter(Boolean).map(function (part) {
      try {
        return decodeURIComponent(part);
      } catch (err) {
        return part;
      }
    });
    if (!parts.length || parts[0] === "catalog") return { name: "catalog", key: "catalog" };
    if (parts[0] === "species" && parts[1]) return { name: "species", id: parts[1], key: "species/" + parts[1] };
    if (parts[0] === "flower" && parts[1]) return { name: "flower", id: parts[1], key: "flower/" + parts[1] };
    if (parts[0] === "breedable") return { name: "breedable", key: "breedable" };
    if (parts[0] === "collection") return { name: "collection", key: "collection" };
    if (parts[0] === "neighbors") return { name: "neighbors", key: "neighbors" };
    if (parts[0] === "map" || parts[0] === "starsea") return { name: "map", key: "map" };
    if (parts[0] === "recipes") return { name: "recipes", id: parts[1], key: "recipes/" + (parts[1] || "") };
    if (parts[0] === "feedback") return { name: "feedback", key: "feedback" };
    if (parts[0] === "tools") return { name: "tools", key: "tools" };
    return { name: "notfound", key: "notfound" };
  }

  function toolboxView(name, current) {
    if (!window.Toolbox) return null;
    if (name === "neighbors" && typeof window.Toolbox.viewNeighbors === "function") {
      return window.Toolbox.viewNeighbors();
    }
    if (name === "map" && typeof window.Toolbox.viewMap === "function") {
      return window.Toolbox.viewMap();
    }
    if (name === "recipes" && typeof window.Toolbox.viewRecipes === "function") {
      return window.Toolbox.viewRecipes(current && current.id);
    }
    if (name === "feedback" && typeof window.Toolbox.viewFeedback === "function") {
      return window.Toolbox.viewFeedback();
    }
    if (name === "tools" && typeof window.Toolbox.viewTools === "function") {
      return window.Toolbox.viewTools();
    }
    return null;
  }

  function updateNav() {
    const navKey =
      route.name === "tools" ? "tools" :
      route.name === "neighbors" ? "neighbors" :
      route.name === "map" ? "map" :
      route.name === "recipes" ? "recipes" :
      route.name === "feedback" ? "feedback" :
      route.name === "notfound" ? "" : "flowers";

    $$("[data-nav]").forEach(function (link) {
      const active = link.getAttribute("data-nav") === navKey;
      link.classList.toggle("is-on", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const flowerKey = route.name === "species" || route.name === "flower" ? "catalog" : route.name;
    const flowerTabs = $("#flower-tabs");
    if (flowerTabs) flowerTabs.hidden = navKey !== "flowers";
    $$("[data-flower-nav]").forEach(function (link) {
      const active = link.getAttribute("data-flower-nav") === flowerKey;
      link.classList.toggle("is-on", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function syncSearchField() {
    const input = $("#global-search");
    const clear = $("#search-clear");
    if (!input) return;
    if (document.activeElement !== input) input.value = state.q;
    if (clear) clear.hidden = !state.q;
  }

  function render() {
    route = parseRoute();
    updateNav();
    syncSearchField();

    const app = $("#app");
    if (!app) return;

    const toolRoute = route.name === "neighbors" || route.name === "map" || route.name === "tools" || route.name === "recipes" || route.name === "feedback";
    document.body.classList.toggle("is-tool-route", toolRoute);

    let view;
    if (!window.FLOWER_DATA) {
      view = {
        title: "数据未加载",
        html: '<div class="page">' + emptyState({
          title: "没有找到花卉数据",
          text: "请检查 data/flowers.js 是否被正确引入。",
          actions: '<a class="btn primary" href="index.html">重新打开</a>'
        }) + "</div>"
      };
    } else if (toolRoute) {
      view = toolboxView(route.name, route);
      if (!view) {
        view = {
          title: "工具箱未加载 · " + (CFG.siteName || "掌上星布谷地"),
          html: '<div class="page">' + emptyState({
            title: "工具箱数据没有加载",
            text: "请检查 data/toolbox.js 与 assets/toolbox.js 是否被正确引入。",
            actions: '<a class="btn primary" href="#/">回到花卉图鉴</a>'
          }) + "</div>"
        };
      }
    } else {
      switch (route.name) {
        case "species":
          view = viewSpecies(route.id);
          break;
        case "flower":
          view = viewFlower(route.id);
          break;
        case "breedable":
          view = viewBreedable();
          break;
        case "collection":
          view = viewCollection();
          break;
        case "notfound":
          view = {
            title: "页面不存在 · " + (CFG.siteName || "掌上星布谷地"),
            html: '<div class="page">' + emptyState({
              title: "没有找到这个页面",
              text: "链接可能已经失效，回到花卉图鉴继续逛吧。",
              actions: '<a class="btn primary" href="#/">回到花卉图鉴</a>'
            }) + "</div>"
          };
          break;
        default:
          view = viewCatalog();
      }
    }

    app.innerHTML = view.html;
    document.title = view.title;
    syncSearchField();
    if (window.Toolbox && typeof window.Toolbox.afterRender === "function") {
      window.Toolbox.afterRender(route);
    }

    if (lastRouteKey !== route.key && lastRouteKey !== null) {
      window.scrollTo(0, 0);
      const active = document.activeElement;
      if (!active || active.id !== "global-search") {
        app.focus({ preventScroll: true });
      }
    }
    lastRouteKey = route.key;
  }

  /* ------------------------------------------------------------------ */
  /* 图鉴                                                                */
  /* ------------------------------------------------------------------ */

  function viewCatalog() {
    const stats = getStats();
    const pct = stats.total ? Math.round((stats.owned / stats.total) * 100) : 0;
    const groups = visibleGroups();
    const matched = groups.reduce((n, g) => n + g.shown.length, 0);
    const hasFilter = state.q || Object.keys(state.filters).some((k) => state.filters[k] !== "all");

    const hero =
      '<section class="hero">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow">FLOWER ATLAS · 花卉图鉴</p>' +
      "<h1>把每一次开花，<br>都收进自己的花谱里。</h1>" +
      '<p class="lede">' + esc(CFG.tagline || "同种相邻，每日浇水，等一朵新颜色。") +
      " 收录 " + stats.total + " 种花色，可按花种、品质和资料完整度筛选；收集进度只保存在你的浏览器里。</p>" +
      '<div class="hero-actions">' +
      '<a class="btn primary" href="#/breedable">看看今天能配什么</a>' +
      '<a class="btn ghost" href="#/collection">打开我的收集</a>' +
      "</div></div>" +
      '<aside class="hero-panel" aria-label="收集概览">' +
      '<div class="panel-head"><span>我的收集</span><span class="panel-count">' + stats.owned + " / " + stats.total + "</span></div>" +
      '<div class="hero-ring" style="--p:' + pct + '%"><div class="ring-inner"><strong>' + pct + '%</strong><span>已点亮</span></div></div>' +
      '<div class="panel-stats">' +
      "<div><strong>" + stats.recipes + "</strong><span>条配方</span></div>" +
      "<div><strong>" + stats.pending + "</strong><span>条待补</span></div>" +
      "<div><strong>" + SPECIES.length + "</strong><span>个花种</span></div>" +
      "</div></aside></section>";

    const filterBar =
      '<section class="filter-card" aria-label="筛选花卉">' +
      filterRow("收集", "owned", [
        { value: "all", label: "全部" },
        { value: "owned", label: "已拥有" },
        { value: "unowned", label: "未拥有" }
      ]) +
      filterRow("分类", "category", [{ value: "all", label: "全部" }].concat(
        CATEGORIES.map((c) => ({ value: c, label: c }))
      )) +
      filterRow("品质", "quality", [{ value: "all", label: "全部" }].concat(
        QUALITIES.map((q) => ({ value: q.id, label: q.label }))
      )) +
      filterRow("资料", "status", [
        { value: "all", label: "全部" },
        { value: "complete", label: "配方完整" },
        { value: "pending", label: "待补充" }
      ]) +
      filterRow("花种", "species", [{ value: "all", label: "全部" }].concat(
        SPECIES.map((s) => ({ value: s.id, label: s.name }))
      )) +
      "</section>";

    const resultNote =
      '<div class="result-note"><span>' +
      (state.q ? "搜索 “" + esc(state.q) + "” · " + matched + " 个结果" : "共 " + matched + " 种花色") +
      "</span>" +
      (hasFilter ? '<button class="text-btn" type="button" data-action="clear-filters">清空条件</button>' : "") +
      "</div>";

    const content = groups.length
      ? groups.map(speciesBlock).join("")
      : emptyState({
        title: "没有找到符合条件的花色",
        text: "换一个筛选条件，或者清空搜索关键词再试试。",
        actions: '<button class="btn primary" type="button" data-action="clear-filters">清空全部条件</button>'
      });

    return {
      title: "花卉图鉴 · " + (CFG.siteName || "掌上星布谷地"),
      html:
        '<div class="page">' + hero + filterBar + resultNote + content +
        '<p class="catalog-foot">' +
        "当前收录 " + stats.total + " 种花色 · " + stats.recipes + " 条配方 · " +
        stats.pending + " 条待补充 · " + SPECIES.length + " 个花种" +
        "</p></div>"
    };
  }

  function filterRow(label, key, options) {
    const buttons = options.map(function (option) {
      const active = state.filters[key] === option.value;
      return '<button type="button" class="' + (active ? "active" : "") + '" ' +
        'data-action="set-filter" data-key="' + key + '" data-value="' + esc(option.value) + '" ' +
        'aria-pressed="' + active + '">' + esc(option.label) + "</button>";
    }).join("");
    return (
      '<div class="filter-row"><span class="filter-label">' + esc(label) + "</span>" +
      '<div class="seg" role="group" aria-label="' + esc(label) + '筛选">' + buttons + "</div></div>"
    );
  }

  function visibleGroups() {
    const q = state.q.toLowerCase();
    const filters = state.filters;
    return SPECIES
      .filter((sp) => filters.species === "all" || sp.id === filters.species)
      .filter((sp) => filters.category === "all" || sp.category === filters.category)
      .map(function (sp) {
        const all = FLOWERS_BY_SPECIES.get(sp.id) || [];
        return { sp: sp, all: all, shown: all.filter((f) => flowerMatches(f, q)) };
      })
      .filter((group) => group.shown.length);
  }

  function flowerMatches(f, q) {
    const filters = state.filters;
    const owned = state.owned.has(f.id);
    if (filters.owned === "owned" && !owned) return false;
    if (filters.owned === "unowned" && owned) return false;
    if (filters.quality !== "all" && f.quality !== filters.quality) return false;
    const complete = isComplete(f);
    if (filters.status === "complete" && !complete) return false;
    if (filters.status === "pending" && complete) return false;

    if (q) {
      const sp = SPECIES_MAP.get(f.speciesId);
      const parentNames = (f.recipes || []).reduce(function (names, recipe) {
        return names.concat((recipe.parents || []).map((id) => FLOWER_MAP.get(id)?.name || ""));
      }, []);
      const haystack = [
        f.name,
        f.number ? String(f.number).padStart(3, "0") : "",
        sp ? sp.name : "",
        sp ? sp.category : "",
        qualityLabel(f.quality),
        f.acquisition,
        f.note,
        f.source
      ].concat(parentNames).join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }

  function speciesBlock(group) {
    const sp = group.sp;
    const owned = group.all.filter((f) => state.owned.has(f.id)).length;
    const initials = group.all.filter((f) => f.initial);
    const pendingInitials = initials.filter((f) => !state.owned.has(f.id)).length;

    return (
      '<section class="species-block">' +
      '<div class="species-head">' +
      '<a class="species-title" href="#/species/' + enc(sp.id) + '">' +
      speciesArtHTML(sp, "species-mark") +
      '<div class="species-text">' +
      '<div class="species-name-row"><h2>' + esc(sp.name) + "</h2>" + categoryBadge(sp.category) + "</div>" +
      "<small>" + owned + " / " + group.all.length + " 已收集" +
      (pendingInitials ? " · " + pendingInitials + " 个初始色未标记" : "") +
      "</small></div></a>" +
      '<div class="species-actions">' +
      (initials.length
        ? '<button class="btn tiny ghost" type="button" data-action="mark-initials" data-species="' +
          esc(sp.id) + '" ' + (pendingInitials ? "" : "disabled") + ">" +
          (pendingInitials ? "标记初始色" : "初始色已齐") + "</button>"
        : "") +
      '<a class="btn tiny ghost" href="#/species/' + enc(sp.id) + '">培育树 →</a>' +
      "</div></div>" +
      '<div class="flower-grid">' + group.shown.map(flowerCard).join("") + "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 花种培育树                                                          */
  /* ------------------------------------------------------------------ */

  function viewSpecies(id) {
    const sp = SPECIES_MAP.get(id);
    if (!sp) {
      return {
        title: "花种不存在 · " + (CFG.siteName || "掌上星布谷地"),
        html: '<div class="page">' + emptyState({
          title: "没有找到这个花种",
          text: "它可能还没有被收录，或者链接里的 ID 写错了。",
          actions: '<a class="btn primary" href="#/">回到花卉图鉴</a>'
        }) + "</div>"
      };
    }

    const flowers = FLOWERS_BY_SPECIES.get(id) || [];
    const owned = flowers.filter((f) => state.owned.has(f.id)).length;
    const initials = flowers.filter((f) => f.initial);
    const pendingInitials = initials.filter((f) => !state.owned.has(f.id)).length;
    const recipes = flowers.reduce((n, f) => n + ((f.recipes && f.recipes.length) || 0), 0);
    const pending = flowers.filter((f) => !isComplete(f)).length;
    const pct = flowers.length ? Math.round((owned / flowers.length) * 100) : 0;

    return {
      title: sp.name + "培育树 · " + (CFG.siteName || "掌上星布谷地"),
      html:
        '<div class="page">' +
        '<nav class="breadcrumbs" aria-label="面包屑"><a href="#/">花卉图鉴</a><span class="crumb-sep">/</span><span>' +
        esc(sp.name) + "</span></nav>" +
        '<section class="species-hero card">' +
        speciesArtHTML(sp, "species-hero-art") +
        '<div class="species-hero-body">' +
        categoryBadge(sp.category) +
        "<h1>" + esc(sp.name) + "培育树</h1>" +
        '<p class="species-hero-note">' + esc(sp.note || "记录这一花种的颜色关系与获取途径。") + "</p>" +
        '<div class="progress-line"><div class="progress"><span style="width:' + pct + '%"></span></div>' +
        "<span>" + owned + " / " + flowers.length + " 已收集</span></div>" +
        '<div class="species-metrics">' +
        "<span><strong>" + recipes + "</strong> 条配方</span>" +
        "<span><strong>" + pending + "</strong> 条待补</span>" +
        "<span><strong>" + initials.length + "</strong> 个初始色</span>" +
        "</div>" +
        '<div class="detail-actions">' +
        (initials.length
          ? '<button class="btn small primary" type="button" data-action="mark-initials" data-species="' +
            esc(sp.id) + '" ' + (pendingInitials ? "" : "disabled") + ">" +
            (pendingInitials ? "标记初始色" : "初始色已齐") + "</button>"
          : "") +
        '<a class="btn small ghost" href="#/">返回图鉴</a>' +
        "</div></div></section>" +
        '<section class="section"><div class="section-head"><div><p class="eyebrow">BREEDING TREE</p>' +
        "<h2>培育树</h2></div><p class=\"section-note\">按品质分层，箭头从亲本指向子代。</p></div>" +
        renderTree(sp, flowers) + "</section>" +
        acquisitionSection(flowers) +
        layoutSection(sp, flowers) +
        "</div>"
    };
  }

  function renderTree(sp, flowers) {
    if (!flowers.length) {
      return emptyState({
        title: "这个花种还没有花色记录",
        text: "在 data/flowers.js 里补充花色后，这里会自动生成培育树。",
        actions: '<a class="btn primary" href="#/">回到图鉴</a>'
      });
    }

    const tiers = QUALITIES
      .map((q) => ({ quality: q, items: flowers.filter((f) => f.quality === q.id) }))
      .filter((tier) => tier.items.length);
    const unknown = flowers.filter((f) => !QUALITY_MAP.has(f.quality));
    if (unknown.length) {
      tiers.push({ quality: { id: "other", label: "未定", order: 99 }, items: unknown });
    }

    tiers.forEach(function (tier) {
      tier.items.sort(function (a, b) {
        return (b.initial ? 1 : 0) - (a.initial ? 1 : 0) ||
          String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
      });
    });

    const COL_W = 284;
    const NODE_W = 204;
    const NODE_H = 100;
    const ROW_GAP = 18;
    const TOP = 58;
    const LEFT = 24;

    const maxRows = Math.max.apply(null, tiers.map((tier) => tier.items.length));
    const width = LEFT + (tiers.length - 1) * COL_W + NODE_W + 76;
    const height = TOP + maxRows * (NODE_H + ROW_GAP) - ROW_GAP + 24;
    const positions = new Map();

    tiers.forEach(function (tier, col) {
      const x = LEFT + col * COL_W;
      tier.items.forEach(function (f, row) {
        positions.set(f.id, { x: x, y: TOP + row * (NODE_H + ROW_GAP) });
      });
    });

    let edges = "";
    flowers.forEach(function (f) {
      const child = positions.get(f.id);
      const recipe = (f.recipes || [])[0];
      if (!child || !recipe) return;
      const used = new Set();
      (recipe.parents || []).forEach(function (pid) {
        if (used.has(pid)) return;
        used.add(pid);
        const parent = positions.get(pid);
        if (!parent) return;

        if (pid === f.id) {
          const x = child.x + NODE_W;
          const y = child.y + NODE_H / 2;
          edges += '<path class="tree-edge" d="M ' + x + " " + (y - 8) +
            " C " + (x + 46) + " " + (y - 34) + ", " + (x + 46) + " " + (y + 34) + ", " +
            x + " " + (y + 8) + '" marker-end="url(#tree-arrow)"></path>';
          return;
        }

        const x1 = parent.x + NODE_W;
        const y1 = parent.y + NODE_H / 2;
        const x2 = child.x;
        const y2 = child.y + NODE_H / 2;
        let d;
        if (x2 > x1 + 8) {
          const dx = Math.max(46, (x2 - x1) * 0.42);
          d = "M " + x1 + " " + y1 + " C " + (x1 + dx) + " " + y1 + ", " +
            (x2 - dx) + " " + y2 + ", " + x2 + " " + y2;
        } else {
          d = "M " + x1 + " " + y1 + " C " + (x1 + 76) + " " + (y1 + 64) + ", " +
            (x2 - 76) + " " + (y2 + 64) + ", " + x2 + " " + y2;
        }
        edges += '<path class="tree-edge" d="' + d + '" marker-end="url(#tree-arrow)"></path>';
      });
    });

    const tierHeaders = tiers.map(function (tier, col) {
      return '<div class="tree-tier ' + qSlug(tier.quality.id) + '" style="left:' +
        (LEFT + col * COL_W) + "px;width:" + NODE_W + 'px">' +
        '<span class="tier-dot"></span>' + esc(tier.quality.label) +
        '<span class="tier-count">' + tier.items.length + "</span></div>";
    }).join("");

    const nodes = flowers.map(function (f) {
      const pos = positions.get(f.id);
      if (!pos) return "";
      const owned = state.owned.has(f.id);
      return (
        '<a class="tree-node ' + qSlug(f.quality) + (owned ? " is-owned" : "") + '" ' +
        'style="left:' + pos.x + "px;top:" + pos.y + 'px" href="#/flower/' + enc(f.id) + '" ' +
        'aria-label="' + esc(f.name) + "，" + esc(recipeSummary(f)) + '">' +
        artHTML(f, "node-art") +
        '<span class="tree-body">' +
        '<span class="tree-name">' + esc(f.name) + "</span>" +
        '<span class="tree-sub">' + esc(recipeSummary(f)) + "</span>" +
        '<span class="tree-flags">' + qualityBadge(f.quality) +
        (owned ? '<span class="tree-owned">已拥有</span>' : "") +
        "</span></span></a>"
      );
    }).join("");

    return (
      '<div class="tree-card">' +
      '<div class="tree-legend"><span><i class="legend-line"></i>亲本 → 子代</span>' +
      '<span class="tree-hint">左右滑动查看完整培育树</span></div>' +
      '<div class="tree-scroll"><div class="tree-canvas" style="width:' + width + "px;height:" + height + 'px">' +
      '<svg class="tree-lines" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + " " + height + '" aria-hidden="true">' +
      '<defs><marker id="tree-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path d="M 0 0 L 10 5 L 0 10 z" fill="#b8ac92"></path></marker></defs>' +
      edges + "</svg>" + tierHeaders + nodes + "</div></div></div>"
    );
  }

  function acquisitionSection(flowers) {
    const rows = flowers.filter((f) => f.initial || !(f.recipes && f.recipes.length));
    if (!rows.length) return "";
    return (
      '<section class="section"><div class="section-head"><div><p class="eyebrow">WHERE TO FIND</p>' +
      "<h2>获取途径</h2></div><p class=\"section-note\">初始色与资料待补的花色。</p></div>" +
      '<div class="info-grid">' + rows.map(function (f) {
        return '<article class="info-card">' + artHTML(f, "small") +
          '<div class="info-body"><div class="info-title"><a href="#/flower/' + enc(f.id) + '">' +
          esc(f.name) + "</a>" + qualityBadge(f.quality) + "</div>" +
          "<p>" + esc(f.acquisition || "获取途径待补充。") + "</p>" +
          (f.note ? '<p class="info-note">' + esc(f.note) + "</p>" : "") +
          "</div></article>";
      }).join("") + "</div></section>"
    );
  }

  function layoutSection(sp, flowers) {
    const initials = flowers.filter((f) => f.initial);
    if (!initials.length) return "";
    const a = initials[0];
    const b = initials[1] || initials[0];
    const shortName = function (f) {
      const stripped = String(f.name).replace(sp.name, "");
      return stripped || String(f.name).slice(0, 1);
    };
    const plot = function (f) {
      return '<div class="plot-cell" title="' + esc(f.name) + '">' + flowerSVG(f) +
        "<span>" + esc(shortName(f)) + "</span></div>";
    };
    const blank = '<div class="plot-cell blank"><span>空地</span></div>';
    const grid = function (cells) {
      return '<div class="planting-grid">' + cells.map(function (cell) {
        if (cell === "a") return plot(a);
        if (cell === "b") return plot(b);
        return blank;
      }).join("") + "</div>";
    };
    const patternA = ["a", "b", "a", "b", "a", "b", "a", "b", "a"];
    const patternB = ["a", "x", "a", "x", "b", "x", "a", "x", "a"];

    return (
      '<section class="section"><div class="section-head"><div><p class="eyebrow">PLANTING LAYOUT</p>' +
      "<h2>推荐阵型</h2></div><p class=\"section-note\">以 " + esc(sp.name) + " 的初始色为例，阵型不唯一。</p></div>" +
      '<div class="layout-card card"><div class="layout-grids">' +
      "<figure><figcaption>两色满铺</figcaption>" + grid(patternA) + "</figure>" +
      "<figure><figcaption>两色留空地</figcaption>" + grid(patternB) + "</figure>" +
      "</div><ul class=\"tips\">" +
      "<li>可配对的花在周围 8 格内即可，不要求固定阵型。</li>" +
      "<li>新花第二天长在旁边的空地上，空地越多，落点越多。</li>" +
      "<li>当天必须浇水；好友浇水时出新花的概率更高。</li>" +
      "</ul></div></section>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 花色详情                                                            */
  /* ------------------------------------------------------------------ */

  function viewFlower(id) {
    const f = FLOWER_MAP.get(id);
    if (!f) {
      return {
        title: "花色不存在 · " + (CFG.siteName || "掌上星布谷地"),
        html: '<div class="page">' + emptyState({
          title: "没有找到这个花色",
          text: "它可能还没有被收录，或者链接里的 ID 写错了。",
          actions: '<a class="btn primary" href="#/">回到花卉图鉴</a>'
        }) + "</div>"
      };
    }

    const sp = SPECIES_MAP.get(f.speciesId);
    const owned = state.owned.has(f.id);
    const recipes = f.recipes || [];
    const sameSpecies = (FLOWERS_BY_SPECIES.get(f.speciesId) || []).filter((item) => item.id !== f.id);
    const statusText = f.initial ? "初始花色" : recipes.length ? "配方收录" : "资料待补充";

    const facts =
      '<dl class="detail-facts">' +
      (f.number ? "<div><dt>编号</dt><dd>" + String(f.number).padStart(3, "0") + "</dd></div>" : "") +
      "<div><dt>花种</dt><dd>" + (sp ? '<a href="#/species/' + enc(sp.id) + '">' + esc(sp.name) + "</a>" : "未归类") + "</dd></div>" +
      "<div><dt>品质</dt><dd>" + esc(qualityLabel(f.quality)) + "</dd></div>" +
      "<div><dt>资料</dt><dd>" + esc(statusText) + "</dd></div>" +
      "<div><dt>来源</dt><dd>" + esc(f.source || "待补充") + "</dd></div>" +
      "</dl>";

    let recipeSection;
    if (f.initial) {
      recipeSection =
        '<div class="note-card"><strong>这是初始花色。</strong><p>不需要杂交，按获取途径获得种子即可。' +
        "如果想用它培育新颜色，页面下方的「可以配出」会列出它参与的组合。</p></div>";
    } else if (!recipes.length) {
      recipeSection =
        '<div class="note-card pending"><strong>配方待补充。</strong><p>目前还没有可靠的亲本记录。' +
        "如果你知道配方，可以在 data/flowers.js 里补上 recipes 字段。</p></div>";
    } else {
      recipeSection = '<div class="recipe-list">' + recipes.map(function (recipe) {
        const parents = (recipe.parents || []).map((pid) => FLOWER_MAP.get(pid)).filter(Boolean);
        return '<article class="recipe-card">' +
          '<div class="recipe-head"><span class="chip neutral">' +
          (recipe.type === "self" ? "自交配方" : "杂交配方") + "</span>" +
          (recipe.note ? '<span class="recipe-note">' + esc(recipe.note) + "</span>" : "") +
          "</div>" +
          '<div class="recipe-flow">' +
          parents.map(function (p, index) {
            return (index ? '<span class="recipe-op">+</span>' : "") +
              '<a class="recipe-parent" href="#/flower/' + enc(p.id) + '">' +
              artHTML(p, "tiny") + "<span>" + esc(p.name) + "</span></a>";
          }).join("") +
          '<span class="recipe-arrow">→</span>' +
          '<a class="recipe-result" href="#/flower/' + enc(f.id) + '">' +
          artHTML(f, "tiny") + "<span>" + esc(f.name) + "</span></a>" +
          "</div></article>";
      }).join("") + "</div>";
    }

    const pathSection = (!f.initial && recipes.length)
      ? '<section class="section"><div class="section-head"><div><p class="eyebrow">FULL PATH</p>' +
        "<h2>完整培育路径</h2></div><p class=\"section-note\">从当前花色一路回溯到初始色。</p></div>" +
        '<div class="path-card card">' + renderPath(f, new Set(), 0) + "</div></section>"
      : "";

    const related = sameSpecies.length
      ? '<section class="section"><div class="section-head"><div><p class="eyebrow">SAME SPECIES</p>' +
        "<h2>同花种花色</h2></div>" +
        (sp ? '<a class="text-btn" href="#/species/' + enc(sp.id) + '">查看培育树 →</a>' : "") +
        '</div><div class="flower-grid">' + sameSpecies.map(flowerCard).join("") + "</div></section>"
      : "";

    return {
      title: f.name + " · " + (CFG.siteName || "掌上星布谷地"),
      html:
        '<div class="page">' +
        '<nav class="breadcrumbs" aria-label="面包屑"><a href="#/">花卉图鉴</a><span class="crumb-sep">/</span>' +
        (sp ? '<a href="#/species/' + enc(sp.id) + '">' + esc(sp.name) + "</a>" : "<span>未归类</span>") +
        '<span class="crumb-sep">/</span><span>' + esc(f.name) + "</span></nav>" +
        '<section class="detail-hero card">' +
        detailArt(f) +
        '<div class="detail-body">' +
        '<div class="chips">' + qualityBadge(f.quality) + (sp ? categoryBadge(sp.category) : "") +
        (owned ? '<span class="chip owned-chip">已拥有</span>' : "") + "</div>" +
        "<h1>" + esc(f.name) + "</h1>" +
        '<p class="detail-lede">' + esc(f.note || f.acquisition || "记录这个花色的获取与培育方式。") + "</p>" +
        '<div class="detail-actions">' + ownTextButton(f) +
        (sp ? '<a class="btn ghost" href="#/species/' + enc(sp.id) + '">查看培育树</a>' : "") +
        "</div>" + facts + "</div></section>" +
        '<section class="section"><div class="section-head"><div><p class="eyebrow">ACQUISITION</p>' +
        "<h2>获取途径</h2></div></div>" +
        '<div class="note-card">' +
        "<p>" + esc(f.acquisition || "获取途径待补充。") + "</p>" +
        (f.note ? '<p class="muted">' + esc(f.note) + "</p>" : "") +
        (f.source ? '<p class="muted">资料来源：' + esc(f.source) + "</p>" : "") +
        "</div></section>" +
        '<section class="section"><div class="section-head"><div><p class="eyebrow">RECIPES</p>' +
        "<h2>培育配方</h2></div></div>" + recipeSection + "</section>" +
        offspringSection(f) +
        pathSection + related +
        "</div>"
    };
  }

  function offspringSection(f) {
    const links = (OFFSPRING_BY_PARENT.get(f.id) || []).slice().sort(function (a, b) {
      const qa = qualityRank(a.flower.quality);
      const qb = qualityRank(b.flower.quality);
      if (qa !== qb) return qa - qb;
      return String(a.flower.name).localeCompare(String(b.flower.name), "zh-Hans-CN");
    });

    const head =
      '<div class="section-head"><div><p class="eyebrow">BREEDS INTO</p>' +
      "<h2>可以配出</h2></div>" +
      (links.length
        ? '<p class="section-note">把「' + esc(f.name) + "」作为亲本时，共 " + links.length + " 个组合。</p>"
        : "") +
      "</div>";

    if (!links.length) {
      return (
        '<section class="section">' + head +
        '<div class="note-card"><p>资料里还没有把「' + esc(f.name) + "」作为亲本的配方。</p>" +
        '<p class="muted">等更多配方收录后，这里会自动列出它能参与的组合。</p></div></section>'
      );
    }

    const cards = links.map(function (link) {
      const child = link.flower;
      const recipe = link.recipe;
      const others = (recipe.parents || [])
        .filter((pid) => pid !== f.id && FLOWER_MAP.has(pid))
        .map((pid) => FLOWER_MAP.get(pid).name);
      const owned = state.owned.has(child.id);
      let formula;
      if (recipe.type === "self") {
        formula = "本花自交";
      } else if (others.length) {
        formula = "本花 + " + others.join(" + ") + " · 杂交";
      } else {
        formula = "本花参与杂交";
      }
      return (
        '<a class="offspring-card" href="#/flower/' + enc(child.id) + '" ' +
        'aria-label="查看' + esc(child.name) + '详情">' +
        artHTML(child, "small") +
        '<span class="offspring-body">' +
        '<span class="offspring-title"><strong>' + esc(child.name) + "</strong>" + qualityBadge(child.quality) + "</span>" +
        '<span class="offspring-formula"><span class="formula-label">配方</span>' + esc(formula) + "</span>" +
        (recipe.note ? '<span class="offspring-note">' + esc(recipe.note) + "</span>" : "") +
        '<span class="offspring-state">' +
        (owned ? '<span class="chip owned-chip">已拥有</span>' : '<span class="chip neutral">未拥有</span>') +
        "</span></span></a>"
      );
    }).join("");

    return (
      '<section class="section">' + head +
      '<div class="offspring-grid">' + cards + "</div></section>"
    );
  }

  function renderPath(f, trail, depth) {
    if (!f) return "";
    if (trail.has(f.id)) return pathLine(f, "循环引用");
    if (depth > 7) return pathLine(f, "路径过长");
    const nextTrail = new Set(trail);
    nextTrail.add(f.id);

    const tag = f.initial ? "初始花色" : (!isComplete(f) ? "亲本待补充" : "");
    let branches = "";
    if (!f.initial && f.recipes && f.recipes.length) {
      branches = '<div class="path-branches">' + f.recipes.map(function (recipe) {
        const parents = (recipe.parents || []).map((pid) => FLOWER_MAP.get(pid)).filter(Boolean);
        return '<div class="path-branch"><span class="path-verb">' +
          (recipe.type === "self" ? "自交" : "杂交") + "</span>" +
          '<div class="path-children">' + parents.map(function (p) {
            return renderPath(p, nextTrail, depth + 1);
          }).join("") + "</div></div>";
      }).join("") + "</div>";
    }
    return '<div class="path-item">' + pathLine(f, tag) + branches + "</div>";
  }

  function pathLine(f, tag) {
    return '<div class="path-line">' + artHTML(f, "micro") +
      '<a href="#/flower/' + enc(f.id) + '">' + esc(f.name) + "</a>" +
      qualityBadge(f.quality) +
      (tag ? '<span class="path-tag">' + esc(tag) + "</span>" : "") +
      "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* 今日可培育                                                          */
  /* ------------------------------------------------------------------ */

  function getCandidates() {
    const seen = new Set();
    const list = [];
    FLOWERS.forEach(function (f) {
      if (state.owned.has(f.id)) return;
      (f.recipes || []).forEach(function (recipe) {
        const parents = (recipe.parents || []).map((pid) => FLOWER_MAP.get(pid));
        if (!parents.length || parents.some((p) => !p)) return;
        const enough = recipe.type === "self"
          ? state.owned.has(parents[0].id)
          : parents.every((p) => state.owned.has(p.id));
        if (!enough) return;
        const key = f.id + "|" + parents.map((p) => p.id).sort().join(",");
        if (seen.has(key)) return;
        seen.add(key);
        list.push({ flower: f, recipe: recipe, parents: parents });
      });
    });
    return list.sort(function (a, b) {
      const sa = SPECIES_ORDER.get(a.flower.speciesId) ?? 999;
      const sb = SPECIES_ORDER.get(b.flower.speciesId) ?? 999;
      if (sa !== sb) return sa - sb;
      const qa = qualityRank(a.flower.quality);
      const qb = qualityRank(b.flower.quality);
      if (qa !== qb) return qa - qb;
      return String(a.flower.name).localeCompare(String(b.flower.name), "zh-Hans-CN");
    });
  }

  function viewBreedable() {
    const candidates = getCandidates();
    const ownedCount = state.owned.size;
    const grouped = SPECIES.map(function (sp) {
      return { sp: sp, list: candidates.filter((c) => c.flower.speciesId === sp.id) };
    }).filter((group) => group.list.length);

    let body;
    if (!ownedCount) {
      body = emptyState({
        title: "先标记几朵已有的花吧",
        text: "「今日可培育」会根据你已拥有的花色，自动找出亲本齐全的组合。",
        actions:
          '<a class="btn primary" href="#/">去图鉴标记</a>' +
          '<button class="btn ghost" type="button" data-action="mark-all-initials">一键标记全部初始色</button>'
      });
    } else if (!candidates.length) {
      body = emptyState({
        title: "暂时没有可培育的新花色",
        text: "已拥有的亲本还配不出新的结果。再收集一些花色，或者检查一下配方资料是否完整。",
        actions:
          '<a class="btn primary" href="#/">继续逛图鉴</a>' +
          '<a class="btn ghost" href="#/collection">查看我的收集</a>'
      });
    } else {
      body = grouped.map(function (group) {
        return '<section class="species-block">' +
          '<div class="species-head breed-head"><a class="species-title" href="#/species/' + enc(group.sp.id) + '">' +
          speciesArtHTML(group.sp, "species-mark") +
          '<div class="species-text"><div class="species-name-row"><h2>' + esc(group.sp.name) + "</h2>" +
          categoryBadge(group.sp.category) + "</div><small>" + group.list.length +
          " 组可尝试的配方</small></div></a>" +
          '<a class="btn tiny ghost" href="#/species/' + enc(group.sp.id) + '">培育树 →</a></div>' +
          '<div class="breed-grid">' + group.list.map(breedCard).join("") + "</div></section>";
      }).join("");
    }

    return {
      title: "今日可培育 · " + (CFG.siteName || "掌上星布谷地"),
      html:
        '<div class="page">' +
        '<header class="page-head"><p class="eyebrow">TODAY’S CROSS</p><h1>今日可培育</h1>' +
        "<p>从已拥有的亲本里算出可以尝试的组合；结果花色尚未拥有。已拥有 " +
        ownedCount + " 种，当前有 " + candidates.length + " 组可尝试。</p></header>" +
        '<aside class="tip-card"><h3>配对新花的小提示</h3><ul>' +
        "<li>这里只按「亲本是否已拥有」筛选；种下时仍需把可配对的花放在周围 8 格内。</li>" +
        "<li>新花第二天长在旁边的空地，空地越多，落点越多。</li>" +
        "<li>当天必须浇水；好友浇水时出新花的概率更高。</li>" +
        "</ul></aside>" + body + "</div>"
    };
  }

  function breedCard(candidate) {
    const f = candidate.flower;
    const recipe = candidate.recipe;
    const sp = SPECIES_MAP.get(f.speciesId);
    const parentsHTML = candidate.parents.map(function (p, index) {
      return (index ? '<span class="formula-op">+</span>' : "") +
        '<a class="formula-parent" href="#/flower/' + enc(p.id) + '">' +
        artHTML(p, "tiny") + "<span>" + esc(p.name) + "</span></a>";
    }).join("");

    return '<article class="breed-card">' +
      '<div class="breed-main">' + artHTML(f) +
      '<div class="breed-info"><span class="breed-kicker">可培育新花色</span>' +
      '<h3><a href="#/flower/' + enc(f.id) + '">' + esc(f.name) + "</a></h3>" +
      '<div class="chips">' + qualityBadge(f.quality) + speciesChip(sp) +
      '<span class="chip neutral">' + (recipe.type === "self" ? "自交" : "杂交") + "</span></div></div></div>" +
      '<div class="breed-formula"><span class="formula-label">亲本</span>' +
      parentsHTML + '<span class="formula-arrow">→</span><span class="formula-result">' + esc(f.name) + "</span></div>" +
      (recipe.note ? '<p class="breed-note">' + esc(recipe.note) + "</p>" : "") +
      '<div class="breed-actions"><button class="btn small primary full" type="button" data-action="toggle-owned" data-id="' +
      esc(f.id) + '">标记为已获得</button></div></article>';
  }

  /* ------------------------------------------------------------------ */
  /* 我的收集                                                            */
  /* ------------------------------------------------------------------ */

  function viewCollection() {
    const stats = getStats();
    const pct = stats.total ? Math.round((stats.owned / stats.total) * 100) : 0;
    const ownedFlowers = FLOWERS.filter((f) => state.owned.has(f.id)).sort(flowerSort);

    const toolbar =
      '<div class="toolbar">' +
      '<button class="btn small ghost" type="button" data-action="export">导出进度</button>' +
      '<button class="btn small ghost" type="button" data-action="import">导入进度</button>' +
      '<button class="btn small danger" type="button" data-action="reset">清空进度</button>' +
      '<input id="import-file" type="file" accept="application/json,.json" hidden>' +
      "</div>";

    const head =
      '<header class="page-head with-actions"><div><p class="eyebrow">MY COLLECTION</p><h1>我的收集</h1>' +
      "<p>进度只保存在本浏览器；换设备时可以用 JSON 文件导入导出。</p></div>" + toolbar + "</header>";

    const summary =
      '<section class="collection-summary card">' +
      '<div class="collection-ring" style="--p:' + pct + '%"><div class="ring-inner"><strong>' + pct + '%</strong><span>收集完成</span></div></div>' +
      '<div class="collection-stats">' +
      '<div class="collection-count"><strong>' + stats.owned + "</strong><span>/ " + stats.total + " 种花色已拥有</span></div>" +
      '<div class="quality-stats">' + QUALITIES.map(function (q) {
        const all = FLOWERS.filter((f) => f.quality === q.id);
        const owned = all.filter((f) => state.owned.has(f.id)).length;
        const p = all.length ? Math.round((owned / all.length) * 100) : 0;
        return '<div class="quality-stat"><div class="quality-stat-head">' + qualityBadge(q.id) +
          "<span>" + owned + " / " + all.length + "</span></div>" +
          '<div class="mini-bar"><i style="width:' + p + '%"></i></div></div>';
      }).join("") + "</div></div></section>";

    const speciesProgress =
      '<section class="section"><div class="section-head"><div><p class="eyebrow">BY SPECIES</p><h2>按花种查看</h2></div></div>' +
      '<div class="progress-list card">' + SPECIES.map(function (sp) {
        const all = FLOWERS_BY_SPECIES.get(sp.id) || [];
        const owned = all.filter((f) => state.owned.has(f.id)).length;
        const p = all.length ? Math.round((owned / all.length) * 100) : 0;
        return '<div class="progress-row"><a class="progress-species" href="#/species/' + enc(sp.id) + '">' +
          speciesArtHTML(sp, "species-mark tiny-mark") +
          "<span>" + esc(sp.name) + "</span></a>" +
          '<div class="progress"><span style="width:' + p + '%"></span></div>' +
          '<span class="progress-count">' + owned + " / " + all.length + "</span></div>";
      }).join("") + "</div></section>";

    const ownedSection = ownedFlowers.length
      ? '<section class="section"><div class="section-head"><div><p class="eyebrow">OWNED FLOWERS</p>' +
        "<h2>已收集的花色</h2></div><p class=\"section-note\">点击卡片右上角的勾可以移出收集。</p></div>" +
        '<div class="flower-grid">' + ownedFlowers.map(flowerCard).join("") + "</div></section>"
      : emptyState({
        title: "收集册还是空的",
        text: "从图鉴里标记已经拥有的花色，或者先把所有初始色一键记下来。",
        actions:
          '<a class="btn primary" href="#/">去花卉图鉴</a>' +
          '<button class="btn ghost" type="button" data-action="mark-all-initials">标记全部初始色</button>'
      });

    return {
      title: "我的收集 · " + (CFG.siteName || "掌上星布谷地"),
      html:
        '<div class="page">' + head + summary + speciesProgress + ownedSection +
        '<p class="catalog-foot">初始色数量：' + stats.initial + " 种 · 有配方或初始记录：" +
        stats.complete + " 种 · 待补充：" + stats.pending + " 种</p></div>"
    };
  }

  /* ------------------------------------------------------------------ */
  /* 数据操作                                                            */
  /* ------------------------------------------------------------------ */

  function toggleOwned(id) {
    const f = FLOWER_MAP.get(id);
    if (!f) return;
    if (state.owned.has(id)) {
      state.owned.delete(id);
      toast("已移出收集：" + f.name);
    } else {
      state.owned.add(id);
      toast("已加入收集：" + f.name);
    }
    persist();
    render();

    const same = Array.from(document.querySelectorAll('[data-action="toggle-owned"]'))
      .find((button) => button.getAttribute("data-id") === id);
    if (same) {
      same.focus({ preventScroll: true });
    } else {
      const app = document.getElementById("app");
      if (app) app.focus({ preventScroll: true });
    }
  }

  function markInitials(speciesId) {
    const list = (FLOWERS_BY_SPECIES.get(speciesId) || []).filter((f) => f.initial);
    let added = 0;
    list.forEach(function (f) {
      if (!state.owned.has(f.id)) {
        state.owned.add(f.id);
        added += 1;
      }
    });
    if (added) {
      persist();
      render();
      toast("已标记 " + added + " 个初始花色");
    } else {
      toast("这个花种的初始色已经全部标记");
    }
  }

  function markAllInitials() {
    let added = 0;
    FLOWERS.filter((f) => f.initial).forEach(function (f) {
      if (!state.owned.has(f.id)) {
        state.owned.add(f.id);
        added += 1;
      }
    });
    if (added) {
      persist();
      render();
      toast("已标记 " + added + " 个初始花色");
    } else {
      toast("所有初始色都已经在收集册里了");
    }
  }

  function clearFilters() {
    state.filters = { owned: "all", category: "all", quality: "all", status: "all", species: "all" };
    state.q = "";
    const input = $("#global-search");
    if (input) input.value = "";
    render();
  }

  function clearSearch() {
    state.q = "";
    const input = $("#global-search");
    if (input) {
      input.value = "";
      input.focus();
    }
    render();
  }

  function exportProgress() {
    const now = new Date();
    const stamp = now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0");
    const payload = {
      app: "flower-atlas",
      site: CFG.siteName || "掌上星布谷地",
      exportedAt: now.toISOString(),
      owned: Array.from(state.owned).sort()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "花卉收集进度-" + stamp + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast("已导出收集进度");
  }

  async function importProgress(file) {
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error("file too large");
      const text = await file.text();
      const parsed = JSON.parse(text);
      const ids = Array.isArray(parsed) ? parsed : parsed && parsed.owned;
      if (!Array.isArray(ids)) throw new Error("bad format");
      const valid = ids.filter((id) => FLOWER_MAP.has(id));
      const before = state.owned.size;
      valid.forEach((id) => state.owned.add(id));
      persist();
      render();
      toast("已导入 " + (state.owned.size - before) + " 个新花色");
    } catch (err) {
      toast("导入失败：请选择本站导出的 JSON 文件", "warn");
    }
  }

  function resetProgress() {
    if (!window.confirm("确定要清空本机保存的收集进度吗？此操作不可撤销。")) return;
    state.owned.clear();
    persist();
    render();
    toast("收集进度已清空");
  }

  /* ------------------------------------------------------------------ */
  /* 事件绑定与启动                                                       */
  /* ------------------------------------------------------------------ */

  function init() {
    if (!window.FLOWER_DATA) {
      render();
      return;
    }

    const brandName = $("#brand-name");
    const brandSub = $("#brand-sub");
    const brandMark = $("#brand-mark");
    if (brandName) brandName.textContent = CFG.siteName || "掌上星布谷地";
    if (brandSub) brandSub.textContent = CFG.subtitle || "星布谷地工具箱";
    if (brandMark) {
      brandMark.innerHTML = '<img src="assets/brand-icon.png" alt="">';
    }

    const footerBrand = $("#footer-brand");
    const footerTagline = $("#footer-tagline");
    const footerVersion = $("#footer-version");
    const footerUpdated = $("#footer-updated");
    const footerYear = $("#footer-year");
    if (footerBrand) footerBrand.textContent = CFG.siteName || "掌上星布谷地";
    if (footerTagline) footerTagline.textContent = CFG.tagline || "同种相邻，每日浇水，等一朵新颜色。";
    if (footerVersion) footerVersion.textContent = CFG.dataVersion || "";
    if (footerUpdated) footerUpdated.textContent = CFG.updatedAt ? "资料更新 " + CFG.updatedAt : "";
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    const searchInput = $("#global-search");
    if (searchInput) {
      searchInput.placeholder = "搜索 " + FLOWERS.length + " 种花色…";
      searchInput.addEventListener("input", function () {
        state.q = searchInput.value.trim();
        const clear = $("#search-clear");
        if (clear) clear.hidden = !state.q;
        if (state.q && route.name !== "catalog") {
          location.hash = "#/";
        } else {
          render();
        }
      });
      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          if (route.name !== "catalog") location.hash = "#/";
          else render();
        }
      });
    }

    const clearSearchButton = $("#search-clear");
    if (clearSearchButton) {
      clearSearchButton.addEventListener("click", function (event) {
        event.preventDefault();
        clearSearch();
      });
    }

    document.addEventListener("click", function (event) {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const action = button.getAttribute("data-action");

      if (action === "toggle-owned") {
        event.preventDefault();
        event.stopPropagation();
        toggleOwned(button.getAttribute("data-id"));
        return;
      }
      if (action === "set-filter") {
        event.preventDefault();
        const key = button.getAttribute("data-key");
        if (["owned", "category", "quality", "status", "species"].includes(key)) {
          const value = button.getAttribute("data-value");
          state.filters[key] = value;
          if (key === "category" && value !== "all") {
            const current = SPECIES_MAP.get(state.filters.species);
            if (current && current.category !== value) state.filters.species = "all";
          }
          if (key === "species" && value !== "all") {
            const species = SPECIES_MAP.get(value);
            if (species && state.filters.category !== "all" && species.category !== state.filters.category) {
              state.filters.category = species.category;
            }
          }
          render();
          const next = Array.from(document.querySelectorAll('[data-action="set-filter"]'))
            .find((el) => el.getAttribute("data-key") === key && el.getAttribute("data-value") === value);
          if (next) next.focus({ preventScroll: true });
        }
        return;
      }
      if (action === "mark-initials") {
        event.preventDefault();
        markInitials(button.getAttribute("data-species"));
        return;
      }
      if (action === "mark-all-initials") {
        event.preventDefault();
        markAllInitials();
        return;
      }
      if (action === "clear-filters") {
        event.preventDefault();
        clearFilters();
        return;
      }
      if (action === "clear-search") {
        event.preventDefault();
        clearSearch();
        return;
      }
      if (action === "export") {
        event.preventDefault();
        exportProgress();
        return;
      }
      if (action === "import") {
        event.preventDefault();
        const input = $("#import-file");
        if (input) input.click();
        return;
      }
      if (action === "reset") {
        event.preventDefault();
        resetProgress();
      }
    });

    document.addEventListener("change", function (event) {
      if (event.target && event.target.id === "import-file") {
        const file = event.target.files && event.target.files[0];
        event.target.value = "";
        if (file) importProgress(file);
      }
    });

    document.addEventListener("keydown", function (event) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey &&
        tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        const input = $("#global-search");
        if (input) {
          event.preventDefault();
          input.focus();
        }
      }
    });

    window.addEventListener("hashchange", render);
    render();
  }

  window.FlowerApp = {
    render: render,
    getRoute: function () { return route; }
  };

  init();
})();
