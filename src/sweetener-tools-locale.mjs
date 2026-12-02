import { explanation, faqs, toolDescription } from "./sweetener-tools-content.mjs";
import { priceConfirmedOn } from "./sweetener-blend-cost.mjs";
import { translateJapaneseTool } from "./project-tools-JA.mjs";
import { traditionalToolsCopy } from "./sweetener-tools-traditional.mjs";

export const toolsLanguages = { EN: "en", CN: "zh", TC: "zh-hant", FR: "fr", RU: "ru", AR: "ar", HE: "he", ES: "es", PT: "pt", ID: "id", KO: "ko", JA: "ja" };
export const toolsContentLanguage = code => code === "CN" ? "zh-CN" : code === "TC" ? "zh-Hant" : code === "JA" ? "ja" : "en";
export const toolsPath = (code = "EN", calculator = false) => `${code === "EN" ? "" : "/" + toolsLanguages[code]}/tools/${typeof calculator === "string" ? calculator + "/" : calculator ? "sweetener-blend-cost-calculator/" : ""}`;
export const toolsCanonicalPath = (code, calculator = false) => toolsPath(["CN", "TC", "JA"].includes(code) ? code : "EN", calculator);
export const toolsTitle = (code, calculator = false) => translateToolsText(calculator ? "Sweetener blend cost and sweetness calculator" : "Sweetener tools", code);
export const toolsDescription = code => translateToolsText(toolDescription, code);

