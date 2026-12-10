/* 掌上星布谷地 · 工具箱
 * 友邻备忘 + 星海地图 + 内容编辑
 * 纯静态：数据来自 data/toolbox.js，编辑内容保存在 localStorage。
 */
(function () {
  "use strict";

  const DATA = window.TOOLBOX_DATA || {};
  const NB = Array.isArray(DATA.neighbors) ? DATA.neighbors : [];
  const ICONS = DATA.icons || {};
  const SS = DATA.starsea || { maps: [], species: [], types: [], assets: {} };
  const MAPS = Array.isArray(SS.maps) ? SS.maps : [];
  const SPECIES = Array.isArray(SS.species) ? SS.species : [];
  const TYPES = Array.isArray(SS.types) ? SS.types : [];
  const SPECIES_MAP = new Map(SPECIES.map((s) => [s.id, s]));
  const TYPE_MAP = new Map(TYPES.map((t) => [t.code, t]));

  const RD = window.RECIPE_DATA || {};
  const RECIPES = Array.isArray(RD.recipes) ? RD.recipes : [];
  const RECIPE_MAP = new Map(RECIPES.map((r) => [r.id, r]));
  const RECIPE_CATS = Array.isArray(RD.categories) ? RD.categories : [];
  const RECIPE_OPTS = RD.options || {};
  const RECIPE_KEY = "recipes.overrides";
  const RECIPE_MADE_KEY = "flower-atlas-recipe-made";

  const CONTENT_KEY = "flower-atlas-content-v1";
  const FEEDBACK_URL = "https://mantledb.sh/v2/bugu-toolbox-feedback-7d2f9c/board";
  const FEEDBACK_VOTES_KEY = "flower-atlas-feedback-votes";
  const FEEDBACK_SENT_KEY = "flower-atlas-feedback-last-sent";
  const SB_CFG = window.SUPABASE_CONFIG || null;
  const SB_TABLE = (SB_CFG && SB_CFG.table) || "site_content";
  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const CATS = [
    { key: "likes", label: "喜爱", icon: ICONS.likes },
    { key: "goodwill", label: "好感", icon: ICONS.likes },
    { key: "dislikes", label: "反感", icon: ICONS.dislikes },
    { key: "about", label: "关于", icon: ICONS.about }
  ];

  const state = {
    nbName: NB[0] ? NB[0].name : "",
    nbTab: "profile",
    mapCode: MAPS[0] ? MAPS[0].code : "",
    point: -1,
    q: "",
    zoom: 100,
    scroll: null,
    scrollDetail: false,
    recipeId: 1,
    recipeQ: "",
    recipeCategory: "all",
    recipeKitchen: "all",
    recipeGrade: "all",
    recipeEffect: "all",
    recipeComplete: false,
    recipeMadeFilter: "all",
    recipeMade: new Set(),
    feedbackStatus: "all",
    feedbackItems: [],
    feedbackLoaded: false,
    feedbackError: ""
  };
  state.recipeMade = loadRecipeMade();

  let localOverrides = loadLocal();
  let fileOverrides = {};
  let remoteOverrides = {};
  let supabaseClient = null;
  let currentUser = null;
  let loginOpen = false;
  let saveTimer = null;
  let pendingKeys = new Set();
  let editMode = false;
  let modalOpen = false;

  /* ------------------------------------------------------------------ */
  /* 内容覆盖                                                             */
  /* ------------------------------------------------------------------ */

  function loadLocal() {
    try {
      const raw = localStorage.getItem(CONTENT_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
    } catch (err) {
      return {};
    }
  }

  function persistLocal() {
    try {
      localStorage.setItem(CONTENT_KEY, JSON.stringify(localOverrides));
    } catch (err) {
      notify("浏览器存储不可用，编辑只在本次打开中有效", true);
    }
  }

  function content(key, fallback) {
    let value;
    if (Object.prototype.hasOwnProperty.call(localOverrides, key)) {
      value = localOverrides[key];
    } else if (Object.prototype.hasOwnProperty.call(remoteOverrides, key)) {
      value = remoteOverrides[key];
    } else {
      value = fileOverrides[key];
    }
    return value == null ? fallback : value;
  }

  function hasSupabase() {
    const cfg = window.SUPABASE_CONFIG || {};
    const key = cfg.anonKey || cfg.key;
    return Boolean(cfg.url && key && window.supabase && typeof window.supabase.createClient === "function");
  }

  function needsLogin() {
    return hasSupabase() && !currentUser;
  }

  function initSupabase() {
    if (!hasSupabase()) return;
    const cfg = window.SUPABASE_CONFIG;
    const key = cfg.anonKey || cfg.key;
    supabaseClient = window.supabase.createClient(cfg.url, key);

    supabaseClient.auth.getSession().then(({ data }) => {
      currentUser = (data && data.session && data.session.user) || null;
      syncDock();
      if (currentUser) loadRemoteContent();
    }).catch(() => {});

    supabaseClient.auth.onAuthStateChange((_event, session) => {
      currentUser = (session && session.user) || null;
      if (currentUser) {
        loadRemoteContent();
      } else {
        if (editMode) editMode = false;
        requestRender();
      }
      syncDock();
    });

    loadRemoteContent();
  }

  async function loadRemoteContent() {
    if (!supabaseClient) return;
    const { data, error } = await supabaseClient.from("site_content").select("key,value");
    if (error) {
      notify("读取线上内容失败：" + error.message, true);
      return;
    }
    const next = {};
    (data || []).forEach((row) => {
      if (row && typeof row.key === "string" && typeof row.value === "string") {
        next[row.key] = row.value;
      }
    });
    remoteOverrides = next;
    requestRender();
  }

  function queueRemoteSave(key) {
    if (!supabaseClient || !currentUser) return;
    pendingKeys.add(key);
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(flushRemoteSaves, 700);
  }

  async function flushRemoteSaves() {
    if (!supabaseClient || !currentUser || !pendingKeys.size) return;
    const keys = Array.from(pendingKeys);
    pendingKeys.clear();
    const rows = keys
      .filter((key) => Object.prototype.hasOwnProperty.call(localOverrides, key))
      .map((key) => ({ key, value: String(localOverrides[key]) }));
    if (!rows.length) return;

    const { error } = await supabaseClient.from("site_content").upsert(rows, { onConflict: "key" });
    if (error) {
      rows.forEach((row) => pendingKeys.add(row.key));
      notify("保存到线上失败：" + error.message, true);
      return;
    }
    rows.forEach((row) => { remoteOverrides[row.key] = row.value; });
    notify("已保存，所有访客刷新后可见");
  }

  async function syncAllLocal() {
    if (!supabaseClient || !currentUser) {
      notify("请先登录管理员账号", true);
      return;
    }
    const rows = Object.entries(localOverrides)
      .filter(([, value]) => typeof value === "string")
      .map(([key, value]) => ({ key, value }));
    if (!rows.length) {
      notify("没有需要同步的本地修改");
      return;
    }
    const { error } = await supabaseClient.from("site_content").upsert(rows, { onConflict: "key" });
    if (error) {
      notify("同步失败：" + error.message, true);
      return;
    }
    rows.forEach((row) => { remoteOverrides[row.key] = row.value; });
    notify("已同步 " + rows.length + " 条内容到线上");
  }


  function editable(key, fallback, tag, cls) {
    const value = content(key, fallback);
    const empty = !String(value).trim();
    return (
      "<" + (tag || "span") + ' class="editable ' + (cls || "") + (empty ? " is-empty" : "") +
      '" data-edit-key="' + esc(key) + '"' +
      (editMode ? ' contenteditable="true" spellcheck="false"' : "") + ">" +
      esc(value) + "</" + (tag || "span") + ">"
    );
  }

  function editableBlock(key, fallback, tag, cls) {
    const value = content(key, fallback);
    const empty = !String(value).trim();
    return (
      "<" + (tag || "div") + ' class="editable editable-block ' + (cls || "") + (empty ? " is-empty" : "") +
      '" data-edit-key="' + esc(key) + '" data-edit-multiline="1"' +
      (editMode ? ' contenteditable="true" spellcheck="false"' : "") + ">" +
      esc(value) + "</" + (tag || "div") + ">"
    );
  }

  function applyEditMode(root) {
    $$("[data-edit-key]", root || document).forEach((el) => {
      if (editMode) {
        el.setAttribute("contenteditable", "true");
        el.setAttribute("spellcheck", "false");
      } else {
        el.removeAttribute("contenteditable");
        el.removeAttribute("spellcheck");
      }
    });
    document.body.classList.toggle("is-editing", editMode);
  }

  /* ------------------------------------------------------------------ */
  /* 小工具                                                               */
  /* ------------------------------------------------------------------ */

  function notify(message, warn) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.className = "toast show" + (warn ? " warn" : "");
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => { el.className = "toast"; }, 2600);
  }

  function requestRender() {
    if (window.FlowerApp && typeof window.FlowerApp.render === "function") {
      window.FlowerApp.render();
    } else {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  function neighborByName(name) {
    return NB.find((n) => n.name === name) || NB[0] || null;
  }

  function currentMap() {
    return MAPS.find((m) => m.code === state.mapCode) || MAPS[0] || null;
  }

  function displayName(nb) {
    return content("nb." + nb.name + ".name", nb.name);
  }

  function groupSpecies(ids) {
    const groups = new Map();
    (ids || []).forEach((id) => {
      const sp = SPECIES_MAP.get(id);
      if (!sp) return;
      if (!groups.has(sp.kind)) groups.set(sp.kind, []);
      groups.get(sp.kind).push(sp);
    });
    return Array.from(groups.entries());
  }

  /* ------------------------------------------------------------------ */
  /* 工具箱首页                                                           */
  /* ------------------------------------------------------------------ */

  function viewTools() {
    const firstNb = NB[0];
    const firstMap = MAPS[0];
    const flowerSubs = [
      ["#/", "花卉图鉴"],
      ["#/breedable", "今日可培育"],
      ["#/collection", "我的收集"]
    ];
    const cards = [
      {
        href: "#/recipes",
        artHTML: recipeCoverHTML(),
        artClass: "is-recipe",
        eyebrow: "RECIPE BOOK",
        title: "菜谱查询",
        desc: "161 道公测菜谱，按分类、厨具、类型和特殊效果查找；食材、效果与介绍都可以在管理员模式里补全。",
        go: "翻开菜谱"
      },
      {
        href: "#/neighbors",
        art: firstNb ? firstNb.portrait : "",
        artClass: "is-portrait",
        eyebrow: "NEIGHBORS",
        title: "友邻备忘",
        desc: "10 位友邻的来源地、生日、职业、喜爱与介绍，一页就能翻完。",
        go: "打开友邻备忘"
      },
      {
        href: "#/map",
        art: firstMap ? firstMap.thumb : "",
        artClass: "is-cover",
        eyebrow: "STARSEA MAP",
        title: "星海地图",
        desc: "禾夏与塔法的 3 张地图、43 个点位、181 种生物与资源，点一下就能查。",
        go: "打开星海地图"
      }
    ];

    return {
      title: "工具箱 · " + (window.SITE_CONFIG?.siteName || "掌上星布谷地"),
      html:
        '<div class="page tools-page">' +
        '<section class="tools-hero">' +
        '<p class="eyebrow">PETIT PLANET TOOLBOX</p>' +
        '<h1>' + editable("tools.title", "星布谷地工具箱") + "</h1>" +
        '<p class="tools-lead">' + editable("tools.lead", "花卉培养、菜谱查询、友邻备忘、星海地图，常用工具放在一起。") + "</p>" +
        "</section>" +
        '<div class="tool-grid">' +
        '<div class="tool-card tool-card--group">' +
        '<a class="tool-card__main" href="#/">' +
        '<span class="tool-card__art is-flowers"><img src="./assets/flowers/lily-001.webp" alt="" loading="lazy"></span>' +
        '<span class="tool-card__eyebrow">FLOWER BREEDING</span>' +
        '<span class="tool-card__body"><strong>花卉培养</strong>' +
        "<span>" + editable("tools.花卉培养.desc", "14 个花种、93 种花色、51 条配方。花卉图鉴、今日可培育、我的收集，三个子项目都在这里。") + "</span></span>" +
        '<span class="tool-card__go">打开花卉图鉴 →</span>' +
        "</a>" +
        '<div class="tool-card__subs">' +
        flowerSubs.map(([href, label]) => '<a class="tool-sub" href="' + href + '">' + label + "</a>").join("") +
        "</div></div>" +
        cards.map((card) =>
          '<a class="tool-card" href="' + card.href + '">' +
          '<span class="tool-card__art ' + (card.artClass || "") + '">' +
          (card.artHTML || (card.art ? '<img src="' + esc(card.art) + '" alt="" loading="lazy">' : "")) + "</span>" +
          '<span class="tool-card__eyebrow">' + card.eyebrow + "</span>" +
          '<span class="tool-card__body"><strong>' + card.title + "</strong>" +
          "<span>" + editable("tools." + card.title + ".desc", card.desc) + "</span></span>" +
          '<span class="tool-card__go">' + card.go + " →</span>" +
          "</a>"
        ).join("") +
        "</div>" +
        '<a class="tools-feedback" href="#/feedback">' +
        '<span class="tools-feedback__mark">✦</span>' +
        '<span class="tools-feedback__text"><strong>反馈板</strong><small>不用登录，匿名留言；可以点赞、标记「急」，也能看到处理状态和管理员回复。</small></span>' +
        '<span class="tools-feedback__go">去留言 →</span>' +
        "</a>" +
        "</div>"
    };
  }

  /* ------------------------------------------------------------------ */
  /* 友邻备忘                                                             */
  /* ------------------------------------------------------------------ */

  function viewNeighbors() {
    if (!NB.length) {
      return {
        title: "友邻备忘 · 掌上星布谷地",
        html: '<div class="page">' + emptyBox("还没有友邻资料", "把 data/toolbox.js 里的 neighbors 补上即可。") + "</div>"
      };
    }
    const me = neighborByName(state.nbName);
    state.nbName = me.name;
    const p = me.profile || {};
    const tab = state.nbTab === "intro" ? "intro" : "profile";

    const rail = NB.map((nb) =>
      '<button class="nb-avatar' + (nb.name === me.name ? " is-on" : "") + '" type="button" data-nb-avatar="' + esc(nb.name) + '" title="' + esc(displayName(nb)) + '" aria-label="' + esc(displayName(nb)) + '">' +
      '<img src="' + esc(nb.avatar) + '" alt="" loading="lazy">' +
      "</button>"
    ).join("");

    const originIcon = p.originIcon
      ? '<img class="nb-origin-ico" src="' + esc(p.originIcon) + '" alt="" loading="lazy">'
      : "";

    const facts =
      '<dl class="nb-facts">' +
      '<div><dt>来源地</dt><dd>' + originIcon + editable("nb." + me.name + ".origin", p.origin || "待补充") + "</dd></div>" +
      '<div><dt>生日</dt><dd>' + (ICONS.birthday ? '<img class="nb-fact-ico" src="' + esc(ICONS.birthday) + '" alt="">' : "") + editable("nb." + me.name + ".birthday", p.birthday || "待补充") + "</dd></div>" +
      '<div><dt>职业</dt><dd>' + editable("nb." + me.name + ".job", p.job || "待补充") + "</dd></div>" +
      "</dl>";

    const tabs =
      '<div class="nb-tabs" role="tablist" aria-label="友邻资料分区">' +
      '<button class="nb-tab' + (tab === "profile" ? " is-on" : "") + '" type="button" role="tab" aria-selected="' + (tab === "profile") + '" data-nb-tab="profile">资料</button>' +
      '<button class="nb-tab' + (tab === "intro" ? " is-on" : "") + '" type="button" role="tab" aria-selected="' + (tab === "intro") + '" data-nb-tab="intro">介绍</button>' +
      "</div>";

    const body = tab === "intro" ? introHTML(me, p) : profileHTML(me, p);

    return {
      title: displayName(me) + " · 友邻备忘 · 掌上星布谷地",
      html:
        '<div class="page nb-page">' +
        '<section class="nb-shell">' +
        '<aside class="nb-rail card" aria-label="选择友邻">' + rail + "</aside>" +
        '<div class="nb-stage card">' +
        '<div class="nb-stage__glow"></div>' +
        (me.portrait ? '<img class="nb-portrait" src="' + esc(me.portrait) + '" alt="' + esc(displayName(me)) + '" loading="lazy">' : "") +
        '<div class="nb-stage__name">' + originIcon + editable("nb." + me.name + ".origin", p.origin || "友邻") + " · <strong>" + editable("nb." + me.name + ".name", me.name) + "</strong></div>" +
        "</div>" +
        '<section class="nb-info card">' +
        '<div class="nb-info__head"><div><p class="eyebrow">NEIGHBOR FILE</p><h1>' + editable("nb." + me.name + ".name", me.name) + "</h1></div>" +
        '<span class="nb-job-chip">' + editable("nb." + me.name + ".job", p.job || "职业待补充") + "</span></div>" +
        tabs + facts +
        '<div class="nb-content">' + body + "</div>" +
        "</section>" +
        "</section>" +
        "</div>"
    };
  }

  function profileHTML(me, p) {
    return CATS.map((cat) => {
      const list = Array.isArray(p[cat.key]) ? p[cat.key] : [];
      const entries = list.length
        ? '<div class="nb-entries">' + list.map((entry, i) => entryHTML(me, cat, entry, i)).join("") + "</div>"
        : '<p class="nb-empty">' + editable("nb." + me.name + "." + cat.key + ".empty", "待补充") + "</p>";
      return (
        '<section class="nb-sec">' +
        '<h3 class="nb-sec__title">' +
        (cat.icon ? '<img class="nb-sec__ico" src="' + esc(cat.icon) + '" alt="">' : "") +
        "<span>" + cat.label + "</span><em>" + list.length + "</em></h3>" +
        entries +
        "</section>"
      );
    }).join("");
  }

  function entryHTML(me, cat, entry, i) {
    const base = "nb." + me.name + "." + cat.key + "." + i;
    const name = editable(base + ".name", entry.name || "待补充");
    if (entry.icon) {
      return (
        '<div class="nb-item" role="button" tabindex="0" data-nb-entry="' + cat.key + ":" + i + '" title="' + esc(content(base + ".name", entry.name)) + '">' +
        '<img src="' + esc(entry.icon) + '" alt="" loading="lazy">' +
        '<span class="nb-item__name">' + name + "</span>" +
        "</div>"
      );
    }
    const cls = cat.key === "about" ? "nb-note" : "nb-tag";
    return '<div class="' + cls + '" role="button" tabindex="0" data-nb-entry="' + cat.key + ":" + i + '">' + name + "</div>";
  }

  function introHTML(me, p) {
    return (
      '<div class="nb-intro">' +
      '<div class="nb-rule" aria-hidden="true"><span></span><i></i><span></span></div>' +
      '<p class="nb-motto">' + editable("nb." + me.name + ".introTitle", p.introTitle || "介绍标题待补充") + "</p>" +
      editableBlock("nb." + me.name + ".introText", p.introText || "这位友邻的介绍还没有整理，等有内容了再补上～", "div", "nb-intro__text") +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 星海地图                                                             */
  /* ------------------------------------------------------------------ */

  function viewMap() {
    if (!MAPS.length) {
      return {
        title: "星海地图 · 掌上星布谷地",
        html: '<div class="page">' + emptyBox("还没有星海地图数据", "把 data/toolbox.js 里的 starsea 补上即可。") + "</div>"
      };
    }
    const map = currentMap();
    state.mapCode = map.code;
    const point = state.point >= 0 ? map.points[state.point] : null;
    const totalSpecies = new Set(MAPS.flatMap((m) => m.points.flatMap((p) => p.speciesIds))).size;

    const switchHTML = MAPS.map((m) =>
      '<button class="ss-mapchip' + (m.code === map.code ? " is-on" : "") + '" type="button" data-ss-map="' + esc(m.code) + '">' +
      '<img src="' + esc(m.thumb) + '" alt="" loading="lazy">' +
      '<span>' + esc(content("ss." + m.code + ".name", m.name)) + "</span>" +
      "</button>"
    ).join("");

    const points = map.points.map((p, i) => {
      const base = "ss." + map.code + ".point." + i;
      const spNames = p.speciesIds.map((id) => {
        const sp = SPECIES_MAP.get(id);
        if (!sp) return "";
        return content("ss.species." + sp.id + ".name", sp.displayName || sp.name) + " " + (sp.kindName || sp.kind);
      }).join(" ");
      const search = [content(base + ".name", p.name), p.typeName, content(base + ".note", p.note), spNames].join(" ").toLowerCase();
      return (
        '<button class="ss-point' + (p.special ? " is-special" : "") + (i === state.point ? " is-on" : "") +
        '" type="button" data-ss-point="' + i + '" style="left:' + Number(p.x) + "%;top:" + Number(p.y) + '%"' +
        ' data-search="' + esc(search) + '" title="' + esc(p.name) + '" aria-label="' + esc(p.name) + '">' +
        "<span></span></button>"
      );
    }).join("");

    return {
      title: "星海地图 · 掌上星布谷地",
      html:
        '<div class="page ss-page">' +
        '<section class="ss-head card">' +
        '<div class="ss-head__text"><p class="eyebrow">STARSEA MAP</p><h1>' + editable("ss.title", "星海地图") + "</h1>" +
        '<p class="ss-lead">' + editable("ss.lead", MAPS.length + " 张地图 · " + MAPS.reduce((n, m) => n + m.points.length, 0) + " 个点位 · " + totalSpecies + " 种生物与资源") + "</p></div>" +
        '<div class="ss-maps">' + switchHTML + "</div>" +
        "</section>" +
        '<div class="ss-layout">' +
        '<section class="ss-board card">' +
        '<div class="ss-bar">' +
        '<div class="ss-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg>' +
        '<input id="ss-search" type="search" placeholder="搜点位 / 物种 / 大类…" autocomplete="off" spellcheck="false" value="' + esc(state.q) + '">' +
        "</div>" +
        '<span class="ss-count" id="ss-count"></span>' +
        '<div class="ss-zoom" role="group" aria-label="地图缩放">' +
        '<button type="button" data-ss-zoom="-20" aria-label="缩小">−</button>' +
        '<span id="ss-zoom-label">' + state.zoom + '%</span>' +
        '<button type="button" data-ss-zoom="20" aria-label="放大">＋</button>' +
        '<button type="button" class="ss-reset" data-ss-reset>复位</button>' +
        "</div></div>" +
        '<div class="ss-scroll" id="ss-scroll">' +
        '<div class="ss-stage" id="ss-stage" style="width:' + state.zoom + '%">' +
        '<img class="ss-map-img" src="' + esc(map.image) + '" alt="' + esc(content("ss." + map.code + ".name", map.name)) + '">' +
        points +
        "</div></div>" +
        '<p class="ss-hint">点击地图上的光点查看点位；用右上角 − / ＋ 缩放，拖动滚动条平移。</p>' +
        "</section>" +
        '<aside class="ss-detail card' + (point ? " has-point" : "") + '" id="ss-detail">' + (point ? pointHTML(map, point, state.point) : mapIntroHTML(map)) + "</aside>" +
        "</div>" +
        "</div>"
    };
  }

  function mapIntroHTML(map) {
    return (
      '<div class="ss-empty">' +
      '<span class="ss-empty__ico">✦</span>' +
      "<h2>选一个点位</h2>" +
      "<p>地图上共有 <strong>" + map.points.length + "</strong> 个点位。点一下光点，就能看到这个点位会出现的生物、鱼类、矿石和特产。</p>" +
      '<div class="ss-legend">' +
      '<span><i class="ss-dot"></i>普通点位</span>' +
      '<span><i class="ss-dot is-special"></i>传送点 / 星门</span>' +
      "</div>" +
      "</div>"
    );
  }

  function pointHTML(map, point, index) {
    const base = "ss." + map.code + ".point." + index;
    const typeIcon = point.typeIcon ? '<img src="' + esc(point.typeIcon) + '" alt="">' : "";
    const groups = groupSpecies(point.speciesIds);
    const speciesHTML = groups.length
      ? groups.map(([kind, list]) =>
        '<section class="ss-group"><h4>' + esc(kind) + '<em>' + list.length + "</em></h4>" +
        '<div class="ss-grid">' + list.map(speciesTile).join("") + "</div></section>"
      ).join("")
      : '<p class="ss-none">这个点位暂时没有物种记录。</p>';

    return (
      '<div class="ss-detail__hero">' +
      (point.header
        ? '<img class="ss-detail__img" src="' + esc(point.header) + '" alt="" loading="lazy">'
        : '<span class="ss-detail__fallback">✦</span>') +
      '<div class="ss-detail__tags">' +
      '<span class="ss-type">' + typeIcon + esc(point.typeName || "点位") + "</span>" +
      (point.special ? '<span class="ss-special">特殊点位</span>' : "") +
      "</div></div>" +
      '<div class="ss-detail__body">' +
      '<h2 class="ss-detail__name">' + editable(base + ".name", point.name) + "</h2>" +
      editableBlock(base + ".note", point.note || "这个点位还没有写备注。", "p", "ss-detail__note") +
      '<div class="ss-groups">' + speciesHTML + "</div>" +
      "</div>"
    );
  }

  function speciesTile(sp) {
    const name = content("ss.species." + sp.id + ".name", sp.displayName || sp.name);
    return (
      '<div class="ss-sp" role="button" tabindex="0" data-ss-sp="' + sp.id + '" title="' + esc(name) + " · " + esc(sp.kindName) + '" data-search="' + esc((name + " " + sp.name + " " + sp.kindName + " " + sp.kind).toLowerCase()) + '">' +
      '<span class="ss-sp__shot">' +
      (sp.icon ? '<img src="' + esc(sp.icon) + '" alt="" loading="lazy">' : '<span class="ss-sp__q">?</span>') +
      (sp.isletSpecialty ? '<i class="ss-sp__star" title="星屿特产">★</i>' : "") +
      "</span>" +
      '<span class="ss-sp__name">' + editable("ss.species." + sp.id + ".name", sp.displayName || sp.name) + "</span>" +
      (sp.grade ? '<em class="ss-grade ss-grade--' + esc(sp.grade) + '">' + esc(sp.grade) + "</em>" : "") +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------ */
  /* 菜谱查询                                                             */
  /* ------------------------------------------------------------------ */

  const DISH_PATHS = {
    wok: '<path d="M18 48h64c-2 19-14 30-32 30S20 67 18 48Z"/><path d="M82 52h8"/><path d="M32 34c2-8 11-9 16-3s11 4 15-2"/>',
    pot: '<path d="M24 34h52v16c0 15-11 26-26 26S24 65 24 50Z"/><path d="M16 36h68"/><path d="M38 24c0-7 7-7 7-14M55 24c0-7 7-7 7-14"/>',
    grill: '<path d="M20 40h60"/><path d="M27 42v34M73 42v34"/><path d="M30 53h40M30 64h40"/><path d="M40 31c0-7 7-11 10-11s10 4 10 11"/>',
    soup: '<path d="M18 44h64c0 11-8 18-17 21v8H35v-8c-9-3-17-10-17-21Z"/><path d="M38 31c0-6 8-7 8-14M56 31c0-6 8-7 8-14"/>',
    cake: '<path d="M26 68h48"/><path d="M31 68V47l19-13 19 13v21"/><path d="M31 56c13 9 25 9 38 0"/><path d="M50 34V22"/>',
    drink: '<path d="M33 27h34l-4 51H37Z"/><path d="M39 42h22"/><path d="M56 26 68 13"/>',
    fry: '<path d="M27 58h46l-5 23H32Z"/><path d="M34 51c0-11 8-19 16-19s16 8 16 19"/><path d="M44 38c0-7 6-10 6-17M56 38c0-7 6-10 6-17"/>',
    rice: '<path d="M23 50h54c-1 17-12 29-27 29S24 67 23 50Z"/><path d="M35 39c2-7 10-8 14-3s10 4 15-2"/><path d="M39 59h22"/>',
    star: '<path d="m50 20 9 19 21 3-15 14 4 21-19-10-19 10 4-21L20 42l21-3Z"/>',
    mystery: '<circle cx="50" cy="45" r="23"/><path d="M41 39c1-8 16-10 18 0 1 6-9 8-9 15"/><circle cx="50" cy="67" r="2.4" fill="currentColor" stroke="none"/>'
  };

  function recipeCatInfo(key) {
    return RECIPE_CATS.find((c) => c.key === key) || {
      key: key || "未分类",
      icon: "mystery",
      color: "#8f887a"
    };
  }

  function recipeQualityInfo(key) {
    return (RECIPE_OPTS.ingredientQualities || []).find((q) => q.key === key) || {
      key: "normal",
      label: "普通",
      short: "普通"
    };
  }

  function recipeTopQuality(r) {
    let top = "normal";
    for (const item of r.ingredients || []) {
      if (item.quality === "gold") return "gold";
      if (item.quality === "purple") top = "purple";
    }
    return top;
  }

  function recipeOverrides() {
    const raw = content(RECIPE_KEY, "");
    if (!raw) return {};
    try {
      const obj = JSON.parse(String(raw));
      return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
    } catch (err) {
      return {};
    }
  }

  function currentRecipes() {
    const overrides = recipeOverrides();
    return RECIPES.map((r) => {
      const patch = overrides[String(r.id)];
      return patch && typeof patch === "object" ? Object.assign({}, r, patch) : r;
    });
  }

  function recipeById(id) {
    return currentRecipes().find((r) => r.id === Number(id)) || null;
  }

  function recipeIsComplete(r) {
    return Boolean(r && r.name && r.kitchen && r.description && r.ingredients && r.ingredients.length);
  }

  function loadRecipeMade() {
    try {
      const raw = localStorage.getItem(RECIPE_MADE_KEY);
      const ids = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(ids) ? ids.map(Number).filter((id) => RECIPE_MAP.has(id)) : []);
    } catch (err) {
      return new Set();
    }
  }

  function persistRecipeMade() {
    try {
      localStorage.setItem(RECIPE_MADE_KEY, JSON.stringify(Array.from(state.recipeMade)));
      return true;
    } catch (err) {
      notify("浏览器存储不可用，制作收藏无法保存", true);
      return false;
    }
  }

  function toggleRecipeMade(id) {
    const key = Number(id);
    if (state.recipeMade.has(key)) state.recipeMade.delete(key);
    else state.recipeMade.add(key);
    persistRecipeMade();
    return state.recipeMade.has(key);
  }

  function recipeSearchText(r) {
    return [
      r.number,
      r.name || "",
      r.category,
      r.grade || "",
      r.quality || "",
      r.kitchen || "",
      r.cuisine || "",
      (r.foodTags || []).join(" "),
      (r.ingredients || []).map((i) => i.name).join(" "),
      r.effect ? r.effect.name + " " + (r.effect.tier || "") : "",
      r.description || ""
    ].join(" ").toLowerCase();
  }

  function recipeDishHTML(r, extraClass) {
    const cat = recipeCatInfo(r.category);
    const path = DISH_PATHS[r.name ? cat.icon : "mystery"] || DISH_PATHS.mystery;
    const image = r.image
      ? '<img class="rp-dish__img" src="' + esc(r.image) + '" alt="" loading="lazy" decoding="async" ' +
        'onerror="this.parentNode.classList.remove(\'has-img\');this.remove()">'
      : "";
    return (
      '<span class="rp-dish ' + (extraClass || "") + (r.name ? "" : " is-mystery") + (r.image ? " has-img" : "") +
      '" style="--rp-tone:' + esc(cat.color) + '" aria-hidden="true">' +
      image +
      '<svg class="rp-dish__fallback" viewBox="0 0 100 100" focusable="false">' + path + "</svg>" +
      '<i class="rp-dish__glow"></i></span>'
    );
  }

  function recipeCoverHTML() {
    const picks = ["炒菜", "汤羹", "甜点", "饮品"].map((key) => {
      const cat = recipeCatInfo(key);
      return (
        '<span class="rp-cover__plate" style="--rp-tone:' + esc(cat.color) + '">' +
        '<svg viewBox="0 0 100 100" aria-hidden="true">' + (DISH_PATHS[cat.icon] || DISH_PATHS.mystery) + "</svg></span>"
      );
    }).join("");
    return '<span class="rp-cover" aria-hidden="true">' + picks + '<i class="rp-cover__spark">✦</i></span>';
  }

  function recipeEmptyDetail() {
    return (
      '<div class="rp-detail__empty">' +
      '<span class="rp-detail__empty-icon">✦</span>' +
      "<h2>挑一道菜开始查</h2>" +
      "<p>左边会按分类列出全部公测菜谱。输入菜名、食材或效果，就能马上缩小范围。</p>" +
      "</div>"
    );
  }

  function recipeDetailHTML(r) {
    if (!r) return recipeEmptyDetail();
    const cat = recipeCatInfo(r.category);
    const complete = recipeIsComplete(r);
    const effectInfo = r.effect
      ? (RECIPE_OPTS.effects || []).find((e) => e.name === r.effect.name)
      : null;
    const effectTierValue = effectInfo && r.effect.tier
      ? (effectInfo.tierValues || []).find((v) => v.tier === r.effect.tier)
      : null;
    const made = state.recipeMade.has(r.id);
    const hasQuality = (r.ingredients || []).some((item) => item.quality && item.quality !== "normal");
    const dishes = (r.ingredients || []).length
      ? '<div class="rp-ingredients">' + r.ingredients.map((item) => {
        const quality = item.quality || "normal";
        const qInfo = recipeQualityInfo(quality);
        return '<span class="rp-ingredient rp-ingredient--' + esc(quality) + '">' +
          "<b>" + esc(item.name) + "</b><em>×" + esc(item.qty || 1) + "</em>" +
          (quality !== "normal" ? '<i class="rp-ingredient__quality">' + esc(qInfo.label) + "</i>" : "") +
          "</span>";
      }).join("") + "</div>" +
      (hasQuality ? '<p class="rp-quality-note"><span class="rp-quality-note__dot"></span>紫色 / 金色品质食材需要种植对应作物，并收获对应品质。</p>' : "")
      : '<p class="rp-missing">食材还没有补充，管理员可以在编辑模式里勾选。</p>';
    const tags = (r.foodTags || []).length
      ? '<div class="chips">' + r.foodTags.map((tag) => '<span class="chip neutral">' + esc(tag) + "</span>").join("") + "</div>"
      : '<p class="rp-missing">菜品特征还没有补充。</p>';
    const effectText = r.effect
      ? '<strong>' + esc(r.effect.name) + (r.effect.tier ? " · " + esc(r.effect.tier) : "") + "</strong>" +
        (r.strength != null ? '<em class="rp-strength">力气 +' + esc(r.strength) + "</em>" : "") +
        (effectTierValue ? '<span class="rp-effect-value">' + esc(effectInfo.effectLabel || "效果") + " " + esc(effectTierValue.value + effectTierValue.suffix) + "</span>" : "")
      : '<strong class="is-muted">暂无特殊效果</strong>';
    const editButton = editMode
      ? '<button class="btn small primary rp-detail__edit" type="button" data-rp-edit="' + r.id + '">' +
        (r.name ? "编辑这道菜谱" : "补充这道菜谱") + "</button>"
      : "";
    return (
      '<div class="rp-detail__hero">' +
      recipeDishHTML(r, "rp-dish--large") +
      '<div class="rp-detail__head">' +
      '<p class="rp-kicker">' + esc(r.number) + " · " + esc(r.category) + "</p>" +
      "<h2>" + esc(r.name || "待补录菜谱") + "</h2>" +
      '<p class="rp-subline">' +
      (r.grade ? "<span>" + esc(r.grade) + "</span>" : '<span class="is-muted">类型待补充</span>') +
      (r.level != null ? "<span>LV." + esc(r.level) + "</span>" : "") +
      (r.quality ? '<span class="rp-quality rp-quality--' + esc(String(r.quality).toLowerCase()) + '">' + esc(r.quality) + "</span>" : "") +
      "</p>" +
      '<div class="rp-detail__meta">' +
      (r.cuisine ? '<span class="rp-cuisine">' + esc(r.cuisine) + "</span>" : "") +
      '<span class="rp-status ' + (complete ? "is-complete" : "is-partial") + '">' + (complete ? "资料完整" : "资料待补") + "</span>" +
      "</div>" +
      editButton +
      "</div></div>" +
      '<div class="rp-made-bar' + (made ? " is-made" : "") + '">' +
      '<div class="rp-made-bar__copy"><span class="rp-kicker">MY RECORD</span><strong>是否已制作收藏</strong></div>' +
      '<button class="rp-made-btn' + (made ? " is-on" : "") + '" type="button" data-rp-made="' + r.id + '" aria-pressed="' + made + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"></path></svg>' +
      '<span data-rp-made-label>' + (made ? "已制作收藏" : "标记为已制作") + "</span>" +
      "</button></div>" +
      '<div class="rp-detail__body">' +
      '<div class="rp-facts">' +
      '<div class="rp-fact"><span>厨具</span><strong>' + esc(r.kitchen || "待补充") + "</strong></div>" +
      '<div class="rp-fact rp-fact--effect"><span>特殊效果</span>' + effectText + "</div>" +
      "</div>" +
      '<section class="rp-section"><h3>食材</h3>' + dishes + "</section>" +
      '<section class="rp-section"><h3>菜品特征</h3>' + tags + "</section>" +
      '<section class="rp-section"><h3>料理介绍</h3>' +
      (r.description
        ? '<p class="rp-desc">' + esc(r.description) + "</p>"
        : '<p class="rp-missing">介绍还没有补充。</p>') +
      "</section>" +
      (effectInfo && effectInfo.description
        ? '<section class="rp-section rp-section--effect"><h3>效果说明</h3><p class="rp-effect-desc">' + esc(effectInfo.description) + "</p></section>"
        : "") +
      (r.name ? "" : '<p class="rp-unknown-note">这道菜在公测画面里还是 ???，名称与资料等待补录。</p>') +
      "</div>"
    );
  }

  function recipeItemHTML(r) {
    const complete = recipeIsComplete(r);
    const cat = recipeCatInfo(r.category);
    const meta = [r.category, r.grade || "类型待补", r.kitchen || "厨具待补"].join(" · ");
    const effect = r.effect ? r.effect.name + (r.effect.tier ? " · " + r.effect.tier : "") : "";
    const topQuality = recipeTopQuality(r);
    const made = state.recipeMade.has(r.id);
    return (
      '<button class="rp-item' + (r.id === state.recipeId ? " is-on" : "") + (made ? " is-made" : "") + '" type="button" role="option" aria-selected="' + (r.id === state.recipeId) + '"' +
      ' data-rp-item="' + r.id + '" data-cat="' + esc(r.category) + '" data-kitchen="' + esc(r.kitchen || "") + '"' +
      ' data-grade="' + esc(r.grade || "") + '" data-effect="' + esc(r.effect ? r.effect.name : "") + '"' +
      ' data-complete="' + (complete ? "1" : "0") + '" data-made="' + (made ? "1" : "0") + '" data-search="' + esc(recipeSearchText(r)) + '">' +
      recipeDishHTML(r) +
      '<span class="rp-item__main"><strong>' + esc(r.name || "???") + "</strong><span>" + esc(meta) + "</span></span>" +
      '<span class="rp-item__side">' +
      '<span class="rp-made-mark" title="已制作收藏"' + (made ? "" : " hidden") + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"></path></svg><span class="sr-only">已制作收藏</span></span>' +
      (topQuality !== "normal" ? '<span class="rp-need rp-need--' + esc(topQuality) + '" title="需要' + esc(recipeQualityInfo(topQuality).label) + '食材">' + (topQuality === "gold" ? "◆ 金" : "◆ 紫") + "</span>" : "") +
      (r.quality ? '<em class="rp-quality rp-quality--' + esc(String(r.quality).toLowerCase()) + '">' + esc(r.quality) + "</em>" : "") +
      (effect ? '<span class="rp-item__effect">' + esc(effect) + "</span>" : "") +
      "</span></button>"
    );
  }

  function recipeSelectOptions(list, value, placeholder) {
    return '<option value="">' + esc(placeholder) + "</option>" + list.map((item) =>
      '<option value="' + esc(item) + '"' + (item === value ? " selected" : "") + ">" + esc(item) + "</option>"
    ).join("");
  }

  function viewRecipes(initialId) {
    if (!RECIPES.length) {
      return {
        title: "菜谱查询 · 掌上星布谷地",
        html: '<div class="page">' + emptyBox("还没有菜谱数据", "请检查 data/recipes.js 是否被正确引入。") + "</div>"
      };
    }
    const all = currentRecipes();
    if (initialId && RECIPE_MAP.has(Number(initialId))) {
      state.recipeId = Number(initialId);
      state.recipeQ = "";
      state.recipeCategory = "all";
      state.recipeKitchen = "all";
      state.recipeGrade = "all";
      state.recipeEffect = "all";
      state.recipeComplete = false;
      state.recipeMadeFilter = "all";
    }
    if (!all.some((r) => r.id === state.recipeId)) state.recipeId = all[0].id;
    const completeCount = all.filter(recipeIsComplete).length;
    const namedCount = all.filter((r) => r.name).length;
    const madeCount = all.filter((r) => state.recipeMade.has(r.id)).length;
    const catChips = [
      '<button class="rp-cat' + (state.recipeCategory === "all" ? " is-on" : "") + '" type="button" data-rp-category="all">全部<em>' + all.length + "</em></button>"
    ].concat(RECIPE_CATS.map((cat) =>
      '<button class="rp-cat' + (state.recipeCategory === cat.key ? " is-on" : "") + '" type="button" data-rp-category="' + esc(cat.key) + '">' +
      esc(cat.key) + "<em>" + all.filter((r) => r.category === cat.key).length + "</em></button>"
    )).join("");

    const groups = RECIPE_CATS.map((cat) => {
      const list = all.filter((r) => r.category === cat.key);
      if (!list.length) return "";
      return (
        '<section class="rp-group" data-rp-group="' + esc(cat.key) + '">' +
        '<h3 class="rp-group__title"><span style="--rp-tone:' + esc(cat.color) + '">✦</span>' + esc(cat.key) +
        "<em>" + list.length + "</em></h3>" +
        list.map(recipeItemHTML).join("") +
        "</section>"
      );
    }).join("");

    const kitchens = Array.from(new Set(all.map((r) => r.kitchen).filter(Boolean))).sort();
    const grades = (RECIPE_OPTS.grades || []).slice();
    const effects = (RECIPE_OPTS.effects || []).map((e) => e.name);
    const active = all.find((r) => r.id === state.recipeId) || all[0];

    return {
      title: "菜谱查询 · " + (window.SITE_CONFIG?.siteName || "掌上星布谷地"),
      html:
        '<div class="page rp-page">' +
        '<section class="rp-hero">' +
        '<div class="rp-hero__copy"><p class="eyebrow">PUBLIC BETA RECIPE BOOK</p>' +
        "<h1>把星布谷地的一桌好菜，<br>收进一本随手可查的菜谱。</h1>" +
        '<p class="rp-hero__lead">公测 ' + all.length + " 道菜谱，按分类、厨具、类型和特殊效果整理；食材、效果与介绍持续补全中。</p></div>" +
        '<div class="rp-hero__stats">' +
        '<div><strong>' + all.length + '</strong><span>道公测菜谱</span></div>' +
        '<div><strong>' + RECIPE_CATS.length + '</strong><span>个分类</span></div>' +
        '<div><strong>' + completeCount + '</strong><span>道资料完整</span></div>' +
        '<div><strong>' + namedCount + '</strong><span>道已有菜名</span></div>' +
        "</div></section>" +
        '<section class="rp-browser card">' +
        '<div class="rp-toolbar">' +
        '<div class="rp-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg>' +
        '<input id="rp-search" type="search" placeholder="搜菜名 / 食材 / 厨具 / 效果…" autocomplete="off" spellcheck="false" value="' + esc(state.recipeQ) + '">' +
        "</div>" +
        '<div class="rp-filters">' +
        '<label class="rp-field"><span>厨具</span><select data-rp-filter="kitchen"><option value="all">全部</option>' +
        kitchens.map((k) => '<option value="' + esc(k) + '"' + (state.recipeKitchen === k ? " selected" : "") + ">" + esc(k) + "</option>").join("") +
        '<option value=""' + (state.recipeKitchen === "" ? " selected" : "") + ">待补充</option></select></label>" +
        '<label class="rp-field"><span>类型</span><select data-rp-filter="grade"><option value="all">全部</option>' +
        grades.map((g) => '<option value="' + esc(g) + '"' + (state.recipeGrade === g ? " selected" : "") + ">" + esc(g) + "</option>").join("") +
        '<option value=""' + (state.recipeGrade === "" ? " selected" : "") + ">待补充</option></select></label>" +
        '<label class="rp-field"><span>效果</span><select data-rp-filter="effect"><option value="all">全部</option>' +
        effects.map((e) => '<option value="' + esc(e) + '"' + (state.recipeEffect === e ? " selected" : "") + ">" + esc(e) + "</option>").join("") +
        '<option value="__none__"' + (state.recipeEffect === "__none__" ? " selected" : "") + ">无效果</option></select></label>" +
        '<label class="rp-field"><span>制作收藏</span><select data-rp-filter="made">' +
        '<option value="all"' + (state.recipeMadeFilter === "all" ? " selected" : "") + ">全部</option>" +
        '<option value="made"' + (state.recipeMadeFilter === "made" ? " selected" : "") + ">已制作</option>" +
        '<option value="not"' + (state.recipeMadeFilter === "not" ? " selected" : "") + ">未制作</option></select></label>" +
        '<label class="rp-check"><input id="rp-complete" type="checkbox"' + (state.recipeComplete ? " checked" : "") + '><span>只看资料完整</span></label>' +
        '<button class="rp-clear" type="button" data-rp-clear>清空筛选</button>' +
        "</div></div>" +
        '<div class="rp-cats" role="group" aria-label="菜谱分类">' + catChips + "</div>" +
        '<div class="rp-layout">' +
        '<div class="rp-index"><div class="rp-index__bar"><span id="rp-count">' + all.length + " 道菜谱</span>" +
        '<span class="rp-index__hint">已制作收藏 <b id="rp-made-count">' + madeCount + "</b> 道</span></div>" +
        '<div class="rp-index__scroll" id="rp-scroll" role="listbox" aria-label="菜谱列表">' + groups +
        '<div class="rp-noresult" id="rp-empty" hidden><strong>没有找到匹配的菜谱</strong><span>换个关键词，或清空筛选再试试。</span></div>' +
        "</div></div>" +
        '<aside class="rp-detail" id="rp-detail" aria-live="polite">' + recipeDetailHTML(active) + "</aside>" +
        "</div></section></div>"
    };
  }

  function recipeEditorHTML(r) {
    const selectedIngredients = new Map((r.ingredients || []).map((i) => [i.name, { qty: i.qty || 1, quality: i.quality || "normal" }]));
    const selectedTags = new Set(r.foodTags || []);
    const ingredientGroups = (RECIPE_OPTS.ingredientGroups || []).map((group) =>
      '<div class="rp-choice-group"><span class="rp-choice-group__label">' + esc(group.label) + "</span><div class=\"rp-choice-grid\">" +
      group.items.map((name) =>
        '<button type="button" class="rp-choice' + (selectedIngredients.has(name) ? " is-on" : "") + '" data-rp-choice="ingredient" data-value="' + esc(name) + '">' + esc(name) + "</button>"
      ).join("") + "</div></div>"
    ).join("");
    const tagChoices = (RECIPE_OPTS.foodTags || []).map((tag) =>
      '<button type="button" class="rp-choice' + (selectedTags.has(tag) ? " is-on" : "") + '" data-rp-choice="tag" data-value="' + esc(tag) + '">' + esc(tag) + "</button>"
    ).join("");
    const effectChoices = (RECIPE_OPTS.effects || []).map((effect) =>
      '<button type="button" class="rp-choice' + (r.effect && r.effect.name === effect.name ? " is-on" : "") + '" data-rp-choice="effect" data-value="' + esc(effect.name) + '">' + esc(effect.name) + "</button>"
    ).join("");
    const tierChoices = r.effect
      ? ((RECIPE_OPTS.effects || []).find((e) => e.name === r.effect.name) || { tiers: [] }).tiers.map((tier) =>
        '<button type="button" class="rp-choice rp-choice--tier' + (r.effect.tier === tier ? " is-on" : "") + '" data-rp-choice="tier" data-value="' + esc(tier) + '">' + esc(tier) + "</button>"
      ).join("")
      : '<span class="rp-missing">先选择一个效果，再选阶级。</span>';
    const qty = Array.from(selectedIngredients.entries()).map(([name, value]) =>
      '<span class="rp-qty"><span>' + esc(name) + "</span>" +
      '<select data-rp-quality="' + esc(name) + '">' +
      (RECIPE_OPTS.ingredientQualities || []).map((q) =>
        '<option value="' + esc(q.key) + '"' + (q.key === value.quality ? " selected" : "") + ">" + esc(q.label) + "</option>"
      ).join("") +
      '</select><input type="number" min="1" max="9" value="' + esc(value.qty) + '" data-rp-qty="' + esc(name) + '" aria-label="' + esc(name) + '数量"></span>'
    ).join("");
    return (
      '<form class="rp-editor" data-rp-editor data-id="' + r.id + '">' +
      '<p class="tb-modal__eyebrow">EDIT RECIPE · ' + esc(r.number) + "</p>" +
      '<h2 class="tb-modal__title">' + esc(r.name || "补充这道菜谱") + "</h2>" +
      '<p class="rp-editor__hint">修改会保存到线上，所有访客刷新后都能看到。食材和特征可以多选。</p>' +
      '<div class="rp-form-grid">' +
      '<label>菜名<input name="name" type="text" value="' + esc(r.name || "") + '" placeholder="待补录菜谱"></label>' +
      '<label>分类<select name="category">' + recipeSelectOptions(RECIPE_CATS.map((c) => c.key), r.category, "选择分类") + "</select></label>" +
      '<label>类型<select name="grade">' + recipeSelectOptions(RECIPE_OPTS.grades || [], r.grade, "待补充") + "</select></label>" +
      '<label>品质<select name="quality">' + recipeSelectOptions(RECIPE_OPTS.qualities || [], r.quality, "待补充") + "</select></label>" +
      '<label>等级<input name="level" type="number" min="1" max="20" value="' + esc(r.level == null ? "" : r.level) + '" placeholder="如 3"></label>' +
      '<label>厨具<select name="kitchen">' + recipeSelectOptions(RECIPE_OPTS.kitchens || [], r.kitchen, "待补充") + "</select></label>" +
      '<label>风味<select name="cuisine">' + recipeSelectOptions(RECIPE_OPTS.cuisines || [], r.cuisine, "待补充") + "</select></label>" +
      '<label>力气<input name="strength" type="number" min="0" max="999" value="' + esc(r.strength == null ? "" : r.strength) + '" placeholder="如 40"></label>' +
      "</div>" +
      '<fieldset class="rp-fieldset"><legend>食材（可多选，可设置品质）</legend>' + ingredientGroups +
      '<div class="rp-qty-box" data-rp-qty-box>' + (qty || '<span class="rp-missing">还没有选择食材。</span>') + "</div></fieldset>" +
      '<fieldset class="rp-fieldset"><legend>特殊效果</legend><div class="rp-choice-grid">' + effectChoices +
      '<button type="button" class="rp-choice' + (r.effect ? "" : " is-on") + '" data-rp-choice="effect" data-value="">无效果</button></div>' +
      '<div class="rp-tier-box" data-rp-tier-box>' + tierChoices + "</div></fieldset>" +
      '<fieldset class="rp-fieldset"><legend>菜品特征（可多选）</legend><div class="rp-choice-grid">' + tagChoices + "</div></fieldset>" +
      '<label class="rp-fieldset rp-fieldset--desc"><span>料理介绍</span><textarea name="description" rows="4" placeholder="写一段这道菜的介绍…">' + esc(r.description || "") + "</textarea></label>" +
      '<div class="rp-editor__actions">' +
      '<button class="btn small primary" type="submit">保存菜谱</button>' +
      '<button class="btn small ghost" type="button" data-rp-reset-one="' + r.id + '">恢复此菜谱默认</button>' +
      '<button class="btn small ghost" type="button" data-modal-close>取消</button>' +
      "</div></form>"
    );
  }

  function openRecipeEditor(id) {
    if (!editMode) {
      notify("请先开启编辑模式", true);
      return;
    }
    const r = recipeById(id);
    if (!r) return;
    showModal(recipeEditorHTML(r), true);
  }

  function syncRecipeQtyBox(form) {
    const box = $("[data-rp-qty-box]", form);
    if (!box) return;
    const selected = $$('[data-rp-choice="ingredient"].is-on', form).map((b) => b.getAttribute("data-value"));
    const old = new Map($$("[data-rp-qty]", box).map((input) => [
      input.getAttribute("data-rp-qty"),
      { qty: input.value, quality: $('[data-rp-quality="' + CSS.escape(input.getAttribute("data-rp-qty")) + '"]', box)?.value || "normal" }
    ]));
    box.innerHTML = selected.length
      ? selected.map((name) => {
        const prev = old.get(name) || { qty: 1, quality: "normal" };
        return '<span class="rp-qty"><span>' + esc(name) + "</span>" +
          '<select data-rp-quality="' + esc(name) + '">' +
          (RECIPE_OPTS.ingredientQualities || []).map((q) =>
            '<option value="' + esc(q.key) + '"' + (q.key === prev.quality ? " selected" : "") + ">" + esc(q.label) + "</option>"
          ).join("") +
          '</select><input type="number" min="1" max="9" value="' + esc(prev.qty) + '" data-rp-qty="' + esc(name) + '"></span>';
      }).join("")
      : '<span class="rp-missing">还没有选择食材。</span>';
  }

  function syncRecipeTierBox(form) {
    const box = $("[data-rp-tier-box]", form);
    if (!box) return;
    const effectName = $$('[data-rp-choice="effect"].is-on', form)[0]?.getAttribute("data-value") || "";
    const effect = (RECIPE_OPTS.effects || []).find((e) => e.name === effectName);
    if (!effect) {
      box.innerHTML = '<span class="rp-missing">先选择一个效果，再选阶级。</span>';
      return;
    }
    const old = $$('[data-rp-choice="tier"].is-on', box).map((b) => b.getAttribute("data-value"))[0] || "";
    box.innerHTML = effect.tiers.map((tier) =>
      '<button type="button" class="rp-choice rp-choice--tier' + (tier === old ? " is-on" : "") + '" data-rp-choice="tier" data-value="' + esc(tier) + '">' + esc(tier) + "</button>"
    ).join("");
  }

  function saveRecipe(form) {
    if (!editMode || !currentUser) {
      notify("请先登录管理员账号", true);
      return;
    }
    const id = Number(form.getAttribute("data-id"));
    const base = RECIPE_MAP.get(id);
    if (!base) return;
    const value = (name) => {
      const field = form.elements[name];
      return field ? String(field.value || "").trim() : "";
    };
    const ingredients = $$('[data-rp-choice="ingredient"].is-on', form).map((button) => {
      const name = button.getAttribute("data-value");
      const input = $('[data-rp-qty="' + CSS.escape(name) + '"]', form);
      const qualitySelect = $('[data-rp-quality="' + CSS.escape(name) + '"]', form);
      return {
        name,
        qty: Math.max(1, Math.min(9, Number(input && input.value) || 1)),
        quality: qualitySelect ? qualitySelect.value : "normal"
      };
    });
    const effectName = $$('[data-rp-choice="effect"].is-on', form)[0]?.getAttribute("data-value") || "";
    const effectTier = $$('[data-rp-choice="tier"].is-on', form)[0]?.getAttribute("data-value") || "";
    const patch = {
      name: value("name") || null,
      category: value("category") || base.category || "主食",
      grade: value("grade") || null,
      quality: value("quality") || null,
      level: value("level") ? Number(value("level")) : null,
      kitchen: value("kitchen") || null,
      cuisine: value("cuisine") || null,
      strength: value("strength") ? Number(value("strength")) : null,
      foodTags: $$('[data-rp-choice="tag"].is-on', form).map((b) => b.getAttribute("data-value")),
      ingredients,
      effect: effectName ? { name: effectName, tier: effectTier || null } : null,
      description: value("description")
    };
    const overrides = recipeOverrides();
    overrides[String(id)] = patch;
    localOverrides[RECIPE_KEY] = JSON.stringify(overrides);
    persistLocal();
    queueRemoteSave(RECIPE_KEY);
    closeModal();
    requestRender();
    notify("菜谱已保存，刷新后所有访客都能看到");
  }

  async function resetRecipeOne(id) {
    if (!window.confirm("确定恢复这道菜谱的默认资料吗？这条线上修改会被清除。")) return;
    const overrides = recipeOverrides();
    delete overrides[String(id)];
    localOverrides[RECIPE_KEY] = JSON.stringify(overrides);
    persistLocal();
    queueRemoteSave(RECIPE_KEY);
    closeModal();
    requestRender();
    notify("已恢复这道菜谱的默认资料");
  }

  function filterRecipes(root) {
    const q = state.recipeQ.trim().toLowerCase();
    const cards = $$("[data-rp-item]", root);
    let shown = 0;
    cards.forEach((card) => {
      const kitchen = card.getAttribute("data-kitchen") || "";
      const grade = card.getAttribute("data-grade") || "";
      const effect = card.getAttribute("data-effect") || "";
      const made = card.getAttribute("data-made") === "1";
      const hit =
        (!q || (card.getAttribute("data-search") || "").includes(q)) &&
        (state.recipeCategory === "all" || card.getAttribute("data-cat") === state.recipeCategory) &&
        (state.recipeKitchen === "all" || (state.recipeKitchen === "" ? !kitchen : kitchen === state.recipeKitchen)) &&
        (state.recipeGrade === "all" || (state.recipeGrade === "" ? !grade : grade === state.recipeGrade)) &&
        (state.recipeEffect === "all" || (state.recipeEffect === "__none__" ? !effect : effect === state.recipeEffect)) &&
        (state.recipeMadeFilter === "all" || (state.recipeMadeFilter === "made" ? made : !made)) &&
        (!state.recipeComplete || card.getAttribute("data-complete") === "1");
      card.hidden = !hit;
      if (hit) shown += 1;
    });
    $$("[data-rp-group]", root).forEach((group) => {
      group.hidden = !group.querySelector("[data-rp-item]:not([hidden])");
    });
    const count = $("#rp-count", root);
    if (count) count.textContent = shown + " / " + cards.length + " 道菜谱";
    const empty = $("#rp-empty", root);
    if (empty) empty.hidden = shown !== 0;
    const current = cards.find((card) => Number(card.getAttribute("data-rp-item")) === state.recipeId);
    if (shown && current && current.hidden) {
      const first = cards.find((card) => !card.hidden);
      if (first) selectRecipe(Number(first.getAttribute("data-rp-item")), false);
    }
  }

  function updateRecipeMadeUI(id, made) {
    const card = $('[data-rp-item="' + id + '"]');
    if (card) {
      card.classList.toggle("is-made", made);
      card.setAttribute("data-made", made ? "1" : "0");
      const mark = $(".rp-made-mark", card);
      if (mark) mark.hidden = !made;
    }
    $$('[data-rp-made="' + id + '"]').forEach((button) => {
      button.classList.toggle("is-on", made);
      button.setAttribute("aria-pressed", String(made));
      const label = $("[data-rp-made-label]", button);
      if (label) label.textContent = made ? "已制作收藏" : "标记为已制作";
      const bar = button.closest(".rp-made-bar");
      if (bar) bar.classList.toggle("is-made", made);
    });
    const count = $("#rp-made-count");
    if (count) count.textContent = state.recipeMade.size;
    if (state.recipeMadeFilter !== "all") filterRecipes(document);
    notify(made ? "已加入制作收藏" : "已取消制作收藏");
  }

  function isNarrowRecipe() {
    return window.matchMedia("(max-width: 960px)").matches;
  }

  function selectRecipe(id, allowModal) {
    state.recipeId = Number(id);
    $$("[data-rp-item]").forEach((card) => {
      const on = Number(card.getAttribute("data-rp-item")) === state.recipeId;
      card.classList.toggle("is-on", on);
      card.setAttribute("aria-selected", String(on));
    });
    const r = recipeById(id);
    const detail = $("#rp-detail");
    if (detail) detail.innerHTML = recipeDetailHTML(r);
    if (r && allowModal !== false && isNarrowRecipe()) {
      showModal(recipeDetailHTML(r));
    }
  }

  /* ------------------------------------------------------------------ */
  /* 反馈板                                                               */
  /* ------------------------------------------------------------------ */

  const FB_STATUS = [
    { key: "open", label: "未解决", cls: "is-open", order: 0 },
    { key: "doing", label: "在解决", cls: "is-doing", order: 1 },
    { key: "done", label: "已解决", cls: "is-done", order: 2 }
  ];

  function fbStatusInfo(key) {
    return FB_STATUS.find((s) => s.key === key) || FB_STATUS[0];
  }

  function feedbackTime(value) {
    const ms = typeof value === "number" ? value : Date.parse(value);
    if (!ms || !Number.isFinite(ms)) return "";
    const diff = Math.max(0, Date.now() - ms);
    if (diff < 60000) return "刚刚";
    if (diff < 3600000) return Math.floor(diff / 60000) + " 分钟前";
    if (diff < 86400000) return Math.floor(diff / 3600000) + " 小时前";
    const d = new Date(ms);
    return (d.getMonth() + 1) + "月" + d.getDate() + "日";
  }

  function feedbackVotes() {
    try {
      const raw = localStorage.getItem(FEEDBACK_VOTES_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return {
        likes: Array.isArray(obj.likes) ? obj.likes : [],
        urgent: Array.isArray(obj.urgent) ? obj.urgent : []
      };
    } catch (err) {
      return { likes: [], urgent: [] };
    }
  }

  function feedbackHasVoted(kind, id) {
    return feedbackVotes()[kind].includes(String(id));
  }

  function feedbackMarkVoted(kind, id) {
    const votes = feedbackVotes();
    if (!votes[kind].includes(String(id))) votes[kind].push(String(id));
    try { localStorage.setItem(FEEDBACK_VOTES_KEY, JSON.stringify(votes)); } catch (err) {}
  }

  async function feedbackFetchBoard() {
    const res = await fetch(FEEDBACK_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (res.status === 404) return { version: 1, items: [] };
    if (!res.ok) throw new Error("读取反馈失败（" + res.status + "）");
    const data = await res.json();
    const items = Array.isArray(data && data.items) ? data.items.filter((item) => item && item.id && item.text) : [];
    return { version: 1, items };
  }

  async function feedbackSaveBoard(board) {
    let items = (board.items || []).slice(-80);
    let payload = { version: 1, items };
    while (items.length > 1 && JSON.stringify(payload).length > 58000) {
      items = items.slice(1);
      payload = { version: 1, items };
    }
    const res = await fetch(FEEDBACK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("保存反馈失败（" + res.status + "）");
    return items;
  }

  async function feedbackMutate(mutator) {
    const board = await feedbackFetchBoard();
    const next = mutator({ version: 1, items: board.items.map((item) => Object.assign({}, item, {
      replies: Array.isArray(item.replies) ? item.replies.slice() : []
    })) });
    const saved = await feedbackSaveBoard(next);
    state.feedbackItems = saved;
    state.feedbackLoaded = true;
    state.feedbackError = "";
    return next;
  }

  function feedbackSortedItems() {
    return state.feedbackItems
      .filter((item) => state.feedbackStatus === "all" || item.status === state.feedbackStatus)
      .slice()
      .sort((a, b) => {
        const sa = fbStatusInfo(a.status).order;
        const sb = fbStatusInfo(b.status).order;
        if (sa !== sb) return sa - sb;
        if ((b.urgent || 0) !== (a.urgent || 0)) return (b.urgent || 0) - (a.urgent || 0);
        if ((b.likes || 0) !== (a.likes || 0)) return (b.likes || 0) - (a.likes || 0);
        return (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0);
      });
  }

  function feedbackItemHTML(item) {
    const status = fbStatusInfo(item.status);
    const votes = feedbackVotes();
    const liked = votes.likes.includes(String(item.id));
    const urged = votes.urgent.includes(String(item.id));
    const replies = Array.isArray(item.replies) && item.replies.length
      ? '<div class="fb-replies">' + item.replies.map((reply) =>
        '<div class="fb-reply"><span>管理员回复</span><p>' + esc(reply.text) + "</p></div>"
      ).join("") + "</div>"
      : "";
    const admin = currentUser
      ? '<div class="fb-admin">' +
        '<span class="fb-admin__label">状态</span>' +
        FB_STATUS.map((s) =>
          '<button type="button" class="fb-status-btn ' + s.cls + (item.status === s.key ? " is-on" : "") +
          '" data-fb-status="' + s.key + '" data-fb-id="' + esc(item.id) + '">' + s.label + "</button>"
        ).join("") +
        '<button type="button" class="fb-reply-toggle" data-fb-reply-toggle="' + esc(item.id) + '">回复</button>' +
        "</div>" +
        '<form class="fb-reply-form" data-fb-reply-form data-fb-id="' + esc(item.id) + '" hidden>' +
        '<textarea name="reply" rows="2" maxlength="500" placeholder="写一条公开回复…" required></textarea>' +
        '<button class="btn tiny primary" type="submit">发布回复</button></form>'
      : "";
    return (
      '<article class="fb-item ' + status.cls + '" data-fb-item="' + esc(item.id) + '">' +
      '<div class="fb-item__head"><div class="fb-item__who"><strong>' + esc(item.name || "匿名") + "</strong>" +
      '<span class="fb-item__time">' + esc(feedbackTime(item.createdAt)) + "</span></div>" +
      '<span class="fb-status ' + status.cls + '">' + status.label + "</span></div>" +
      '<p class="fb-item__text">' + esc(item.text) + "</p>" +
      '<div class="fb-actions">' +
      '<button type="button" class="fb-vote' + (liked ? " is-voted" : "") + '" data-fb-like="' + esc(item.id) + '"' + (liked ? " disabled" : "") + ">👍 赞 <b>" + esc(item.likes || 0) + "</b></button>" +
      '<button type="button" class="fb-vote fb-vote--urgent' + (urged ? " is-voted" : "") + '" data-fb-urgent="' + esc(item.id) + '"' + (urged ? " disabled" : "") + ">🔥 急 <b>" + esc(item.urgent || 0) + "</b></button>" +
      "</div>" + replies + admin + "</article>"
    );
  }

  function renderFeedbackFilters() {
    $$("[data-fb-filter]").forEach((button) => {
      const on = button.getAttribute("data-fb-filter") === state.feedbackStatus;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
  }

  function renderFeedbackList() {
    const list = $("#fb-list");
    if (!list) return;
    if (state.feedbackError) {
      list.innerHTML = '<div class="fb-empty"><strong>反馈板暂时没连上</strong><span>' + esc(state.feedbackError) + '</span><button type="button" class="btn small ghost" data-fb-reload>重新加载</button></div>';
      return;
    }
    if (!state.feedbackLoaded) {
      list.innerHTML = '<div class="fb-empty"><strong>正在读取反馈…</strong><span>很快就好。</span></div>';
      return;
    }
    const items = feedbackSortedItems();
    list.innerHTML = items.length
      ? items.map(feedbackItemHTML).join("")
      : '<div class="fb-empty"><strong>这里还没有符合条件的反馈</strong><span>发一条，或者换个状态看看。</span></div>';
    const count = $("#fb-count");
    if (count) count.textContent = items.length + " 条";
    const total = $("#fb-total");
    if (total) total.textContent = state.feedbackItems.length;
    $$("[data-fb-stat]").forEach((el) => {
      el.textContent = state.feedbackItems.filter((item) => item.status === el.getAttribute("data-fb-stat")).length;
    });
    renderFeedbackFilters();
  }

  async function loadFeedbackBoard(force) {
    if (state.feedbackLoaded && !force) {
      renderFeedbackList();
      return;
    }
    state.feedbackError = "";
    state.feedbackLoaded = false;
    renderFeedbackList();
    try {
      const board = await feedbackFetchBoard();
      state.feedbackItems = board.items;
      state.feedbackLoaded = true;
    } catch (err) {
      state.feedbackError = err.message || "网络错误";
      state.feedbackLoaded = false;
    }
    renderFeedbackList();
  }

  function viewFeedback() {
    const total = state.feedbackLoaded ? state.feedbackItems.length : 0;
    return {
      title: "反馈板 · " + (window.SITE_CONFIG?.siteName || "掌上星布谷地"),
      html:
        '<div class="page fb-page">' +
        '<section class="fb-hero">' +
        '<div><p class="eyebrow">COMMUNITY FEEDBACK</p>' +
        "<h1>把问题留在这里，<br>一起把工具箱做得更好。</h1>" +
        '<p class="fb-hero__lead">不用登录，匿名或用昵称发送。点赞和「急」会让更多人看到，管理员会标记处理状态并公开回复。</p></div>' +
        '<div class="fb-stats">' +
        '<div><strong id="fb-total">' + total + "</strong><span>条反馈</span></div>" +
        '<div><strong data-fb-stat="open">0</strong><span>未解决</span></div>' +
        '<div><strong data-fb-stat="doing">0</strong><span>在解决</span></div>' +
        '<div><strong data-fb-stat="done">0</strong><span>已解决</span></div>' +
        "</div></section>" +
        '<div class="fb-layout">' +
        '<form class="fb-form card" data-fb-form>' +
        '<div class="fb-form__head"><p class="eyebrow">SEND FEEDBACK</p><h2>发一条反馈</h2></div>' +
        '<label class="fb-anon"><input type="checkbox" name="anonymous" checked><span>匿名发送</span></label>' +
        '<label class="fb-name">昵称<input type="text" name="name" maxlength="24" placeholder="不登录也能留个名字" disabled></label>' +
        '<label class="fb-text">内容<textarea name="text" rows="5" maxlength="1000" placeholder="遇到了什么问题？想补充哪道菜的资料？或者有什么建议…" required></textarea></label>' +
        '<div class="fb-form__foot"><span>请勿填写密码等敏感信息</span><button class="btn primary" type="submit">发送反馈</button></div>' +
        "</form>" +
        '<section class="fb-board card">' +
        '<div class="fb-board__head"><div><p class="eyebrow">BOARD</p><h2>大家的声音</h2></div>' +
        '<div class="fb-filters" role="group" aria-label="按状态筛选反馈">' +
        '<button type="button" class="fb-filter' + (state.feedbackStatus === "all" ? " is-on" : "") + '" data-fb-filter="all">全部</button>' +
        FB_STATUS.map((s) => '<button type="button" class="fb-filter' + (state.feedbackStatus === s.key ? " is-on" : "") + '" data-fb-filter="' + s.key + '">' + s.label + "</button>").join("") +
        "</div></div>" +
        '<div class="fb-board__bar"><span id="fb-count">0 条</span><span>「急」多的反馈会排在前面</span></div>' +
        '<div class="fb-list" id="fb-list"><div class="fb-empty"><strong>正在读取反馈…</strong><span>很快就好。</span></div></div>' +
        "</section></div></div>"
    };
  }

  async function submitFeedback(form) {
    const anonymous = form.querySelector('input[name="anonymous"]');
    const nameInput = form.querySelector('input[name="name"]');
    const textInput = form.querySelector('textarea[name="text"]');
    const text = String(textInput && textInput.value || "").trim();
    if (!text) {
      notify("先写一点反馈内容吧", true);
      return;
    }
    const last = Number(localStorage.getItem(FEEDBACK_SENT_KEY) || 0);
    if (Date.now() - last < 20000) {
      notify("刚发过一条，稍等一会儿再发吧", true);
      return;
    }
    const name = anonymous && anonymous.checked ? "匿名" : String(nameInput && nameInput.value || "").trim().slice(0, 24) || "匿名";
    const item = {
      id: "fb_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7),
      name,
      text: text.slice(0, 1000),
      createdAt: Date.now(),
      likes: 0,
      urgent: 1,
      status: "open",
      replies: []
    };
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    try {
      await feedbackMutate((board) => {
        board.items.push(item);
        return board;
      });
      try { localStorage.setItem(FEEDBACK_SENT_KEY, String(Date.now())); } catch (err) {}
      form.reset();
      if (anonymous) anonymous.checked = true;
      if (nameInput) nameInput.disabled = true;
      renderFeedbackList();
      notify("反馈已发送，谢谢！");
    } catch (err) {
      notify("发送失败：" + (err.message || "网络错误"), true);
    } finally {
      if (submit) submit.disabled = false;
    }
  }

  async function voteFeedback(kind, id) {
    if (feedbackHasVoted(kind, id)) {
      notify(kind === "urgent" ? "你已经标记过这条很急了" : "你已经点过赞了");
      return;
    }
    try {
      await feedbackMutate((board) => {
        const item = board.items.find((x) => x.id === id);
        if (item) item[kind] = (Number(item[kind]) || 0) + 1;
        return board;
      });
      feedbackMarkVoted(kind, id);
      renderFeedbackList();
    } catch (err) {
      notify("操作失败：" + (err.message || "网络错误"), true);
    }
  }

  async function setFeedbackStatus(id, status) {
    if (!currentUser) {
      notify("请先登录管理员账号", true);
      return;
    }
    try {
      await feedbackMutate((board) => {
        const item = board.items.find((x) => x.id === id);
        if (item) item.status = status;
        return board;
      });
      renderFeedbackList();
      notify("状态已更新");
    } catch (err) {
      notify("更新失败：" + (err.message || "网络错误"), true);
    }
  }

  async function replyFeedback(form) {
    if (!currentUser) {
      notify("请先登录管理员账号", true);
      return;
    }
    const id = form.getAttribute("data-fb-id");
    const text = String(form.querySelector("textarea")?.value || "").trim();
    if (!text) {
      notify("回复内容不能为空", true);
      return;
    }
    try {
      await feedbackMutate((board) => {
        const item = board.items.find((x) => x.id === id);
        if (item) {
          item.replies = Array.isArray(item.replies) ? item.replies : [];
          item.replies.push({ text: text.slice(0, 500), createdAt: Date.now() });
        }
        return board;
      });
      renderFeedbackList();
      notify("回复已发布");
    } catch (err) {
      notify("回复失败：" + (err.message || "网络错误"), true);
    }
  }

  /* ------------------------------------------------------------------ */
  /* 弹层                                                                 */
  /* ------------------------------------------------------------------ */

  function ensureModal() {
    let modal = $("#tb-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "tb-modal";
    modal.className = "tb-modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="tb-modal__mask" data-modal-close></div>' +
      '<div class="tb-modal__card" role="dialog" aria-modal="true" aria-label="详情">' +
      '<button class="tb-modal__x" type="button" data-modal-close aria-label="关闭">×</button>' +
      '<div class="tb-modal__body" id="tb-modal-body"></div>' +
      "</div>";
    document.body.appendChild(modal);
    return modal;
  }

  function showModal(html, wide) {
    const modal = ensureModal();
    $("#tb-modal-body", modal).innerHTML = html;
    const card = $(".tb-modal__card", modal);
    if (card) card.classList.toggle("is-wide", Boolean(wide));
    modal.hidden = false;
    modalOpen = true;
    document.body.classList.add("has-tb-modal");
    applyEditMode(modal);
    const close = $(".tb-modal__x", modal);
    if (close) close.focus({ preventScroll: true });
  }

  function closeModal() {
    const modal = $("#tb-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modalOpen = false;
    document.body.classList.remove("has-tb-modal");
  }

  function openNeighborEntry(cat, index) {
    const me = neighborByName(state.nbName);
    if (!me) return;
    const entry = (me.profile?.[cat] || [])[index];
    if (!entry) return;
    const base = "nb." + me.name + "." + cat + "." + index;
    const ability = entry.ability || entry.abilityText
      ? '<div class="tb-ability"><span class="tb-ability__label">友邻能力</span>' +
        editable(base + ".ability", entry.ability || "待补充", "strong", "tb-ability__name") +
        editableBlock(base + ".abilityText", entry.abilityText || "待补充", "p", "tb-ability__text") +
        "</div>"
      : "";
    showModal(
      '<p class="tb-modal__eyebrow">' + esc(CATS.find((c) => c.key === cat)?.label || "") + "</p>" +
      editable(base + ".name", entry.name || "待补充", "h2", "tb-modal__title") +
      editableBlock(base + ".detail", entry.detail || "这条还没有写详情。", "p", "tb-modal__text") +
      ability
    );
  }

  function openSpecies(id) {
    const sp = SPECIES_MAP.get(id);
    if (!sp) return;
    const base = "ss.species." + sp.id;
    showModal(
      '<div class="tb-sp">' +
      '<span class="tb-sp__art">' + (sp.icon ? '<img src="' + esc(sp.icon) + '" alt="">' : "?") + "</span>" +
      "<div>" + editable(base + ".name", sp.displayName || sp.name, "h2", "tb-modal__title") +
      '<div class="tb-sp__meta"><span class="ss-type">' + esc(sp.kindName) + "</span>" +
      (sp.grade ? '<em class="ss-grade ss-grade--' + esc(sp.grade) + '">' + esc(sp.grade) + "</em>" : "") +
      (sp.isletSpecialty ? '<span class="ss-special">星屿特产</span>' : "") + "</div></div></div>" +
      editableBlock(base + ".detail", sp.detail || "这个物种还没有写详情。", "p", "tb-modal__text")
    );
  }

  /* ------------------------------------------------------------------ */
  /* 编辑工具栏                                                           */
  /* ------------------------------------------------------------------ */

  function ensureDock() {
    let dock = $("#edit-dock");
    if (dock) return dock;
    dock = document.createElement("div");
    dock.id = "edit-dock";
    dock.className = "edit-dock";
    dock.innerHTML =
      '<button class="edit-toggle" type="button" data-edit-toggle aria-expanded="false">✎ 编辑内容</button>' +
      '<div class="edit-panel" hidden>' +
      '<div class="edit-auth" data-auth-box>' +
      '<p class="edit-auth__status" data-auth-status>正在检查登录…</p>' +
      '<form class="edit-auth__form" data-login-form hidden>' +
      '<input type="email" name="email" placeholder="管理员邮箱" autocomplete="username" required>' +
      '<input type="password" name="password" placeholder="密码" autocomplete="current-password" required>' +
      '<button class="btn small primary" type="submit" data-login-submit>登录</button>' +
      "</form>" +
      '<button class="btn small ghost" type="button" data-logout hidden>退出登录</button>' +
      "</div>" +
      '<p class="edit-panel__title" data-panel-title>编辑模式</p>' +
      '<p class="edit-panel__hint" data-panel-hint>直接点页面上的文字修改，改动会保存到 Supabase，所有访客刷新后都能看到。</p>' +
      '<div class="edit-panel__actions" data-edit-actions>' +
      '<button type="button" class="btn small primary" data-edit-done>完成</button>' +
      '<button type="button" class="btn small ghost" data-edit-sync>同步到线上</button>' +
      '<button type="button" class="btn small ghost" data-edit-export>导出</button>' +
      '<button type="button" class="btn small ghost" data-edit-import>导入</button>' +
      '<button type="button" class="btn small danger" data-edit-reset>恢复默认</button>' +
      "</div>" +
      '<input id="tb-import-file" type="file" accept="application/json,.json" hidden>' +
      "</div>";
    document.body.appendChild(dock);
    return dock;
  }

  function syncDock() {
    let dock = $("#edit-dock");
    if (!dock) {
      const route = window.FlowerApp && typeof window.FlowerApp.getRoute === "function"
        ? window.FlowerApp.getRoute()
        : null;
      if (!route || !["neighbors", "map", "tools", "recipes", "feedback"].includes(route.name)) return;
      dock = ensureDock();
    }

    const needs = needsLogin();
    const toggle = $("[data-edit-toggle]", dock);
    const panel = $(".edit-panel", dock);
    const status = $("[data-auth-status]", dock);
    const form = $("[data-login-form]", dock);
    const logout = $("[data-logout]", dock);
    const title = $("[data-panel-title]", dock);
    const hint = $("[data-panel-hint]", dock);
    const actions = $("[data-edit-actions]", dock);

    if (toggle) {
      toggle.textContent = editMode ? "✓ 完成编辑" : (needs ? "管理员登录" : "✎ 编辑内容");
      toggle.classList.toggle("is-on", editMode);
      toggle.setAttribute("aria-expanded", String(editMode || loginOpen));
    }
    if (panel) panel.hidden = !(editMode || loginOpen);
    if (status) {
      if (!hasSupabase()) {
        status.textContent = "线上同步未配置，修改只保存在本浏览器。";
      } else if (currentUser) {
        status.textContent = "已登录：" + (currentUser.email || "管理员");
      } else {
        status.textContent = "未登录。登录后修改会同步给所有访客。";
      }
    }
    if (form) form.hidden = !needs;
    if (logout) logout.hidden = !currentUser;
    if (actions) actions.hidden = needs;
    if (title) title.textContent = needs ? "管理员登录" : "编辑模式";
    if (hint) {
      hint.textContent = needs
        ? "用管理员邮箱登录。访客只能看，不能修改。"
        : "直接点页面上的文字修改，改动会保存到 Supabase，所有访客刷新后都能看到。";
    }
  }

  function setEditMode(on) {
    if (on && needsLogin()) {
      loginOpen = true;
      syncDock();
      notify("请先登录管理员账号", true);
      return;
    }
    editMode = Boolean(on);
    if (editMode) loginOpen = false;
    applyEditMode(document);
    syncDock();
    const route = window.FlowerApp && typeof window.FlowerApp.getRoute === "function"
      ? window.FlowerApp.getRoute()
      : null;
    if (!editMode || (route && route.name === "recipes")) requestRender();
    notify(editMode ? "编辑模式已开启：点页面文字即可修改" : "修改已保存");
  }

  function exportContent() {
    const merged = Object.assign({}, fileOverrides, remoteOverrides, localOverrides);
    const blob = new Blob([JSON.stringify(merged, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "content-overrides.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("已导出 content-overrides.json");
  }

  function importContent(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result || "{}"));
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("bad");
        Object.keys(obj).forEach((key) => {
          if (typeof obj[key] === "string") localOverrides[key] = obj[key];
        });
        persistLocal();
        requestRender();
        notify("内容已导入");
        if (currentUser) syncAllLocal();
      } catch (err) {
        notify("导入失败：请选择本站导出的 JSON 文件", true);
      }
    };
    reader.readAsText(file, "utf-8");
  }

  async function resetContent() {
    const online = currentUser && supabaseClient;
    const message = online
      ? "确定恢复默认文字吗？本浏览器的修改和线上保存的内容都会被清除。"
      : "确定要恢复默认文字吗？本浏览器里保存的修改会被清除。";
    if (!window.confirm(message)) return;

    localOverrides = {};
    persistLocal();
    if (online) {
      const { error } = await supabaseClient.from("site_content").delete().neq("key", "");
      if (error) {
        notify("清除线上内容失败：" + error.message, true);
        return;
      }
      remoteOverrides = {};
    }
    requestRender();
    notify("已恢复默认文字");
  }

  /* ------------------------------------------------------------------ */
  /* 地图交互                                                             */
  /* ------------------------------------------------------------------ */

  function filterMap(root) {
    const q = state.q.trim().toLowerCase();
    const points = $$(".ss-point", root);
    let shown = 0;
    points.forEach((p) => {
      const hit = !q || (p.getAttribute("data-search") || "").includes(q);
      p.hidden = !hit;
      if (hit) shown += 1;
    });
    $$(".ss-sp", root).forEach((tile) => {
      tile.classList.toggle("is-hit", Boolean(q) && (tile.getAttribute("data-search") || "").includes(q));
    });
    const count = $("#ss-count", root);
    if (count) {
      count.textContent = q ? shown + " / " + points.length + " 个点位匹配" : points.length + " 个点位";
      count.classList.toggle("is-empty", Boolean(q) && shown === 0);
    }
  }

  function setZoom(next) {
    state.zoom = Math.max(60, Math.min(240, Math.round(next / 20) * 20));
    const stage = $("#ss-stage");
    const scroll = $("#ss-scroll");
    const label = $("#ss-zoom-label");
    if (label) label.textContent = state.zoom + "%";
    if (!stage || !scroll) return;
    const oldW = stage.offsetWidth || 1;
    const oldH = stage.offsetHeight || 1;
    const cx = scroll.scrollLeft + scroll.clientWidth / 2;
    const cy = scroll.scrollTop + scroll.clientHeight / 2;
    stage.style.width = state.zoom + "%";
    const newW = stage.offsetWidth || 1;
    const newH = stage.offsetHeight || 1;
    scroll.scrollLeft = (cx / oldW) * newW - scroll.clientWidth / 2;
    scroll.scrollTop = (cy / oldH) * newH - scroll.clientHeight / 2;
  }

  /* ------------------------------------------------------------------ */
  /* 事件                                                                 */
  /* ------------------------------------------------------------------ */

  function bindEvents() {
    // 编辑模式下，点击可编辑文字不要触发链接 / 卡片
    document.addEventListener("click", (event) => {
      if (!editMode) return;
      const target = event.target.closest("[contenteditable='true']");
      if (!target) return;
      const link = event.target.closest("a");
      if (link) event.preventDefault();
      event.stopPropagation();
    }, true);

    document.addEventListener("click", (event) => {
      const t = event.target;

      const avatar = t.closest("[data-nb-avatar]");
      if (avatar) {
        state.nbName = avatar.getAttribute("data-nb-avatar");
        requestRender();
        return;
      }
      const nbTab = t.closest("[data-nb-tab]");
      if (nbTab) {
        state.nbTab = nbTab.getAttribute("data-nb-tab");
        requestRender();
        return;
      }
      const nbEntry = t.closest("[data-nb-entry]");
      if (nbEntry) {
        const [cat, i] = nbEntry.getAttribute("data-nb-entry").split(":");
        openNeighborEntry(cat, Number(i));
        return;
      }
      const recipeEdit = t.closest("[data-rp-edit]");
      if (recipeEdit) {
        openRecipeEditor(Number(recipeEdit.getAttribute("data-rp-edit")));
        return;
      }
      const recipeItem = t.closest("[data-rp-item]");
      if (recipeItem) {
        selectRecipe(Number(recipeItem.getAttribute("data-rp-item")), true);
        return;
      }
      const recipeCat = t.closest("[data-rp-category]");
      if (recipeCat) {
        state.recipeCategory = recipeCat.getAttribute("data-rp-category");
        $$("[data-rp-category]").forEach((button) => {
          const on = button.getAttribute("data-rp-category") === state.recipeCategory;
          button.classList.toggle("is-on", on);
          button.setAttribute("aria-pressed", String(on));
        });
        filterRecipes(document);
        return;
      }
      if (t.closest("[data-rp-clear]")) {
        state.recipeQ = "";
        state.recipeCategory = "all";
        state.recipeKitchen = "all";
        state.recipeGrade = "all";
        state.recipeEffect = "all";
        state.recipeComplete = false;
        state.recipeMadeFilter = "all";
        requestRender();
        return;
      }
      const madeButton = t.closest("[data-rp-made]");
      if (madeButton) {
        const id = Number(madeButton.getAttribute("data-rp-made"));
        const made = toggleRecipeMade(id);
        updateRecipeMadeUI(id, made);
        return;
      }
      const recipeChoice = t.closest("[data-rp-choice]");
      if (recipeChoice) {
        const form = recipeChoice.closest("[data-rp-editor]");
        const kind = recipeChoice.getAttribute("data-rp-choice");
        if (form && kind === "ingredient") {
          recipeChoice.classList.toggle("is-on");
          syncRecipeQtyBox(form);
          return;
        }
        if (form && kind === "tag") {
          recipeChoice.classList.toggle("is-on");
          return;
        }
        if (form && (kind === "effect" || kind === "tier")) {
          $$('[data-rp-choice="' + kind + '"]', form).forEach((button) => button.classList.remove("is-on"));
          recipeChoice.classList.add("is-on");
          if (kind === "effect") syncRecipeTierBox(form);
          return;
        }
        return;
      }
      const resetOne = t.closest("[data-rp-reset-one]");
      if (resetOne) {
        resetRecipeOne(Number(resetOne.getAttribute("data-rp-reset-one")));
        return;
      }
      const fbFilter = t.closest("[data-fb-filter]");
      if (fbFilter) {
        state.feedbackStatus = fbFilter.getAttribute("data-fb-filter");
        renderFeedbackList();
        return;
      }
      const fbLike = t.closest("[data-fb-like]");
      if (fbLike) {
        voteFeedback("likes", fbLike.getAttribute("data-fb-like"));
        return;
      }
      const fbUrgent = t.closest("[data-fb-urgent]");
      if (fbUrgent) {
        voteFeedback("urgent", fbUrgent.getAttribute("data-fb-urgent"));
        return;
      }
      const fbStatus = t.closest("[data-fb-status]");
      if (fbStatus) {
        setFeedbackStatus(fbStatus.getAttribute("data-fb-id"), fbStatus.getAttribute("data-fb-status"));
        return;
      }
      const fbReplyToggle = t.closest("[data-fb-reply-toggle]");
      if (fbReplyToggle) {
        const form = $('[data-fb-reply-form][data-fb-id="' + CSS.escape(fbReplyToggle.getAttribute("data-fb-reply-toggle")) + '"]');
        if (form) {
          form.hidden = !form.hidden;
          if (!form.hidden) form.querySelector("textarea")?.focus();
        }
        return;
      }
      if (t.closest("[data-fb-reload]")) {
        loadFeedbackBoard(true);
        return;
      }
      const mapBtn = t.closest("[data-ss-map]");
      if (mapBtn) {
        state.mapCode = mapBtn.getAttribute("data-ss-map");
        state.point = -1;
        state.q = "";
        state.zoom = 100;
        state.scroll = null;
        requestRender();
        return;
      }
      const pointBtn = t.closest("[data-ss-point]");
      if (pointBtn) {
        const scroll = $("#ss-scroll");
        state.scroll = scroll ? { left: scroll.scrollLeft, top: scroll.scrollTop } : null;
        state.point = Number(pointBtn.getAttribute("data-ss-point"));
        state.scrollDetail = window.innerWidth < 1000;
        requestRender();
        return;
      }
      const spBtn = t.closest("[data-ss-sp]");
      if (spBtn) {
        openSpecies(Number(spBtn.getAttribute("data-ss-sp")));
        return;
      }
      const zoomBtn = t.closest("[data-ss-zoom]");
      if (zoomBtn) {
        setZoom(state.zoom + Number(zoomBtn.getAttribute("data-ss-zoom")));
        return;
      }
      if (t.closest("[data-ss-reset]")) {
        setZoom(100);
        return;
      }
      if (t.closest("[data-modal-close]")) {
        closeModal();
        return;
      }
      if (t.closest("[data-edit-toggle]")) {
        if (needsLogin()) {
          loginOpen = !loginOpen;
          syncDock();
        } else {
          setEditMode(!editMode);
        }
        return;
      }
      if (t.closest("[data-edit-done]")) {
        setEditMode(false);
        return;
      }
      if (t.closest("[data-edit-sync]")) {
        syncAllLocal();
        return;
      }
      if (t.closest("[data-logout]")) {
        if (supabaseClient) supabaseClient.auth.signOut();
        return;
      }
      if (t.closest("[data-edit-export]")) {
        exportContent();
        return;
      }
      if (t.closest("[data-edit-import]")) {
        const input = $("#tb-import-file");
        if (input) input.click();
        return;
      }
      if (t.closest("[data-edit-reset]")) {
        resetContent();
      }
    });

    document.addEventListener("submit", async (event) => {
      const recipeForm = event.target.closest("[data-rp-editor]");
      if (recipeForm) {
        event.preventDefault();
        saveRecipe(recipeForm);
        return;
      }
      const feedbackForm = event.target.closest("[data-fb-form]");
      if (feedbackForm) {
        event.preventDefault();
        submitFeedback(feedbackForm);
        return;
      }
      const replyForm = event.target.closest("[data-fb-reply-form]");
      if (replyForm) {
        event.preventDefault();
        replyFeedback(replyForm);
        return;
      }
      const form = event.target.closest("[data-login-form]");
      if (!form) return;
      event.preventDefault();
      if (!supabaseClient) {
        notify("Supabase 还没有配置好", true);
        return;
      }
      const emailInput = form.querySelector('input[name="email"]');
      const passwordInput = form.querySelector('input[name="password"]');
      const submit = form.querySelector("[data-login-submit]");
      const email = emailInput ? emailInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value : "";
      if (!email || !password) {
        notify("请填写管理员邮箱和密码", true);
        return;
      }
      if (submit) submit.disabled = true;
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (submit) submit.disabled = false;
      if (error) {
        notify("登录失败：" + error.message, true);
        return;
      }
      loginOpen = false;
      notify("登录成功，可以开始编辑了");
      syncDock();
      loadRemoteContent();
    });

    document.addEventListener("input", (event) => {
      const t = event.target;
      if (t.id === "ss-search") {
        state.q = t.value;
        filterMap(document);
        return;
      }
      if (t.id === "rp-search") {
        state.recipeQ = t.value;
        filterRecipes(document);
        return;
      }
      const el = t.closest("[data-edit-key][contenteditable='true']");
      if (!el) return;
      const key = el.getAttribute("data-edit-key");
      let value = String(el.innerText || "").replace(/\r/g, "");
      if (!el.hasAttribute("data-edit-multiline")) {
        value = value.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
      }
      localOverrides[key] = value;
      persistLocal();
      queueRemoteSave(key);
      el.classList.toggle("is-empty", !value.trim());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (modalOpen) closeModal();
        else if (editMode) setEditMode(false);
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        const fakeButton = event.target.closest("[role='button'][data-nb-entry], [role='button'][data-ss-sp]");
        if (fakeButton && !event.target.closest("[contenteditable='true']")) {
          event.preventDefault();
          fakeButton.click();
          return;
        }
      }
      const el = event.target.closest("[data-edit-key][contenteditable='true']");
      if (!el) return;
      if (event.key === "Enter" && !el.hasAttribute("data-edit-multiline")) {
        event.preventDefault();
        el.blur();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target && event.target.name === "anonymous" && event.target.closest("[data-fb-form]")) {
        const form = event.target.closest("[data-fb-form]");
        const nameInput = form.querySelector('input[name="name"]');
        if (nameInput) {
          nameInput.disabled = event.target.checked;
          if (!event.target.checked) nameInput.focus();
        }
        return;
      }
      const filter = event.target.closest("[data-rp-filter]");
      if (filter) {
        const kind = filter.getAttribute("data-rp-filter");
        if (kind === "kitchen") state.recipeKitchen = filter.value;
        if (kind === "grade") state.recipeGrade = filter.value;
        if (kind === "effect") state.recipeEffect = filter.value;
        if (kind === "made") state.recipeMadeFilter = filter.value;
        filterRecipes(document);
        return;
      }
      if (event.target && event.target.id === "rp-complete") {
        state.recipeComplete = event.target.checked;
        filterRecipes(document);
        return;
      }
      if (event.target && event.target.id === "tb-import-file") {
        const file = event.target.files && event.target.files[0];
        event.target.value = "";
        if (file) importContent(file);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 生命周期                                                             */
  /* ------------------------------------------------------------------ */

  function afterRender(route) {
    if (modalOpen) closeModal();
    const isTool = Boolean(route) && (route.name === "neighbors" || route.name === "map" || route.name === "tools" || route.name === "recipes" || route.name === "feedback");
    const existing = $("#edit-dock");
    if (!isTool) {
      if (existing) existing.hidden = true;
      document.body.classList.remove("is-editing");
      return;
    }

    const dock = ensureDock();
    dock.hidden = false;
    syncDock();
    applyEditMode(document);

    if (route.name === "recipes") {
      filterRecipes(document);
      if (route.id && state.recipeId && isNarrowRecipe()) {
        const recipe = recipeById(state.recipeId);
        if (recipe) showModal(recipeDetailHTML(recipe));
      }
    }

    if (route.name === "feedback") {
      loadFeedbackBoard(true);
    }

    if (route.name === "map") {
      filterMap(document);
      if (state.scroll) {
        const scroll = $("#ss-scroll");
        if (scroll) {
          scroll.scrollLeft = state.scroll.left;
          scroll.scrollTop = state.scroll.top;
        }
        state.scroll = null;
      }
      if (state.scrollDetail) {
        const detail = $("#ss-detail");
        if (detail) detail.scrollIntoView({ behavior: "smooth", block: "start" });
        state.scrollDetail = false;
      }
    }
  }

  function emptyBox(title, text) {
    return '<div class="empty"><h3>' + esc(title) + "</h3><p>" + esc(text) + "</p></div>";
  }

  // 可选：data/content-overrides.json 作为全站默认文字
  fetch("./data/content-overrides.json", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((obj) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      fileOverrides = obj;
      requestRender();
    })
    .catch(() => {});

  initSupabase();
  bindEvents();
  window.Toolbox = {
    viewTools,
    viewNeighbors,
    viewMap,
    viewRecipes,
    viewFeedback,
    afterRender,
    content,
    isEditing: () => editMode
  };
})();
