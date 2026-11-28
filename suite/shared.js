// 全套双系统（卡网前台 + 充值站前台 + 充值站后台 + 卡网后台 + 装机软件）实时配色与共享数据总线
(() => {
  const DB_KEY = 'SUITE_V2_DB';

  const PALETTES = {
    emerald: {
      id: 'emerald',
      name: '植物祖母绿 · Botanical Emerald',
      badge: '#116A50',
      light: { bg: '#F8F6F1', surface: '#FFFFFF', subtle: '#F1EEE7', line: '#E2DED4', primary: '#116A50', hover: '#0B5640', soft: '#E3F3ED', shadow: 'rgba(17, 106, 80, 0.20)' },
      dark:  { bg: '#0F1210', surface: '#171B19', subtle: '#202522', line: '#2C332F', primary: '#2FBBA0', hover: '#39CFAC', soft: 'rgba(47, 187, 160, 0.15)', shadow: 'rgba(47, 187, 160, 0.22)' }
    },
    cobalt: {
      id: 'cobalt',
      name: '深海皇家蓝 · Glacier Cobalt',
      badge: '#1D4ED8',
      light: { bg: '#F4F7FB', surface: '#FFFFFF', subtle: '#EDF2F9', line: '#DCE4F0', primary: '#1D4ED8', hover: '#1E40AF', soft: '#E8F0FE', shadow: 'rgba(29, 78, 216, 0.20)' },
      dark:  { bg: '#0B0F17', surface: '#131924', subtle: '#1B2332', line: '#283348', primary: '#60A5FA', hover: '#93C5FD', soft: 'rgba(96, 165, 250, 0.15)', shadow: 'rgba(96, 165, 250, 0.22)' }
    },
    celadon: {
      id: 'celadon',
      name: '秘色青瓷绿 · Celadon Teal',
      badge: '#0F766E',
      light: { bg: '#F2F7F6', surface: '#FFFFFF', subtle: '#E7F1EF', line: '#D4E4E0', primary: '#0F766E', hover: '#115E59', soft: '#E0F5F2', shadow: 'rgba(15, 118, 110, 0.20)' },
      dark:  { bg: '#0B1312', surface: '#131E1D', subtle: '#1B2A28', line: '#283D3A', primary: '#2DD4BF', hover: '#5EEAD4', soft: 'rgba(45, 212, 191, 0.15)', shadow: 'rgba(45, 212, 191, 0.22)' }
    },
    bronze: {
      id: 'bronze',
      name: '摩卡胡桃铜 · Walnut Bronze',
      badge: '#854D0E',
      light: { bg: '#F8F6F2', surface: '#FFFFFF', subtle: '#F2EDE4', line: '#E4DDD0', primary: '#854D0E', hover: '#713F12', soft: '#FEF3C7', shadow: 'rgba(133, 77, 14, 0.20)' },
      dark:  { bg: '#12100E', surface: '#1B1815', subtle: '#25211C', line: '#38312A', primary: '#F59E0B', hover: '#FBBF24', soft: 'rgba(245, 158, 11, 0.15)', shadow: 'rgba(245, 158, 11, 0.22)' }
    }
  };

  const SKINS = {
    atelier: {
      id: 'atelier',
      short: '高定橱窗',
      name: '高定橱窗 · Atelier Studio',
      tag: '默认推荐 · 3D抽牌立体风',
      shopDesc: '柔和圆角杂志排版 + 3D 金属折射抽牌橱窗 + 悬浮收银坞',
      redeemDesc: '现代 SaaS 分栏卡片工作台 + 胶囊分段导航 + 实时权益回执'
    },
    matrix: {
      id: 'matrix',
      short: '极客矩阵',
      name: '极客矩阵 · Cyber Matrix',
      tag: '开发者最爱 · 工业终端风',
      shopDesc: '科技点阵网格底纹 + 6px 硬朗切角 + 等宽仪表数字与霓虹微光边框',
      redeemDesc: 'CLI 极客控制台质感 + 方框精密管线 + 高对比代码输入舱'
    },
    bento: {
      id: 'bento',
      short: '流光玻璃',
      name: '流光玻璃 · Frost Bento',
      tag: '果味灵动 · 极光毛玻璃风',
      shopDesc: '弥散极光渐变背景 + 28px 高透磨砂玻璃便当盒 + 全胶囊灵动按钮',
      redeemDesc: '通透悬浮毛玻璃工作舱 + 灵动岛式圆润交互，年轻化高颜值'
    },
    swiss: {
      id: 'swiss',
      short: '瑞士极简',
      name: '瑞士极简 · Editorial Grid',
      tag: '商业旗舰 · 结构线框风',
      shopDesc: '纯粹实线建筑感边框 + 硬边立体投影 + 高信息密度效率货架',
      redeemDesc: '严整商务票据线框排版 + 零冗余视觉干扰，适合企业与批发站'
    }
  };

  const DEFAULT_DB = {
    skin: 'atelier',
    palette: 'emerald',
    theme: 'light',
    shopName: 'D&J Studio',
    shopDomain: 'shop.atelierhub.io',
    redeemName: '自助充值工坊',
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
      { id: 'v_muse', name: 'Muse 10亿词元算力包 / 成品号', category: 'other', desc: 'AES-256 加密存储于充值站本地仓库', on: true, price_mode: 'cost', price: 20, effective_price: 12.5, remaining: 34, sold: 16, product_id: 201, sku_id: 2011, batches: [
        { id: 'VB-1127A', at: Date.now() - 86400e3, count: 50, left: 34, cost: 12.5, note: '首批算力卡密入库' }
      ]}
    ],
    upOrders: [
      { id: 50002, order_no: 'UP-50002', downstream_order_no: 'NC20261128190844', plan_label: 'ChatGPT Plus 半价（1个月）', quantity: 1, amount: '69.00', created_at: Date.now() - 1200e3, codes: [{ code: 'NC-PHP50-9K4M-7X2P-88Q1', status: 'unused' }], cb: { status: 'ok', tries: 1 }, logs: [{ ts: Date.now() - 1200e3, msg: '卡网请求验签通过（时间差 +0.02s），现开兑换码并回调送达 200 OK' }] },
      { id: 50001, order_no: 'UP-50001', downstream_order_no: 'NC20261127221509', plan_label: 'ChatGPT Plus（1个月）', quantity: 1, amount: '126.00', created_at: Date.now() - 86400e3, codes: [{ code: 'CDK-PLUS-1094-M2X8', status: 'redeemed' }], cb: { status: 'ok', tries: 1 }, logs: [{ ts: Date.now() - 86400e3, msg: '现开兑换码并回调卡网发货成功' }] }
    ],
    cards: [
      { id: 1082, card_number: '4859 •••• •••• 7721', expire: '09/29', cvv: '***', product_code: 'VCC-US-01', network: 'VISA', available_amount: 18.40, status: 'ACTIVE', first_name: 'Alex', last_name: 'Morgan', user_name: 'Alex Morgan', created_at: Date.now() - 172800e3, card_address: { line1: '1209 Orange St', city: 'Wilmington', state: 'DE', country: 'US' } },
      { id: 1081, card_number: '5329 •••• •••• 3019', expire: '08/29', cvv: '***', product_code: 'VCC-HK-02', network: 'MASTERCARD', available_amount: 4.15, status: 'ACTIVE', first_name: ' John', last_name: 'Doe', user_name: 'John Doe', created_at: Date.now() - 345600e3, card_address: { line1: '8 Finance St', city: 'Central', country: 'HK' } }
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
    const skin = SKINS[db.skin] || SKINS.atelier;
    const isDark = db.theme === 'dark';
    const c = isDark ? pal.dark : pal.light;

    doc.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    doc.documentElement.setAttribute('data-palette', pal.id);
    doc.documentElement.setAttribute('data-skin', skin.id);
    try { localStorage.setItem('nc_demo_theme', isDark ? 'dark' : 'light'); } catch {}

    let st = doc.getElementById('suite-palette-override');
    if (!st) {
      st = doc.createElement('style');
      st.id = 'suite-palette-override';
      doc.head.appendChild(st);
    }

    let skinCss = '';
    if (skin.id === 'matrix') {
      skinCss = `
        body:not(:has(.dj-layout)):not(:has(.admin-shell)):not(:has(.master-shell)) {
          background-image: radial-gradient(${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,20,0.09)'} 1px, transparent 1px) !important;
          background-size: 20px 20px !important;
        }
        html[data-skin="matrix"] body:not(:has(.dj-layout)):not(:has(.admin-shell)) {
          --radius-sm: 4px !important; --radius-md: 6px !important; --radius-lg: 8px !important; --radius-xl: 10px !important;
        }
        html[data-skin="matrix"] :is(.surface-card, .hero-editorial, .hero-showcase-deck, .guide-strip, .fusion-showcase, .fusion-sku-card, .dj-list-sheet, .wb-card, .receipt-panel, .faq-item, .wb-step, .fusion-floating-dock) {
          border-radius: 8px !important;
          border: 1px solid color-mix(in srgb, ${c.primary} 36%, ${c.line}) !important;
          box-shadow: 0 0 0 1px color-mix(in srgb, ${c.primary} 10%, transparent), 0 10px 26px rgba(0,0,0,${isDark ? '0.45' : '0.06'}) !important;
        }
        html[data-skin="matrix"] :is(.btn, .btn-pri, .btn-sec, .wb-seg, .wb-seg button, .cdk-box input, .input-field) {
          border-radius: 5px !important;
          font-family: "JetBrains Mono", "Noto Sans SC", monospace !important;
        }
        html[data-skin="matrix"] .fusion-3d-card { border-radius: 10px !important; }
      `;
    } else if (skin.id === 'bento') {
      skinCss = `
        body:not(:has(.dj-layout)):not(:has(.admin-shell)):not(:has(.master-shell)) {
          background-image:
            radial-gradient(680px 380px at 12% 6%, color-mix(in srgb, ${c.primary} 22%, transparent), transparent 68%),
            radial-gradient(640px 380px at 88% 14%, color-mix(in srgb, #38bdf8 18%, transparent), transparent 68%),
            radial-gradient(700px 420px at 50% 96%, color-mix(in srgb, ${c.primary} 14%, transparent), transparent 70%) !important;
          background-attachment: fixed !important;
        }
        html[data-skin="bento"] :is(.surface-card, .hero-editorial, .hero-showcase-deck, .guide-strip, .fusion-showcase, .fusion-sku-card, .dj-list-sheet, .wb-card, .receipt-panel, .faq-item) {
          border-radius: 28px !important;
          background: color-mix(in srgb, ${c.surface} 74%, transparent) !important;
          backdrop-filter: blur(26px) saturate(160%) !important;
          -webkit-backdrop-filter: blur(26px) saturate(160%) !important;
          border: 1px solid ${isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.85)'} !important;
          box-shadow: 0 18px 42px rgba(15, 23, 20, ${isDark ? '0.42' : '0.07'}) !important;
        }
        html[data-skin="bento"] :is(.btn, .btn-pri, .btn-sec, .wb-seg, .wb-seg button, .wb-step) {
          border-radius: 999px !important;
        }
      `;
    } else if (skin.id === 'swiss') {
      const strongBorder = isDark ? '#E4E4E7' : '#18181B';
      skinCss = `
        html[data-skin="swiss"] :is(.surface-card, .hero-editorial, .hero-showcase-deck, .guide-strip, .fusion-showcase, .fusion-sku-card, .dj-list-sheet, .wb-card, .receipt-panel, .faq-item, .wb-step, .fusion-floating-dock) {
          border-radius: 2px !important;
          border: 1.5px solid ${strongBorder} !important;
          box-shadow: 4px 4px 0px ${isDark ? 'rgba(255,255,255,0.16)' : 'rgba(24,24,27,0.12)'} !important;
        }
        html[data-skin="swiss"] :is(.btn, .btn-pri, .btn-sec, .pill-btn, .wb-seg, .wb-seg button, .cdk-box input, .input-field, .paste) {
          border-radius: 2px !important;
        }
        html[data-skin="swiss"] :is(.btn-primary, .btn-pri) {
          border: 1.5px solid ${strongBorder} !important;
          box-shadow: 3px 3px 0px ${strongBorder} !important;
        }
        html[data-skin="swiss"] .fusion-3d-card { border-radius: 6px !important; }
      `;
    }

    // 同时覆盖 NodeClub 商城变量 (--accent / --bg-canvas) 与 充值站原版前后台变量 (--primary / --bg) + 所选 UI 架构风格皮肤
    st.textContent = `
      :root, [data-theme="light"], [data-theme="dark"] {
        --accent: ${c.primary} !important;
        --accent-hover: ${c.hover} !important;
        --accent-soft: ${c.soft} !important;
        --bg-canvas: ${c.bg} !important;
        --bg-surface: ${c.surface} !important;
        --bg-subtle: ${c.subtle} !important;

        --bg: ${c.bg} !important;
        --glass: ${isDark ? 'rgba(23, 27, 25, 0.86)' : 'rgba(255, 255, 255, 0.86)'} !important;
        --glass-strong: ${c.surface} !important;
        --glass-line: ${c.line} !important;
        --line: ${c.line} !important;
        --line-soft: ${c.line} !important;
        --text: ${isDark ? '#F3F0EA' : '#131B17'} !important;
        --text-2: ${isDark ? '#B7B4AC' : '#4A544E'} !important;
        --muted: ${isDark ? '#85827A' : '#76817B'} !important;
        --primary: ${c.primary} !important;
        --primary-2: ${c.hover} !important;
        --primary-soft: ${c.soft} !important;
        --shadow: 0 12px 32px rgba(15, 23, 20, ${isDark ? '0.45' : '0.06'}), 0 1px 2px rgba(15, 23, 20, 0.04) !important;
      }
      body {
        background: ${c.bg} !important;
        color: ${isDark ? '#F3F0EA' : '#131B17'} !important;
      }
      .btn:not(.sec):not(.link):not(.danger):not(.btn-secondary):not(.btn-ghost):not(.btn-ink) {
        box-shadow: 0 6px 16px ${c.shadow};
      }
      .brand-mark {
        background: ${c.primary} !important;
        color: ${isDark ? '#0D1310' : '#FFFFFF'} !important;
        box-shadow: 0 6px 14px ${c.shadow} !important;
      }
      ${skinCss}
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
    SKINS,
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