const confirmedDate = new Intl.DateTimeFormat("zh-CN", {year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(priceConfirmedOn));

const chinese = {
  "Sweetener blend cost and sweetness calculator": "复配代糖成本与甜度计算器", "Sweetener blend cost calculator": "复配代糖成本与甜度计算器", "Sweetener tools": "代糖计算工具", "Sweetener tools.": "代糖计算工具。",
  "Sweetener blend": "复配代糖", "cost and sweetness calculator.": "成本与甜度计算器。", "cost calculator.": "成本与甜度计算器。", "Home": "首页", "Tools": "计算工具", "Blend cost calculator": "复配代糖成本与甜度计算器", "Breadcrumb": "页面位置",
  "HENGLIYUAN / PRACTICAL TOOLS": "恒利原／实用工具", "HENGLIYUAN / FORMULATION TOOLS": "恒利原／配方工具", "FORMULATION & COST": "配方与成本",
  "See what goes into your blend.": "看清复配原料构成。", "Know what it costs after loss and blending.": "估算计入损耗和混料后的成本。", "Work through the numbers behind your next blend.": "为下一款复配代糖核算质量、成本与理论甜度。",
  "Build a formula by weight. See cost per finished kilogram and for your whole batch, including loss and blending.": "按质量比例填写配方，查看计入损耗和混料后的每公斤成品成本及整批成本。",
  "Free to use. No login.": "免费使用，无需登录。", "Free · No login": "免费使用 · 无需登录", "How the calculation works": "查看计算方法", "Open calculator": "打开计算器",
  "01 / YOUR FORMULA": "01／填写配方", "Build your blend": "填写复配原料", "Reset": "重置", "View results": "查看结果", "Complete": "已达到100%",
  "Enter percentages by weight. Remove ingredients you do not need. Inputs are cleared when this page is refreshed.": "按质量比例填写。不需要的原料可以删除，刷新页面会清空本次输入。",
  "Ingredient & grade": "原料与规格", "Share (%)": "质量占比（%）", "Price (CNY/kg)": "单价（CNY/kg）", "Customer-entered price": "客户自填单价", "Customer-entered": "客户填写", "· Customer-entered ·": "· 客户填写 ·", "Custom ingredient": "自定义原料", "Name": "名称", "Enter price": "请输入单价", "Sweetness factor": "甜度系数", "Enter factor": "请输入系数",
  "Bulk sweeteners": "大宗甜味剂", "High-intensity sweeteners": "高倍甜味剂", "Carriers and excipients": "载体与辅料", "Other carrier / excipient": "其他载体／辅料", "Bulk sweetener": "大宗甜味剂", "High-intensity sweetener": "高倍甜味剂", "Low DE": "低DE值", "Anti-caking": "抗结剂",
  "Erythritol": "赤藓糖醇", "Allulose": "阿洛酮糖", "Monk fruit extract": "罗汉果提取物", "Stevia": "甜菊糖苷", "Xylitol": "木糖醇", "Maltitol": "麦芽糖醇", "Sorbitol": "山梨糖醇", "Sucralose": "三氯蔗糖", "Maltodextrin": "麦芽糊精", "Inulin": "菊粉", "Chicory fiber": "菊苣膳食纤维", "Resistant dextrin": "抗性糊精", "Soluble fiber": "水溶性膳食纤维", "Silicon dioxide": "二氧化硅", "Mogroside V 25%": "罗汉果苷V 25%", "Mogroside V 50%": "罗汉果苷V 50%",
  "No sweetness contribution": "不贡献甜度", "No sweetness contribution · factor 0.": "不贡献甜度 · 系数为0。", "0 · No sweetness contribution": "0 · 不贡献甜度",
  "Customer-entered ingredients use your price and factor. They are not Hengliyuan reference prices.": "自定义原料使用您填写的价格和甜度系数，不属于恒利原参考价格。",
  "No sweetness contribution · factor 0. Carriers and excipients add cost and mass and dilute sweetness. Low-DE maltodextrin is treated as 0; for a sweeter grade, use a custom row and your own factor.": "不贡献甜度，系数固定为0。载体和辅料计入质量及成本，并稀释复配甜度。本工具将低DE麦芽糊精按0估算；如果使用更甜的等级，请通过自定义行填写自己的系数。",
  "Sucralose is synthetic. A blend containing sucralose is not an all-natural blend. Check approval, use levels and labelling for your market and food category. This calculator does not approve a recipe or confirm market access.": "三氯蔗糖属于合成甜味剂，含三氯蔗糖的复配不能作为全天然复配宣传。请按目标市场和食品类别核查允许用途、用量及标签要求。本计算器不批准配方，也不确认市场准入。",
  "This ingredient already appears in another row. Combine the shares or rename the custom row.": "另一行已有同名原料。请合并占比，或修改自定义原料名称。",
  "Change ingredient? This replaces the entered name, price and custom sweetness settings. Choose Cancel to keep this row.": "确认更换原料吗？这会替换已填写的名称、价格和自定义甜度设置。选择取消可保留本行。",
  "Maximum 15 ingredients": "最多15行原料", "Maximum 15 ingredients.": "最多可添加15行原料。", "Add preset ingredient": "添加预置原料", "Write your own ingredient": "填写自定义原料", "Total": "合计",
  "Batch size": "成品批量", "Target finished output, after processing loss.": "加工损耗后希望获得的成品质量。", "e.g. 100": "例如100", "Loss rate": "损耗率", "Enter rate": "请输入比例",
  "Hengliyuan reference: 1%. Adjust for your own process if needed.": "恒利原参考损耗率为1%，可按实际工艺调整。",
  "Exchange rate · 1 USD = CNY": "汇率 · 1 USD = CNY", "Loading reference rate…": "正在读取参考汇率…", "Enter your rate": "请输入汇率", "Your exchange rate is in use.": "当前使用您填写的汇率。",
  "Enter a number greater than 0 to show USD amounts. USD amounts are hidden until then; CNY results are unaffected.": "请输入大于0的汇率以显示美元金额。在此之前美元金额不显示，人民币结果不受影响。",
  "Latest available Frankfurter reference: 1 USD = CNY": "Frankfurter最新有效参考：1 USD = CNY", "· data date": "· 数据日期", "Loading the public reference rate.": "正在读取公开参考汇率。", "Public rate unavailable — enter your own rate or continue in CNY": "公开汇率暂不可用，请自行填写汇率，或继续按人民币计算。",
  "USD equivalents are indicative, not a confirmed USD quotation. No formula or price inputs are sent to the rate provider.": "美元金额仅作对照，不是确认的美元报价。配方和价格输入不会发送给汇率服务商。", "Use public reference rate": "使用公开参考汇率",
  "Processing method": "加工方式", "Choose a method": "请选择加工方式", "Fluid-bed granulation": "沸腾制粒", "High-speed mixing": "高速混料",
  "Both methods: CNY 5 per finished kg. Extract prices already include extraction; no extra extraction charge is added.": "两种方式均按每公斤成品CNY 5计费。提取物价格已包含提取加工，不重复收取提取费用。",
  "Your edited prices are in use.": "当前使用您修改或填写的价格。", "Ingredient prices in CNY/kg, subject to confirmation.": "原料单价单位为CNY/kg，实际报价需确认。",
  "Your formula totals 100%. Costs update as you edit.": "质量占比合计100%，成本会随输入更新。", "Enter your percentages, batch size, loss rate and processing method.": "请填写占比、成品批量、损耗率，并选择加工方式。",
  "Back to inputs ↑": "返回输入区域 ↑", "02 / COST ESTIMATE": "02／成本估算", "Your blend, costed.": "复配成本估算。", "Cost per kg, including bulk cartons": "每公斤成本（含大货纸箱）", "Total including bulk cartons": "整批成本（含大货纸箱）", "Total including bulk cartons in CNY": "含大货纸箱的整批人民币成本", "per batch": "每批",
  "Indicative EXW reference only — not a confirmed quotation. Bulk cartons included; retail filling, retail packaging, freight, insurance, duties, and taxes excluded. Confirm scope and current prices before ordering.": "仅为EXW出厂参考估算，不是确认报价。已含大货纸箱，不含零售灌装、零售包材、运费、保险、关税和税费。下单前请确认费用范围及现行价格。",
  "Bulk 25 kg cartons only. Retail filling and retail packaging are charged separately.": "仅包含25 kg大货纸箱，零售灌装和零售包材另计。",
  "Discuss this estimate / Request a sample": "咨询本次估算／申请样品", "Sweetener blend cost estimate": "复配代糖成本估算", "Copy summary": "复制摘要", "Print estimate": "打印估算", "Estimate summary": "估算摘要",
  "Estimate copied. You can paste it into your own records or a message.": "估算摘要已复制，可粘贴到自己的记录或消息中。", "Select the summary below and copy it manually.": "请选中下方摘要并手动复制。",
  "Copying stays on your device. Contacting us does not automatically send your formula. This estimate is not a confirmed quotation.": "复制操作仅在您的设备上进行。联系公司不会自动发送配方，本次估算也不是确认报价。",
  "Where the cost goes": "成本构成", "Bulk blend: CNY": "散料成本：CNY", "per batch (≈ USD": "每批（≈ USD", "25 kg cartons:": "25 kg纸箱：", "CNY/kg of blend": "CNY/成品kg", "CNY 5 per finished kg": "每公斤成品CNY 5", "Bulk cartons": "大货纸箱", "cartons · 25 kg capacity · CNY 5.50 each (≈ USD": "箱 · 每箱容量25 kg · 每箱CNY 5.50（≈ USD", "Your cost breakdown will appear here.": "成本明细将在这里显示。", "Complete a 100% formula to begin.": "请先填写合计为100%的完整配方。",
  "Reference estimate, subject to confirmation.": "参考估算，实际报价需确认。", "Includes entered loss and CNY 5/kg blending.": "已计入填写的损耗和CNY 5/kg混料费。", "Includes 25 kg cartons at CNY 5.50 each, rounded up.": "已含25 kg纸箱，每箱CNY 5.50，箱数向上取整。", "Retail filling and retail packaging are charged separately.": "零售灌装和零售包材另计。", "USD equivalents use the displayed exchange rate and are subject to confirmation.": "美元对照按显示汇率计算，实际报价需确认。", "Delivery and taxes are not included.": "不含运输及税费。", "Totals are calculated from unrounded values and shown to 2 decimal places, so rounded line items may differ from the rounded total by 0.01.": "使用未取整数值计算，最后显示两位小数。因此，已取整分项之和与总额可能相差0.01。",
  "Estimated sweetness": "理论甜度估算", "Linear estimate from the mass percentages and factors below. No synergy adjustment is applied. Concentration, pH and the food or drink can change perceived sweetness. This estimates sweetness, not sugar's bulk or texture.": "按质量占比及下方系数做线性估算，未计入协同效应。浓度、pH及食品饮料体系会影响感官甜度；本结果只估算甜度，不代表糖的体积或质构替代。",
  "Edit sweetness factors · sucrose = 1": "修改甜度系数 · 蔗糖=1", "Published references, not measurements of Hengliyuan batches or statements about our suppliers. Monk fruit factors use a conservative supplier grade scale; measured values vary by method. For RA98 and RM95, enter one factor within the displayed range; no midpoint is assumed. Other reference factors are prefilled and editable. Validate sweetness by sensory testing in your application.": "所列资料是公开参考，不是恒利原批次实测，也不表示我们的供应商关系。罗汉果系数采用保守的供应商品级刻度，不同方法的实测值会有差异。RA98和RM95需在所示范围内自行填写一个系数，不自动取中值。其他甜味剂参考系数预填且可修改，载体固定按0处理。请在实际应用中进行感官验证。",
  "Relative sweetness · sucrose = 1": "相对甜度 · 蔗糖=1", "Reference:": "参考：", "Zero-factor estimate — no sweetness contribution": "按系数0估算，不贡献甜度", "Enter factor in its ingredient row": "请在对应原料行填写系数",
  "BEHIND THE NUMBERS": "计算说明", "A clearer view of": "看清", "your blend cost.": "复配成本。", "Explore custom blends": "了解定制复配方案", "WORKED EXAMPLE": "算术示例", "How the numbers add up": "这些金额如何得出",
  "Arithmetic example only, not a recommended formulation or a confirmed quotation. Assume 99% erythritol at CNY 11/kg, 1% Mogroside V 25% at CNY 1,030/kg, 1% proportional loss and CNY 5/kg blending.": "仅用于演示算术，不是推荐配方或确认报价。假设99%赤藓糖醇（CNY 11/kg）和1%罗汉果苷V 25%提取物（CNY 1,030/kg），同比例损耗1%，混料费CNY 5/kg。",
  "Same hypothetical blend, two finished batch sizes": "同一假设配方，两种成品批量", "Finished batch": "成品批量", "Blend subtotal": "散料小计", "25 kg cartons": "25 kg纸箱", "Total with cartons": "含箱总额",
  "Blend cost before cartons: [(0.99 × 11 + 0.01 × 1,030) ÷ 0.99] + 5 = approximately CNY 26.40404 per finished kg. The final carton is charged as a whole carton. Values are calculated before rounding; totals are then shown to two decimal places. Retail filling, retail packaging, delivery and taxes are excluded. No taste or application performance is implied.": "不含纸箱的散料成本：[(0.99 × 11 + 0.01 × 1,030) ÷ 0.99] + 5 ≈ 每公斤成品CNY 26.40404。最后一箱不足整箱仍按整箱计费。使用未取整数值计算，最后显示两位小数。不含零售灌装、零售包材、运输和税费，不推定口感或应用表现。",
  "THE FORMULAS": "计算公式", "Nothing hidden in the math.": "计算过程透明。", "Percentages are by mass and must total 100%.": "所有比例均按质量计算，合计必须为100%。",
  "Bulk blend cost per kg": "散料每公斤成品成本", "[Σ (ingredient % ÷ 100 × ingredient price in CNY/kg) ÷ (1 − loss % ÷ 100)] + CNY 5/kg": "[Σ（原料占比% ÷ 100 × 原料单价CNY/kg）÷（1 − 损耗率% ÷ 100）] + CNY 5/kg",
  "Bulk blend batch cost": "整批散料成本", "Bulk blend cost per kg × finished batch size in kg": "散料每公斤成品成本 × 成品批量kg", "Ingredient input mass": "原料投入质量", "Ingredient % ÷ 100 × finished batch size in kg ÷ (1 − loss % ÷ 100)": "原料占比% ÷ 100 × 成品批量kg ÷（1 − 损耗率% ÷ 100）", "Round up (finished batch kg ÷ 25) × CNY 5.50": "向上取整（成品批量kg ÷ 25）× CNY 5.50", "Bulk blend batch cost + bulk carton cost; divide by finished batch kg for cost per kg": "整批散料成本 + 纸箱费；再除以成品批量kg，得到含箱每公斤成本", "USD comparison": "美元对照", "CNY amount ÷ exchange rate in CNY per USD": "人民币金额 ÷ 汇率（1 USD对应的CNY）", "Estimated relative sweetness": "估算相对甜度", "Σ (ingredient % ÷ 100 × selected relative sweetness factor)": "Σ（原料占比% ÷ 100 × 选定相对甜度系数）", "Sucrose-equivalent batch mass": "整批理论蔗糖等甜量", "Finished batch kg × estimated relative sweetness; no loss multiplier": "成品批量kg × 估算相对甜度；不乘损耗系数",
  "A FEW USEFUL ANSWERS": "使用说明", "Frequently asked questions.": "常见问题。", "Frequently asked questions": "常见问题", "Take the next step.": "继续了解相关方案。", "Compare blend cost at the tested dose": "按测试用量比较复配成本", "Allulose and stevia: taste and cost": "阿洛酮糖与甜菊糖苷的口感和成本", "Custom sweetener blends": "定制复配代糖", "Calculation adapted from": "成本计算参考自", "MIT license": "MIT许可协议",
  "Enable JavaScript to calculate costs. The formulas and reference information remain available below.": "请启用JavaScript进行计算。未启用时，仍可阅读下方公式和参考说明。", "Skip to calculator": "跳到计算器",
  "Enter a batch size greater than 0 kg.": "请输入大于0 kg的成品批量。", "Enter a loss rate from 0% to less than 100%.": "请输入0%至小于100%的损耗率。", "Choose a processing method. Both methods cost CNY 5 per finished kg.": "请选择加工方式，两种方式均为每公斤成品CNY 5。", "Add at least one ingredient.": "请至少添加一行原料。", "Choose a listed ingredient.": "请选择列表中的原料。", "Enter a name for the custom ingredient (up to 40 characters), or remove the row.": "请填写自定义原料名称（最多40字符），或删除该行。", "Enter a name for the custom ingredient, or remove the row.": "请填写自定义原料名称，或删除该行。", "Ingredient percentages must total 100%. Your entries are not adjusted automatically.": "原料质量占比合计必须为100%，系统不会自动调整输入。", "These values are too large to calculate. Reduce the batch size or prices.": "数值过大，无法计算。请减小成品批量或价格。", "Add ingredients and enter percentages totaling 100%.": "请添加原料并填写合计为100%的质量占比。", "Enter valid ingredient percentages totaling 100%.": "请填写有效原料占比，合计必须为100%。", "Ingredient percentages must total 100% for sweetness conversion.": "计算甜度时，原料质量占比合计必须为100%。", "Sweetness factors are too large to calculate.": "甜度系数过大，无法计算。",
  "not entered": "未填写", "0 (No sweetness contribution)": "0（不贡献甜度）", "; Customer-entered": "；客户填写", "customer-entered rate, data date not supplied": "客户填写的汇率，未提供数据日期", "rate data date unavailable": "汇率数据日期不可用", "batch equivalent unavailable": "暂无法计算整批等甜量",
  "USD comparison unavailable.": "暂无法显示美元对照。", "Sweetness has not been established by this cost estimate.": "本次成本估算尚未确定甜度。", "Not a recommended formulation. Validate taste and application performance separately.": "不是推荐配方。请另行验证口感和应用表现。",
};

const cnExplanation = [
  ["从需要估算的配方开始", "在询价或申请样品前，先估算复配代糖成本。可选择大宗或高倍甜味剂、添加不贡献甜度的载体，或点击“填写自定义原料”自行命名。仅原六项预置原料保留恒利原参考价，新预置项和自定义行都需填写自己的价格。所有原料（包括载体）的占比均计入100%。自定义原料可填写甜度系数，也可勾选“不贡献甜度”。最多15行，初始占比为空，由您填写自己的配方。"],
  ["按完整成品批量计算", "填写目标成品批量（kg）、预计损耗率及加工方式。损耗率初始为已确认的恒利原参考值1%，可按实际工艺调整。原料质量占比必须合计100%，系统不会自动重新分配比例。不使用的原料可填0%或删除。输入完整后，结果显示各原料投入质量、损耗调整后的每公斤成品成本贡献及整批成本。批量改变时，投入量和整批成本同比变化；散料每公斤成本保持相同。最后一箱不足整箱时，纸箱分摊到每公斤的费用会改变。"],
  ["在相同计价基础上比较", "原六项初始单价是恒利原EXW出厂参考价，单位为CNY/kg，最后确认于{date}，实际报价仍需确认。可替换为同币种、同单位、可比的报价。美元金额按显示的汇率（1 USD对应的CNY）换算。公开参考从Frankfurter读取并显示其数据日期，也可自行填写汇率。美元金额只是参考对照，不是确认报价。提取物单价已包含提取加工，不重复收取提取费用。沸腾制粒与高速混料均在原料损耗调整之后，另加每公斤成品CNY 5。25 kg纸箱每箱CNY 5.50，箱数向上取整，最后一箱不足整箱也按整箱收费。零售灌装与零售包材另计，不含运费、保险、进口关税及其他费用。与到货价或终端成品价比较前，请核对报价范围。"],
  ["成本与应用表现一起评估", "每公斤便宜，不等于在最终食品或饮料中使用成本更低。应在相同产品、已接受的添加量下比较，并结合感官和加工测试结果。原料规格、应用条件与约定指标仍需核对。本计算器不批准配方，也不确认市场准入。甜度模块按质量占比加权公开参考系数；RA98和RM95必须在显示范围内自行填写一个系数。参考值不是恒利原批次实测，混合效应和应用条件需要感官验证。无需账号或联系方式即可试算，输入内容不会上传。"],
];
const cnFaqs = [
  ["可以修改人民币／美元汇率吗？", "可以。汇率表示1 USD等于填写数值的CNY。计算器读取Frankfurter公开参考并显示数据日期。自行填写正数汇率后，所有美元对照均使用您的汇率，人民币成本不变。可点击“使用公开参考汇率”或“重置”恢复公开值。服务不可用时，可自行填汇率或继续仅按人民币计算。美元金额仅供参考，实际报价需确认。"],
  ["损耗率应该怎样填写？", "填写预计损耗百分比，允许0%至小于100%。默认值是已确认的恒利原参考值1%，可按自己的工艺调整。批量指加工后的目标成品质量，原料投入量会增加，以补足填写的损耗。本估算假设各原料按相同比例损耗。"],
  ["怎样计算每公斤成品的复配成本？", "将各原料质量占比乘以对应CNY/kg单价后求和，再除以（1－小数形式的损耗率），最后加CNY 5/kg混料费。乘以目标成品批量，得到整批散料小计。纸箱数为成品批量kg除以25后向上取整，每箱CNY 5.50，再加到总额中。混料费和纸箱费不再做损耗调整。"],
  ["原料占比必须合计100%吗？", "必须。占比表示整份复配的质量构成。合计100%且必填项有效后才显示成本，不会自动调整配方。不使用的行可以删除或填写0%。"],
  ["这些价格是确认报价吗？", "不是。仅原六项预置原料有恒利原EXW参考价，单位CNY/kg，最后确认于{date}，实际报价需确认。新预置项与客户自定义行的单价为空，由您填写。客户输入的价格和甜度系数不属于恒利原参考。"],
  ["结果包含混料、纸箱、灌装和运输吗？", "包含损耗调整后的原料成本，以及沸腾制粒或高速混料每公斤成品CNY 5的加工费。提取物价格已含提取加工，不重复计提取费用。25 kg大货纸箱按每箱CNY 5.50计入，箱数向上取整。零售灌装和零售包材另计，不包含在本次估算中。运输、税费和其他适用费用也不包含。"],
  ["可以换算成相当于多少白糖的甜度吗？", "可以。以蔗糖甜度为1，将各原料质量占比乘以相对甜度系数后求和。RA98和RM95需在显示的公开参考范围内自行选填一个数值，初始为空。结果显示单个理论相对甜度，再乘成品批量kg得到理论蔗糖等甜量。公开甜味剂系数可修改；本模型的载体系数锁定为0，自定义行可填自己的系数或选择“不贡献甜度”。自定义值标为客户填写，不冒充公开参考。资料描述的是外部公开原料，不是恒利原批次实测。模型未计协同效应与浓度影响，请在实际食品或饮料中验证。"],
  ["每公斤最便宜的配方，使用成本一定最低吗？", "不一定。应在同一最终产品中，结合可接受的添加量、口感和加工表现比较。仅比较每公斤价格不能证明甜度或应用表现相同。三氯蔗糖是合成甜味剂，含它的复配不作为全天然复配宣传。请按目标市场和食品类别核查允许用途、用量及标签要求。本计算器不批准配方，也不确认市场准入。"],
];
for (const [source, translated] of [[explanation, cnExplanation], [faqs, cnFaqs]]) source.forEach((row, i) => row.forEach((text, j) => { chinese[text] = translated[i][j]; }));
chinese[toolDescription] = "估算复配代糖每公斤成品及整批成本，计入损耗、CNY 5/kg混料费和25 kg纸箱。免费使用，无需登录。";
chinese["Practical sweetener calculation tools from Hengliyuan. Free to use, with no login."] = "恒利原实用代糖计算工具，免费使用，无需登录。";

const patterns = [
  [/^Ingredient (\d+)$/, "原料{1}"], [/^Remove row (\d+)$/, "删除第{1}行"], [/^Row (\d+) share percent$/, "第{1}行质量占比"], [/^Row (\d+) ingredient name$/, "第{1}行原料名称"], [/^Row (\d+) custom sweetness factor$/, "第{1}行自定义甜度系数"], [/^Row (\d+) (?:customer-entered )?price CNY per kg$/, "第{1}行单价（CNY/kg）"],
  [/^Row (\d+): enter a percentage from 0 to 100, or remove the row\.$/, "第{1}行：请输入0至100的占比，或删除该行。"], [/^Row (\d+): enter a price of 0 CNY\/kg or more\.$/, "第{1}行：请输入不小于0的单价（CNY/kg）。"],
  [/^View result · CNY ([\d,.]+)\/kg$/, "查看结果 · CNY {1}/kg"], [/^([\d,.e+-]+) kg input for this batch$/, "本批需投入{1} kg"],
  [/^EXW reference prices · last confirmed (.+) · editable, subject to confirmation\.$/, "EXW参考价 · 最后确认：{date} · 可修改，报价需确认。"], [/^Prices were last confirmed on (.+) — please confirm current prices before quoting\.$/, "参考价最后确认于{date}，请在报价前确认现行价格。"],
  [/^1 kg of this blend has an estimated sweetness equivalent to ([\d,.]+) kg of sucrose\.$/, "每1 kg本复配的理论甜度约相当于{1} kg蔗糖。"], [/^For this batch: ≈ ([\d,.]+) kg sucrose equivalent\.$/, "本批理论蔗糖等甜量：约{1} kg。"], [/^≈ ([\d,.]+)× sucrose$/, "约{1}倍蔗糖甜度"],
  [/^Enter a sweetness factor for (.+), or tick 'No sweetness contribution'\.$/, "请填写{1}的甜度系数，或勾选“不贡献甜度”。"],
  [/^Enter (\d+)–(\d+)$/, "请输入{1}–{2}"], [/^· allowed (\d+)–(\d+)$/, "· 允许范围{1}–{2}"], [/^· reference ≈ ([\d.]+)$/, "· 参考值约{1}"], [/^factor (.+)$/, "系数{1}"],
  [/^\(([^)]+)\): ([\d.]+)% at CNY (.+)\/kg; sweetness factor (.+?)(; Customer-entered)?$/, "（{1}）：{2}%，单价CNY {3}/kg；甜度系数{4}{5}", [1,4,5]],
  [/^(.+): CNY ([\d,.]+) per finished kg\.$/, "{1}：每公斤成品CNY {2}。", [1]],
  [/^Bulk blend cost: CNY (.+)\/kg\. Reference prices last confirmed (.+); edited prices may differ\.$/, "散料每公斤成品成本：CNY {1}/kg。参考价格最后确认于{date}，修改后的价格可能不同。"],
  [/^Indicative USD total: (.+) at 1 USD = CNY (.+); (.+)\.$/, "参考美元整批总额：USD {1}，汇率1 USD = CNY {2}；{3}。", [3]],
  [/^Frankfurter data date (.+)$/, "Frankfurter数据日期：{1}"],
  [/^Theoretical sweetness: ([\d,.]+)× sucrose; (.+); linear estimate, not measured performance\.$/, "理论甜度：{1}倍蔗糖；{2}；线性估算，不是实测表现。", [2]],
  [/^([\d,.]+) kg sucrose equivalent for this batch$/, "本批理论蔗糖等甜量{1} kg"],
  [/^Hengliyuan sweetener blend estimate · (.+)$/, "恒利原复配代糖估算 · {1}"], [/^Finished batch: (.+) kg; proportional loss: (.+)%\.$/, "成品批量：{1} kg；同比例损耗：{2}%。"], [/^Bulk blend subtotal: CNY (.+)\.$/, "整批散料小计：CNY {1}。"], [/^25 kg cartons: (.+) × CNY 5.50 = CNY (.+)\.$/, "25 kg纸箱：{1} × CNY 5.50 = CNY {2}。"], [/^Total with bulk cartons: CNY (.+); CNY (.+)\/kg\.$/, "含大货纸箱总额：CNY {1}；CNY {2}/kg。"],
];

