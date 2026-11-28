// 全套双系统（卡网前台 + 充值站前台 + 充值站后台 + 卡网后台 + 装机与纯换皮台）实时成套皮肤与共享数据总线
(() => {
  const DB_KEY = 'SUITE_V3_DB';

  // 4 套高定衍生商业皮肤（均基于原版卡网与原版充值站 UI 骨架 + Demo 金属纹章卡片效果打造，与自用站彻底去重且互不撞脸）
  const PALETTES = {
    emerald: {
      id: 'emerald',
      short: '翡翠鎏金',
      name: '翡翠鎏金 · Emerald Foil',
      navVariant: 'top-capsule',
      navLabel: '悬浮胶囊顶栏 + 祖母绿鎏金纹章卡',
      badge: '#116A50',
      foilGrad: 'linear-gradient(135deg, #103B2F 0%, #17634C 52%, #0B2920 100%)',
      light: {
        bg: '#F6F5F0', surface: 'rgba(255, 255, 255, 0.84)', solid: '#FFFFFF', subtle: '#ECEAE2', line: '#DFDDD3',
        primary: '#116A50', hover: '#0C543F', soft: 'rgba(17, 106, 80, 0.11)',
        glow1: 'rgba(17, 106, 80, 0.14)', glow2: 'rgba(212, 180, 120, 0.18)', shadow: 'rgba(17, 106, 80, 0.20)'
      },
      dark: {
        bg: '#0E1210', surface: 'rgba(24, 30, 27, 0.84)', solid: '#171D1A', subtle: '#202824', line: '#2C3631',
        primary: '#34C79B', hover: '#4AD6AC', soft: 'rgba(52, 199, 155, 0.15)',
        glow1: 'rgba(52, 199, 155, 0.12)', glow2: 'rgba(212, 180, 120, 0.08)', shadow: 'rgba(52, 199, 155, 0.22)'
      }
    },
    cobalt: {
      id: 'cobalt',
      short: '冰川曜石',
      name: '冰川曜石 · Cobalt Titanium',
      navVariant: 'right-dock',
      navLabel: '右侧灵动工具坞 + 皇家蓝钛金纹章卡',
      badge: '#1D4ED8',
      foilGrad: 'linear-gradient(135deg, #0F2557 0%, #1D4ED8 54%, #0B193B 100%)',
      light: {
        bg: '#F3F6FB', surface: 'rgba(255, 255, 255, 0.86)', solid: '#FFFFFF', subtle: '#E8EEF7', line: '#D8E1EE',
        primary: '#1D4ED8', hover: '#1E40AF', soft: 'rgba(29, 78, 216, 0.10)',
        glow1: 'rgba(29, 78, 216, 0.14)', glow2: 'rgba(56, 189, 248, 0.15)', shadow: 'rgba(29, 78, 216, 0.20)'
      },
      dark: {
        bg: '#0B0F17', surface: 'rgba(19, 26, 38, 0.84)', solid: '#131A26', subtle: '#1C2536', line: '#29354B',
        primary: '#60A5FA', hover: '#93C5FD', soft: 'rgba(96, 165, 250, 0.15)',
        glow1: 'rgba(96, 165, 250, 0.13)', glow2: 'rgba(56, 189, 248, 0.08)', shadow: 'rgba(96, 165, 250, 0.22)'
      }
    },
    celadon: {
      id: 'celadon',
      short: '青瓷云母',
      name: '青瓷云母 · Celadon Mica',
      navVariant: 'split-bar',
      navLabel: '双层云母玻璃栏 + 秘色青瓷银纹卡',
      badge: '#0F766E',
      foilGrad: 'linear-gradient(135deg, #113C3B 0%, #0F766E 54%, #0A2827 100%)',
      light: {
        bg: '#F1F6F5', surface: 'rgba(255, 255, 255, 0.85)', solid: '#FFFFFF', subtle: '#E5EFED', line: '#D2E2DF',
        primary: '#0F766E', hover: '#115E59', soft: 'rgba(15, 118, 110, 0.11)',
        glow1: 'rgba(15, 118, 110, 0.14)', glow2: 'rgba(148, 197, 188, 0.22)', shadow: 'rgba(15, 118, 110, 0.20)'
      },
      dark: {
        bg: '#0B1212', surface: 'rgba(19, 30, 29, 0.84)', solid: '#131E1D', subtle: '#1B2B29', line: '#283E3B',
        primary: '#2DD4BF', hover: '#5EEAD4', soft: 'rgba(45, 212, 191, 0.15)',
        glow1: 'rgba(45, 212, 191, 0.12)', glow2: 'rgba(45, 212, 191, 0.06)', shadow: 'rgba(45, 212, 191, 0.22)'
      }
    },
    bronze: {
      id: 'bronze',
      short: '黑金香槟',
      name: '黑金香槟 · Obsidian Gold',
      navVariant: 'pill-header',
      navLabel: '轻奢圆角浮岛栏 + 黑曜石香槟金卡',
      badge: '#854D0E',
      foilGrad: 'linear-gradient(135deg, #24211D 0%, #4A3B28 52%, #151310 100%)',
      light: {
        bg: '#F7F5F0', surface: 'rgba(255, 255, 255, 0.85)', solid: '#FFFFFF', subtle: '#EFEBE2', line: '#E2DBD0',
        primary: '#854D0E', hover: '#713F12', soft: 'rgba(133, 77, 14, 0.11)',
        glow1: 'rgba(180, 140, 80, 0.18)', glow2: 'rgba(214, 196, 162, 0.24)', shadow: 'rgba(133, 77, 14, 0.20)'
      },
      dark: {
        bg: '#11100E', surface: 'rgba(26, 24, 21, 0.85)', solid: '#1A1815', subtle: '#24211C', line: '#36312A',
        primary: '#F59E0B', hover: '#FBBF24', soft: 'rgba(245, 158, 11, 0.15)',
        glow1: 'rgba(245, 158, 11, 0.12)', glow2: 'rgba(180, 140, 80, 0.08)', shadow: 'rgba(245, 158, 11, 0.22)'
      }
    }
  };

  const DEFAULT_DB = {
    palette: 'emerald',
    theme: 'light',
    shopName: 'NovaPass 数字商店',
    shopDomain: 'shop.atelierhub.io',
    redeemName: 'NovaPass 自助充值台',
    redeemDomain: 'vip.atelierhub.io',
    adminPath: '/adm-8x4k9m',
    shopAdminPath: '/dj-adm-5p2w',
    payCallbackPath: '/api/pay-cb-9f3k8x2m/notify',
    epayHost: 'pay.gateway-node.com',
    epayAllowIps: ['203.0.113.58', '203.0.113.59'],
    sniShield: true,
    kernelGuard: true,
    localLoopbackUpstream: true,
    guestCaptcha: true,
    maxUnpaidPerIp: 2,
    shopAdmin2fa: true,
    mode: 'mock',
    paymentCountry: 'PH',
    maintenance: { enabled: false, message: '系统例行升级维护中，请稍后再试。' },
    zovoConfigured: true,
    zovoAppId: 'ak_live_9028f1c4',
    zovoBalance: 246.80,
    upstreamConfigured: true,
    upstreamKey: 'shop_client_01',
    upstreamSecret: '9f8e7d6c5b4a392817263544aabbccdd99112233',
    upstreamMode: 'grouped',
    allowIps: ['43.153.86.210'],
    allowHosts: ['shop.atelierhub.io'],
    usdCny: 7.25,
    cdks: [
      { code: 'NC-PHP50-9K4M-7X2P-88Q1', plan: 'plus_half', status: 'unused', batch: 'B261128A', note: '商城订单自动签发', created_at: Date.now() - 1200e3, expires_at: null },
      { code: 'CDK-PLUS-8820-K9M4', plan: 'plus', status: 'unused', batch: 'B261128B', note: 'Plus 通用全价测试码', created_at: Date.now() - 3600e3, expires_at: null },
      { code: 'CDK-CLAU-3319-Q7W2', plan: 'claude_pro', status: 'unused', batch: 'B261128C', note: 'Claude 教程测试码', created_at: Date.now() - 5400e3, expires_at: null },
      { code: 'CDK-GROK-6602-P4N1', plan: 'grok_premium_monthly', status: 'unused', batch: 'B261128D', note: 'Grok 教程测试码', created_at: Date.now() - 7200e3, expires_at: null },
      { code: 'CDK-GEMI-5510-S8V3', plan: 'gemini_student', status: 'unused', batch: 'B261128E', note: 'Gemini 学生认证测试码', created_at: Date.now() - 9000e3, expires_at: null },
      { code: 'CDK-PLUS-1094-M2X8', plan: 'plus', status: 'redeemed', batch: 'B261127A', note: '已开通演示', created_at: Date.now() - 86400e3, expires_at: null, account: 'c***n@gmail.com' }
    ],
    jobs: [
      { id: 'JOB-26112801', code: 'CDK-PLUS-1094-M2X8', plan: 'plus', plan_label: 'ChatGPT Plus（1个月）', product: 'gpt', status: 'succeeded', phase: 4, email_masked: 'c***n@gmail.com', created_at: Date.now() - 7800e3, updated_at: Date.now() - 7740e3, logs: [
        { ts: Date.now() - 7800e3, stage: 'init', level: 'info', message: '锁定兑换码 CDK-PLUS-1094-M2X8，进入处理队列' },
        { ts: Date.now() - 7780e3, stage: 'preflight', level: 'info', message: '账号会话校验通过：c***n@gmail.com (free)' },
        { ts: Date.now() - 7750e3, stage: 'redeem', level: 'info', message: '直充卡台支付成功，已自动关闭下期续费' },
        { ts: Date.now() - 7740e3, stage: 'done', level: 'ok', message: '订阅升级已完成，临时登录密文已销毁' }
      ]},
      { id: 'JOB-26112802', code: 'CDK-HALF-7712-A9B1', plan: 'plus_half', plan_label: 'ChatGPT Plus 半价（1个月）', product: 'gpt', status: 'manual_review', phase: 2, email_masked: 'w***8@outlook.com', created_at: Date.now() - 3200e3, updated_at: Date.now() - 3100e3, logs: [
        { ts: Date.now() - 3200e3, stage: 'init', level: 'info', message: '锁定兑换码，发起直充预检' },
        { ts: Date.now() - 3100e3, stage: 'redeem', level: 'warn', message: '上游网络读取超时（HTTP 504），已自动转入待人工核查，绝不重复扣款' }
      ]}
    ],
    vault: [
      { id: 'v_muse', name: 'Codex 5x 算力补充包 / 独享成品号', category: 'other', desc: 'AES-256 加密存储于充值站本地仓库', on: true, price_mode: 'cost', price: 20, effective_price: 12.5, remaining: 34, sold: 16, product_id: 201, sku_id: 2011, batches: [
        { id: 'VB-1127A', at: Date.now() - 86400e3, count: 50, left: 34, cost: 12.5, note: '首批算力卡密入库' }
      ]}
    ],
    upOrders: [
      { id: 50002, order_no: 'UP-50002', downstream_order_no: 'NC20261128190844', plan_label: 'ChatGPT Plus 半价（1个月）', quantity: 1, amount: '69.00', created_at: Date.now() - 1200e3, codes: [{ code: 'NC-PHP50-9K4M-7X2P-88Q1', status: 'unused' }], cb: { status: 'ok', tries: 1 }, logs: [{ ts: Date.now() - 1200e3, msg: '卡网请求验签通过（时间差 +0.02s），现开兑换码并回调送达 200 OK' }] },
      { id: 50001, order_no: 'UP-50001', downstream_order_no: 'NC20261127221509', plan_label: 'ChatGPT Plus（1个月）', quantity: 1, amount: '126.00', created_at: Date.now() - 86400e3, codes: [{ code: 'CDK-PLUS-1094-M2X8', status: 'redeemed' }], cb: { status: 'ok', tries: 1 }, logs: [{ ts: Date.now() - 86400e3, msg: '现开兑换码并回调卡网发货成功' }] }
    ],
    cards: [
      { id: 1082, card_number: '4859 •••• •••• 7721', expire: '09/29', cvv: '***', product_code: 'VCC-US-01', network: 'VISA', available_amount: 18.40, status: 'ACTIVE', first_name: 'Alex', last_name: 'Morgan', user_name: 'Alex Morgan', created_at: Date.now() - 172800e3, card_address: { line1: '1209 Orange St', city: 'Wilmington', state: 'DE', country: 'US' } },
      { id: 1081, card_number: '5329 •••• •••• 3019', expire: '08/29', cvv: '***', product_code: 'VCC-HK-02', network: 'MASTERCARD', available_amount: 4.15, status: 'ACTIVE', first_name: 'John', last_name: 'Doe', user_name: 'John Doe', created_at: Date.now() - 345600e3, card_address: { line1: '8 Finance St', city: 'Central', country: 'HK' } }
    ]
  };

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        localStorage.setItem(DB_KEY, JSON.stringify(DEFAULT_DB));
        return structuredClone(DEFAULT_DB);
      }
      return { ...structuredClone(DEFAULT_DB), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_DB);
    }
  }

  function saveDB(patch) {
    const cur = loadDB();
    const next = typeof patch === 'function' ? (patch(cur) || cur) : { ...cur, ...patch };
    try { localStorage.setItem(DB_KEY, JSON.stringify(next)); } catch {}
    notifyAll({ type: 'SUITE_SYNC' });
    return next;
  }

  function notifyAll(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, '*');
      } else {
        document.querySelectorAll('iframe').forEach((f) => {
          try { f.contentWindow.postMessage(payload, '*'); } catch {}
        });
      }
    } catch {}
  }

  function applyPaletteToDoc(doc = document) {
    const db = loadDB();
    const pal = PALETTES[db.palette] || PALETTES.emerald;
    const isDark = db.theme === 'dark';
    const c = isDark ? pal.dark : pal.light;

    doc.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    doc.documentElement.setAttribute('data-palette', pal.id);
    doc.documentElement.setAttribute('data-nav-variant', pal.navVariant);
    try { localStorage.setItem('nc_demo_theme', isDark ? 'dark' : 'light'); } catch {}

    let st = doc.getElementById('suite-palette-override');
    if (!st) {
      st = doc.createElement('style');
      st.id = 'suite-palette-override';
      doc.head.appendChild(st);
    }
    st.textContent = `
      :root, [data-theme="light"], [data-theme="dark"] {
        --accent: ${c.primary} !important;
        --accent-hover: ${c.hover} !important;
        --accent-soft: ${c.soft} !important;
        --bg-canvas: ${c.bg} !important;
        --bg-surface: ${c.solid} !important;
        --bg-subtle: ${c.subtle} !important;

        --bg: ${c.bg} !important;
        --glass: ${c.surface} !important;
        --glass-strong: ${c.solid} !important;
        --glass-line: ${isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.78)'} !important;
        --line: ${c.line} !important;
        --line-soft: ${c.subtle} !important;
        --text: ${isDark ? '#F2F0EA' : '#181B19'} !important;
        --text-2: ${isDark ? '#B7B4AC' : '#4E5651'} !important;
        --muted: ${isDark ? '#85827A' : '#7C857F'} !important;
        --primary: ${c.primary} !important;
        --primary-2: ${c.hover} !important;
        --primary-soft: ${c.soft} !important;
        --glow-1: ${c.glow1} !important;
        --glow-2: ${c.glow2} !important;
        --foil-grad: ${pal.foilGrad} !important;
        --shadow: 0 16px 38px rgba(15, 23, 20, ${isDark ? '0.45' : '0.07'}), 0 1px 2px rgba(15, 23, 20, 0.04) !important;
      }
      body:not(:has(.dj-layout)):not(:has(.master-shell)) {
        background:
          radial-gradient(840px 520px at 8% -6%, ${c.glow1} 0%, transparent 62%),
          radial-gradient(760px 500px at 98% 8%, ${c.glow2} 0%, transparent 60%),
          ${c.bg} !important;
        background-attachment: fixed !important;
        color: ${isDark ? '#F2F0EA' : '#181B19'} !important;
      }
      .brand-mark {
        background: ${c.primary} !important;
        color: ${isDark ? '#0D1310' : '#FFFFFF'} !important;
        box-shadow: 0 6px 14px ${c.shadow} !important;
      }
    `;
  }

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'SUITE_SYNC') {
      applyPaletteToDoc(document);
      if (typeof window.__onSuiteSync === 'function') window.__onSuiteSync(loadDB());
    }
  });

  window.addEventListener('storage', (e) => {
    if (e.key === DB_KEY) {
      applyPaletteToDoc(document);
      if (typeof window.__onSuiteSync === 'function') window.__onSuiteSync(loadDB());
    }
  });

  window.SUITE = {
    PALETTES,
    loadDB,
    saveDB,
    applyPaletteToDoc,
    jumpTo(tab, extra = {}) {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'SUITE_NAV', tab, ...extra }, '*');
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyPaletteToDoc(document));
  } else {
    applyPaletteToDoc(document);
  }
})();
