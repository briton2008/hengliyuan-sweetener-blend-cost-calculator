import { toolsPath } from "./sweetener-tools-locale.mjs";

export const HANDOFF_STORAGE_KEY = "hly_tool_handoff_v2";
const HANDOFF_TTL_MS = 30 * 60 * 1000;

export const TOOL_SUITE_GROUPS = [
  {
    id: "formulation",
    eyebrow: "01 / FORMULATION & LABELING",
    title: "Formulation & Nutrition",
    slugs: [
      "sweetener-blend-cost-calculator",
      "sugar-reduction-replacement-calculator",
      "us-nutrition-label-calculator",
    ],
  },
  {
    id: "oem",
    eyebrow: "02 / TRIALS & OEM BRIEF",
    title: "Samples & Private Label",
    slugs: [
      "sweetener-sample-comparison",
      "oem-product-configurator",
    ],
  },
  {
    id: "logistics",
    eyebrow: "03 / PACKING & EXPORT",
    title: "Carton & Container 3D",
    slugs: [
      "carton-packing-planner",
      "container-loading-calculator",
    ],
  },
];

export const TOOL_SUITE_ITEMS = [
  {
    slug: "sweetener-blend-cost-calculator",
    shortLabel: "Blend Cost",
    step: "FORMULATION & COST",
    title: "Sweetener blend cost and sweetness calculator",
    description: "Build a formula by weight, solve target sweetness, compare A/B blends, and view tiered EXW cost per kg & per sucrose-equivalent kg.",
    cta: "Open calculator",
    badges: ["A/B Compare", "Target Solver", "Company PDF", "JSON / CSV"],
    icon: "calculator",
  },
  {
    slug: "sugar-reduction-replacement-calculator",
    shortLabel: "Sugar Replacement",
    step: "SUGAR REPLACEMENT & MASS BALANCE",
    title: "Sugar reduction replacement calculator",
    description: "Balance high-intensity sweetener + bulking carrier co-replacement, mass & dry-solids gaps, and food-matrix trial risks.",
    cta: "Calculate replacement weights",
    badges: ["Co-Replacement", "Risk Checklist", "Company PDF", "JSON / CSV"],
    icon: "scale",
  },
  {
    slug: "us-nutrition-label-calculator",
    shortLabel: "US Nutrition Label",
    step: "US NUTRITION FACTS",
    title: "US Nutrition Label Calculator",
    description: "Convert per-100g nutrition or blend estimates into 21 CFR 101.9 rounded vertical, simplified & tabular labels with FDA claim pre-checks.",
    cta: "Calculate nutrition and preview label",
    badges: ["FDA 21 CFR", "Claim Pre-Check", "Vector SVG", "A/B PDF"],
    icon: "nutrition",
  },
  {
    slug: "sweetener-sample-comparison",
    shortLabel: "Sample Comparison",
    step: "SAMPLES & FEEDBACK",
    title: "Sweetener sample comparison",
    description: "Run blinded bench trials with time-intensity profiles, sensory radar charts, multi-evaluator JSON panel merge, and separate code keys.",
    cta: "Compare your samples",
    badges: ["Sensory Radar", "Panel Merge", "Code Key PDF", "JSON / CSV"],
    icon: "flask",
  },
  {
    slug: "oem-product-configurator",
    shortLabel: "OEM Configurator",
    step: "OEM & PACKAGING",
    title: "OEM powder product configurator",
    description: "Plan sticks, jars, and pouches with loss-adjusted gross powder needs, 300 kg MOQ readiness checks, and quotation-ready PDF briefs.",
    cta: "Configure your project",
    badges: ["MOQ Check", "Loss & Budget", "Company PDF", "Carton Handoff"],
    icon: "package",
  },
  {
    slug: "carton-packing-planner",
    shortLabel: "3D Carton Packing",
    step: "CARTONS & ARRANGEMENTS",
    title: "Carton packing planner",
    description: "Pack single or mixed SKUs with interactive 3D drag views, reverse carton size recommendations, and corrugated wall deductions.",
    cta: "Plan your carton",
    badges: ["Interactive 3D", "Size Finder", "Company PDF", "Container Handoff"],
    icon: "box",
  },
  {
    slug: "container-loading-calculator",
    shortLabel: "3D Container Loading",
    step: "20GP / 40GP / 40HC",
    title: "Container loading calculator",
    description: "Simulate loose, EUR/US palletized, or mixed-SKU 20GP/40GP/40HC loads with interactive 3D cutaway views and balance checks.",
    cta: "Compare container loads",
    badges: ["Interactive 3D", "Pallet & Mixed", "Weight / CoG", "Company PDF"],
    icon: "truck",
  },
];