export function translateToolsText(value, code = "EN") {
  if (code === "JA") return translateJapaneseTool(value);
  if (!["CN", "TC"].includes(code) || typeof value !== "string" || !value.trim()) return value;
  const zh = text => code === "TC" ? traditionalToolsCopy[text] || text : text;
  const text = value.trim();
  let translated = chinese[text] && zh(chinese[text]);
  if (!translated) for (const [pattern, template, localize = []] of patterns) {
    const match = text.match(pattern);
    if (match) { translated = zh(template).replace(/\{(\d+)\}/g, (_, n) => localize.includes(Number(n)) ? translateToolsText(match[Number(n)] || "", code) : match[Number(n)] || ""); break; }
  }
  if (!translated) {
    const range = text.match(/^Enter a sweetness factor from (\d+) to (\d+) for (.+)\.$/);
    if (range) translated = zh("请为") + translateToolsText(range[3], code) + zh("填写") + range[1] + "–" + range[2] + zh("范围内的一个甜度系数。");
    const nonnegative = text.match(/^Enter a non-negative sweetness factor for (.+)\.$/);
    if (nonnegative) translated = zh("请为") + translateToolsText(nonnegative[1], code) + zh("填写非负甜度系数。");
    const factorLabel = text.match(/^(.+) sweetness factor$/);
    if (factorLabel) translated = translateToolsText(factorLabel[1], code) + zh("甜度系数");
    const ingredient = text.match(/^(Erythritol|Allulose|Monk fruit extract|Stevia|Xylitol|Maltitol|Sorbitol|Sucralose|Maltodextrin|Inulin|Resistant dextrin|Silicon dioxide)( · .+| RA98| RM95)$/);
    if (ingredient && !translated) translated = translateToolsText(ingredient[1], code) + ingredient[2].replace("Mogroside V", zh("罗汉果苷V")).replace("Low DE", zh("低DE值")).replace("Chicory fiber", zh("菊苣膳食纤维")).replace("Soluble fiber", zh("水溶性膳食纤维")).replace("Anti-caking", zh("抗结剂")).replace("High-intensity sweetener", zh("高倍甜味剂"));
    if (text.startsWith("Supplier grade scale —")) translated = text.replace("Supplier grade scale", zh("供应商品级刻度")).replace("Mogroside V", zh("罗汉果苷V"));
  }
  return translated ? value.replace(text, translated.replaceAll("{date}", confirmedDate)) : value;
}
