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
  // Install card for VCC and ALCOM. ALCOM menu names follow ALCOM 1.1.10's own translations.
  const installKeys = ['nav_install', 'page_install_any', 'vpm_intro_any', 'install_any', 'install_any_body', 'alcom_button', 'alcom_note', 'any_step1', 'any_step2', 'any_step3', 'install_beta_any', 'install_manual_any', 'manual_url', 'manual_vcc', 'manual_alcom'];
  const installRows = {
    ja: ['VCC / ALCOM で導入', 'VCC / ALCOM で導入', 'Unity 向けアバター制作ツールを VCC または ALCOM から導入できます。', 'SHIKI のリポジトリを VCC / ALCOM に追加', 'VCC または ALCOM がインストールされた PC で、使っているアプリのボタンを押してください。ブラウザとアプリの確認画面で追加を許可します。', 'ALCOM にリポジトリを追加', 'ALCOM のボタンは ALCOM 1.2.0 以降（現在はベータ版）で使えます。1.1 系では、ALCOM の設定で「ALCOM と vcc: URL を紐付ける」を有効にすると、VCC のボタンで ALCOM が開きます。どちらも開かない場合は、下の手順で追加してください。', 'ブラウザでアプリを開くことを許可します。', 'VCC または ALCOM でリポジトリの追加を確認します。', '対象プロジェクトの管理画面からツールを追加します。', '公開中のパッケージはすべてプレリリース版です。表示されない場合は、VCC では Settings → Packages → Show Pre-Release Packages を、ALCOM では設定の「プレリリース版のパッケージを表示する」を有効にしてください。', '手動で追加する', '次の URL をコピーします。', 'Settings → Packages → Add Repository に URL を貼り付けて、Add を押します。', 'サイドバーの「パッケージ&テンプレート」→「VPMリポジトリ」タブ →「VPMリポジトリを追加」で URL を貼り付けて、「追加」を押します。'],
    en: ['Install with VCC / ALCOM', 'Install with VCC / ALCOM', 'Add these Unity avatar tools through VCC or ALCOM.', 'Add the SHIKI repository to VCC / ALCOM', 'On a PC with VCC or ALCOM installed, use the button for the app you use. Approve the prompts in the browser and in the app.', 'Add repository to ALCOM', 'The ALCOM button needs ALCOM 1.2.0 or later (currently in beta). On ALCOM 1.1, turn on "Use ALCOM for vcc: URL Scheme" in ALCOM\'s settings, and the VCC button opens ALCOM. If neither button works, follow the manual steps below.', 'Allow the browser to open the app.', 'Confirm the repository in VCC or ALCOM.', 'Open your project in the app and add the tools.', 'Every package here is a pre-release. If you cannot see them, turn on Settings → Packages → Show Pre-Release Packages in VCC, or "Show Prerelease Packages" in ALCOM\'s settings.', 'Add it manually', 'Copy this URL.', 'Go to Settings → Packages → Add Repository, paste the URL and press Add.', 'In the sidebar, open Resources → the Repositories tab → Add Repository, paste the URL and press Add.'],
    ko: ['VCC / ALCOM으로 설치', 'VCC / ALCOM으로 설치', 'Unity용 아바타 제작 도구를 VCC 또는 ALCOM에서 설치할 수 있습니다.', 'SHIKI 저장소를 VCC / ALCOM에 추가', 'VCC 또는 ALCOM이 설치된 PC에서 사용하는 앱의 버튼을 누르세요. 브라우저와 앱의 확인 화면에서 추가를 허용합니다.', 'ALCOM에 저장소 추가', 'ALCOM 버튼은 ALCOM 1.2.0 이상(현재 베타)에서 사용할 수 있습니다. 1.1 버전에서는 ALCOM 설정에서 "ALCOM을 vcc: URL에 연결"을 켜면 VCC 버튼으로 ALCOM이 열립니다. 둘 다 열리지 않으면 아래 방법으로 직접 추가하세요.', '브라우저에서 앱을 여는 것을 허용합니다.', 'VCC 또는 ALCOM에서 저장소 추가를 확인합니다.', '대상 프로젝트의 관리 화면에서 도구를 추가합니다.', '공개 중인 패키지는 모두 프리릴리즈입니다. 보이지 않으면 VCC에서는 Settings → Packages → Show Pre-Release Packages를, ALCOM에서는 설정의 "프리릴리즈 패키지 표시"를 켜세요.', '직접 추가하기', '다음 URL을 복사합니다.', 'Settings → Packages → Add Repository에 URL을 붙여넣고 Add를 누릅니다.', '사이드바의 "패키지 & 템플릿" → "VPM 저장소" 탭 → "VPM 저장소 추가"에서 URL을 붙여넣고 "추가"를 누릅니다.'],
    'zh-CN': ['通过 VCC / ALCOM 安装', '通过 VCC / ALCOM 安装', '可以通过 VCC 或 ALCOM 安装这些面向 Unity 的虚拟形象制作工具。', '将 SHIKI 软件源添加到 VCC / ALCOM', '在安装了 VCC 或 ALCOM 的电脑上，点击你所用应用对应的按钮。在浏览器和应用的确认窗口中允许添加。', '将软件源添加到 ALCOM', 'ALCOM 按钮需要 ALCOM 1.2.0 或更高版本（目前为测试版）。使用 ALCOM 1.1 时，在 ALCOM 设置中开启“使 ALCOM 关联 URL 快捷方式 vcc://”，点击 VCC 按钮即可打开 ALCOM。如果两个按钮都无法打开，请按下面的步骤手动添加。', '允许浏览器打开应用。', '在 VCC 或 ALCOM 中确认添加软件源。', '在项目的管理界面中添加工具。', '这里的软件包均为预发布版本。如果看不到，请在 VCC 中开启 Settings → Packages → Show Pre-Release Packages，或在 ALCOM 设置中开启“显示预发布软件包”。', '手动添加', '复制以下 URL。', '打开 Settings → Packages → Add Repository，粘贴 URL 后点击 Add。', '在侧边栏打开“资源”→“存储库”标签页 →“添加存储库”，粘贴 URL 后点击“添加”。'],
    'zh-TW': ['透過 VCC / ALCOM 安裝', '透過 VCC / ALCOM 安裝', '可以透過 VCC 或 ALCOM 安裝這些適用於 Unity 的虛擬角色製作工具。', '將 SHIKI 套件庫加入 VCC / ALCOM', '在已安裝 VCC 或 ALCOM 的電腦上，按下你所使用應用程式的按鈕。在瀏覽器與應用程式的確認畫面中允許加入。', '將套件庫加入 ALCOM', 'ALCOM 按鈕需要 ALCOM 1.2.0 以上版本（目前為測試版）。使用 ALCOM 1.1 時，在 ALCOM 設定中啟用「關聯 URL vcc: 至 ALCOM」，按下 VCC 按鈕就會開啟 ALCOM。如果兩個按鈕都無法開啟，請依照下方步驟手動加入。', '允許瀏覽器開啟應用程式。', '在 VCC 或 ALCOM 中確認加入套件庫。', '在專案的管理畫面中加入工具。', '這裡的套件皆為預先發行版。如果看不到，請在 VCC 中啟用 Settings → Packages → Show Pre-Release Packages，或在 ALCOM 設定中啟用「顯示預先發行版套件」。', '手動加入', '複製以下 URL。', '開啟 Settings → Packages → Add Repository，貼上 URL 後按 Add。', '在側邊欄開啟「資源」→「儲存庫」分頁 →「添加儲存庫」，貼上 URL 後按「添加」。']
  };
  const extra = window.SHIKI_EXTRA = window.SHIKI_EXTRA || {};
  for (const [locale, values] of Object.entries(rows)) {
    extra[locale] = Object.assign(extra[locale] || {}, Object.fromEntries(keys.map((key, i) => [key, values[i]])));
  }
  for (const [locale, values] of Object.entries(installRows)) {
    extra[locale] = Object.assign(extra[locale] || {}, Object.fromEntries(installKeys.map((key, i) => [key, values[i]])));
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