const UI_STRINGS = {
  CN: {
    "01 / FORMULATION & LABELING": "01／配方研发与营养标签",
    "02 / TRIALS & OEM BRIEF": "02／样品盲测与 OEM 方案",
    "03 / PACKING & EXPORT": "03／3D 装箱与集装箱出运",
    "Formulation & Nutrition": "配方设计、减糖配平与法规标签",
    "Samples & Private Label": "盲测品评、面板汇总与代工配置",
    "Carton & Container 3D": "3D 装箱规划与海运装柜模拟",
    "Blend Cost": "复配成本与甜度",
    "Sugar Replacement": "减糖替代配平",
    "US Nutrition Label": "美国 FDA 营养标签",
    "Sample Comparison": "盲测品评表",
    "OEM Configurator": "OEM 包装配置",
    "3D Carton Packing": "3D 装箱规划",
    "3D Container Loading": "3D 装柜计算",
    "Workflow:": "工具接力：",
    "Example presets (editable):": "行业参考示例（点击一键填入，可修改）：",
    "Save JSON": "保存工程 (.json)",
    "Load JSON": "导入工程 (.json)",
    "Export CSV": "导出表格 (.csv)",
    "Local file only · never uploaded": "纯本地文件 · 不上传服务器",
    "A/B Compare": "A/B 对比",
    "Target Solver": "目标甜度反推",
    "Company PDF": "导出公司 PDF",
    "JSON / CSV": "工程与 CSV",
    "Co-Replacement": "载体协同补差",
    "Risk Checklist": "工艺风险清单",
    "FDA 21 CFR": "FDA 修约规则",
    "Claim Pre-Check": "声称阈值预检",
    "Vector SVG": "导出矢量 SVG",
    "A/B PDF": "A+B 对比 PDF",
    "Sensory Radar": "感官雷达图",
    "Panel Merge": "多人盲测汇总",
    "Code Key PDF": "独立盲测密码本",
    "MOQ Check": "300 kg 起订核对",
    "Loss & Budget": "损耗与预算",
    "Carton Handoff": "一键带入装箱",
    "Interactive 3D": "3D 拖拽旋转",
    "Size Finder": "反推最优纸箱",
    "Container Handoff": "一键带入装柜",
    "Pallet & Mixed": "托盘 / 混装",
    "Weight / CoG": "重抛与偏载校验",
    "View result": "查看测算结果",
    "Export PDF": "导出 PDF",
    "Request Sample / Quote": "带参数询价/索样",
    "Imported calculation from": "已从上一工具带入本地参数：",
    "Dismiss": "忽略",
  },
  TC: {
    "01 / FORMULATION & LABELING": "01／配方研發與營養標籤",
    "02 / TRIALS & OEM BRIEF": "02／樣品盲測與 OEM 方案",
    "03 / PACKING & EXPORT": "03／3D 裝箱與貨櫃裝運",
    "Formulation & Nutrition": "配方設計、減糖配平與法規標籤",
    "Samples & Private Label": "盲測品評、面板彙整與代工配置",
    "Carton & Container 3D": "3D 裝箱規劃與海運裝櫃模擬",
    "Blend Cost": "複配成本與甜度",
    "Sugar Replacement": "減糖替代配平",
    "US Nutrition Label": "美國 FDA 營養標籤",
    "Sample Comparison": "盲測品評表",
    "OEM Configurator": "OEM 包裝配置",
    "3D Carton Packing": "3D 裝箱規劃",
    "3D Container Loading": "3D 裝櫃計算",
    "Workflow:": "工具接力：",
    "Example presets (editable):": "產業參考範例（點擊一鍵填入，可修改）：",
    "Save JSON": "儲存工程 (.json)",
    "Load JSON": "匯入工程 (.json)",
    "Export CSV": "匯出表格 (.csv)",
    "Local file only · never uploaded": "純本機檔案 · 不上傳伺服器",
    "View result": "查看試算結果",
    "Export PDF": "匯出 PDF",
    "Request Sample / Quote": "帶參數詢價／索樣",
    "Imported calculation from": "已從上一工具帶入本機參數：",
    "Dismiss": "略過",
  },
  JA: {
    "01 / FORMULATION & LABELING": "01 / 配合設計・栄養表示",
    "02 / TRIALS & OEM BRIEF": "02 / 試作評価・OEM企画",
    "03 / PACKING & EXPORT": "03 / 3D梱包・コンテナ積載",
    "Formulation & Nutrition": "配合原価・砂糖置換・米国栄養表示",
    "Samples & Private Label": "盲検サンプル評価・OEM仕様書",
    "Carton & Container 3D": "3D段ボール梱包・コンテナ積載",
    "Blend Cost": "ブレンド原価",
    "Sugar Replacement": "砂糖置換試算",
    "US Nutrition Label": "米国栄養表示",
    "Sample Comparison": "サンプル比較",
    "OEM Configurator": "OEM仕様設定",
    "3D Carton Packing": "3D梱包計算",
    "3D Container Loading": "3Dコンテナ積載",
    "Workflow:": "ツール連携:",
    "Example presets (editable):": "参考プリセット（入力後に編集可）:",
    "Save JSON": "JSON保存",
    "Load JSON": "JSON読込",
    "Export CSV": "CSV出力",
    "Local file only · never uploaded": "ブラウザ内処理・送信なし",
    "View result": "結果を見る",
    "Export PDF": "PDF出力",
    "Request Sample / Quote": "試算内容で相談・サンプル請求",
    "Imported calculation from": "前工程のツールから引き継ぎました:",
    "Dismiss": "閉じる",
  },
};

