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

  const CONTENT_KEY = "flower-atlas-content-v1";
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
    scrollDetail: false
  };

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
        href: "#/neighbors",
        art: firstNb ? firstNb.portrait : "",
        eyebrow: "NEIGHBORS",
        title: "友邻备忘",
        desc: "10 位友邻的来源地、生日、职业、喜爱与介绍，一页就能翻完。",
        go: "打开友邻备忘"
      },
      {
        href: "#/map",
        art: firstMap ? firstMap.thumb : "",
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
        '<p class="tools-lead">' + editable("tools.lead", "花卉培养、友邻备忘、星海地图，常用工具放在一起。") + "</p>" +
        "</section>" +
        '<div class="tool-grid">' +
        '<div class="tool-card tool-card--group">' +
        '<a class="tool-card__main" href="#/">' +
        '<span class="tool-card__art"><img src="./assets/flowers/lily-001.webp" alt="" loading="lazy"></span>' +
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
          '<span class="tool-card__art">' + (card.art ? '<img src="' + esc(card.art) + '" alt="" loading="lazy">' : "") + "</span>" +
          '<span class="tool-card__eyebrow">' + card.eyebrow + "</span>" +
          '<span class="tool-card__body"><strong>' + card.title + "</strong>" +
          "<span>" + editable("tools." + card.title + ".desc", card.desc) + "</span></span>" +
          '<span class="tool-card__go">' + card.go + " →</span>" +
          "</a>"
        ).join("") +
        "</div>" +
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

  function showModal(html) {
    const modal = ensureModal();
    $("#tb-modal-body", modal).innerHTML = html;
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
      if (!route || !["neighbors", "map", "tools"].includes(route.name)) return;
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
    if (!editMode) requestRender();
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
    const isTool = Boolean(route) && (route.name === "neighbors" || route.name === "map" || route.name === "tools");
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
    afterRender,
    content,
    isEditing: () => editMode
  };
})();
