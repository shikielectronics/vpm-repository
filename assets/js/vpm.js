// VPM page: extra labels (merged into the shared i18n table) and the package list read from vpm.json.
// Load after extra.js and before script.js.
(() => {
  const keys = ['pkg_title', 'pkg_desc', 'col_package', 'col_version', 'col_unity', 'col_download', 'pkg_loading', 'pkg_error', 'tag_first', 'tag_latest', 'product_title', 'install_title', 'repo_badge'];
  const rows = {
    ja: ['公開中のパッケージ', 'vpm.json に掲載されている版', 'パッケージ', 'バージョン', 'Unity', 'ダウンロード', '読み込み中…', 'パッケージ一覧を読み込めませんでした。vpm.json を直接開いて確認してください。', '最初の版', '最新', '製品', 'インストール', 'VPM リポジトリ'],
    en: ['Published packages', 'Versions listed in vpm.json', 'Package', 'Version', 'Unity', 'Download', 'Loading…', 'Could not load the package list. Open vpm.json directly to check it.', 'First', 'Latest', 'Product', 'Install', 'VPM repository'],
    ko: ['공개 중인 패키지', 'vpm.json에 등록된 버전', '패키지', '버전', 'Unity', '다운로드', '불러오는 중…', '패키지 목록을 불러오지 못했습니다. vpm.json을 직접 열어 확인하세요.', '첫 버전', '최신', '제품', '설치', 'VPM 저장소'],
    'zh-CN': ['已发布的软件包', 'vpm.json 中列出的版本', '软件包', '版本', 'Unity', '下载', '正在加载…', '无法加载软件包列表。请直接打开 vpm.json 查看。', '首个版本', '最新', '产品', '安装', 'VPM 软件源'],
    'zh-TW': ['已發布的套件', 'vpm.json 中列出的版本', '套件', '版本', 'Unity', '下載', '載入中…', '無法載入套件清單。請直接開啟 vpm.json 確認。', '最初版本', '最新', '產品', '安裝', 'VPM 套件庫']
  };
  const extra = window.SHIKI_EXTRA = window.SHIKI_EXTRA || {};
  for (const [locale, values] of Object.entries(rows)) {
    extra[locale] = Object.assign(extra[locale] || {}, Object.fromEntries(keys.map((key, i) => [key, values[i]])));
  }

  // Text nodes created after the shared script has applied the language still follow later switches.
  function label(key) {
    const span = document.createElement('span');
    span.dataset.i18n = key;
    span.dataset.japanese = rows.ja[keys.indexOf(key)];
    const locale = document.documentElement.lang;
    span.textContent = extra[locale]?.[key] || span.dataset.japanese;
    return span;
  }
  function cell(tag, className, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children);
    return node;
  }
  function compare(a, b) {
    const parse = v => { const [core, pre] = v.split('-'); return {core: core.split('.').map(Number), pre: pre ? pre.split('.') : null}; };
    const x = parse(a), y = parse(b);
    for (let i = 0; i < 3; i++) if ((x.core[i] || 0) !== (y.core[i] || 0)) return (x.core[i] || 0) - (y.core[i] || 0);
    if (!x.pre || !y.pre) return x.pre ? -1 : y.pre ? 1 : 0;
    for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
      const p = x.pre[i], q = y.pre[i];
      if (p === undefined) return -1;
      if (q === undefined) return 1;
      const pn = /^\d+$/.test(p), qn = /^\d+$/.test(q);
      if (pn && qn && +p !== +q) return +p - +q;
      if (pn !== qn) return pn ? -1 : 1;
      if (p !== q) return p < q ? -1 : 1;
    }
    return 0;
  }
  const download = '<svg class="icon sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>';

  async function render() {
    const body = document.getElementById('pkg-rows');
    const status = document.getElementById('pkg-status');
    if (!body) return;
    try {
      const response = await fetch('./vpm.json', {cache: 'no-cache'});
      if (!response.ok) throw new Error(response.status);
      const listing = await response.json();
      const frag = document.createDocumentFragment();
      for (const [id, pkg] of Object.entries(listing.packages || {})) {
        const versions = Object.keys(pkg.versions || {}).sort(compare).reverse();
        versions.forEach((version, index) => {
          const meta = pkg.versions[version];
          const name = cell('td', 'pkg-name');
          if (index === 0) {
            const title = document.createElement('b');
            title.textContent = meta.displayName || id;
            const sub = document.createElement('small');
            sub.textContent = id;
            name.append(title, sub);
            name.rowSpan = versions.length;
          }
          const ver = cell('td', 'ver', version);
          if (index === 0) { const b = cell('span', 'badge success'); b.append(label('tag_latest')); ver.append(b); }
          if (index === versions.length - 1 && versions.length > 1) { const b = cell('span', 'badge'); b.append(label('tag_first')); ver.append(b); }
          const link = document.createElement('a');
          link.className = 'btn sm';
          link.href = meta.url;
          link.innerHTML = download + '<span>zip</span>';
          const row = cell('tr', '');
          if (index === 0) row.append(name);
          row.append(ver, cell('td', 'num', meta.unity || '—'), cell('td', 'dl', link));
          frag.append(row);
        });
      }
      body.replaceChildren(frag);
      status.hidden = true;
    } catch {
      status.replaceChildren(label('pkg_error'));
    }
  }
  render();
})();