export function suiteUi(text, languageCode = "EN") {
  return UI_STRINGS[languageCode]?.[text] || text;
}

export function suiteToolHref(slug, languageCode = "EN") {
  return toolsPath(languageCode, slug);
}

export function downloadBlob(filename, blob) {
  if (typeof document === "undefined" || typeof URL === "undefined") return false;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export function downloadJson(filename, payload) {
  const safe = {
    schema: "hengliyuan-tool-project-v2",
    exportedAt: new Date().toISOString(),
    ...payload,
  };
  return downloadBlob(
    filename.endsWith(".json") ? filename : `${filename}.json`,
    new Blob([JSON.stringify(safe, null, 2)], { type: "application/json;charset=utf-8" })
  );
}

export function csvCell(value) {
  const s = value === null || value === undefined ? "" : String(value);
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export function downloadCsv(filename, headers, rows) {
  const lines = [
    headers.map(csvCell).join(","),
    ...rows.map(row => row.map(csvCell).join(",")),
  ].join("\r\n");
  return downloadBlob(
    filename.endsWith(".csv") ? filename : `${filename}.csv`,
    new Blob(["\uFEFF" + lines], { type: "text/csv;charset=utf-8" })
  );
}

export function downloadSvg(filename, svgMarkup) {
  const content = svgMarkup.startsWith("<?xml")
    ? svgMarkup
    : `<?xml version="1.0" encoding="UTF-8"?>\n${svgMarkup}`;
  return downloadBlob(
    filename.endsWith(".svg") ? filename : `${filename}.svg`,
    new Blob([content], { type: "image/svg+xml;charset=utf-8" })
  );
}

export async function readJsonFile(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object") return { ok: false, error: "Invalid JSON structure." };
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, error: "Could not parse this JSON file." };
  }
}

export function setToolHandoff(targetSlug, sourceSlug, payload) {
  try {
    if (typeof sessionStorage === "undefined") return false;
    sessionStorage.setItem(
      HANDOFF_STORAGE_KEY,
      JSON.stringify({ targetSlug, sourceSlug, createdAt: Date.now(), payload })
    );
    return true;
  } catch {
    return false;
  }
}

export function consumeToolHandoff(targetSlug) {
  try {
    if (typeof sessionStorage === "undefined") return null;
    const raw = sessionStorage.getItem(HANDOFF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.targetSlug !== targetSlug) return null;
    if (Date.now() - Number(parsed.createdAt || 0) > HANDOFF_TTL_MS) {
      sessionStorage.removeItem(HANDOFF_STORAGE_KEY);
      return null;
    }
    sessionStorage.removeItem(HANDOFF_STORAGE_KEY);
    return parsed;
  } catch {
    return null;
  }
}
