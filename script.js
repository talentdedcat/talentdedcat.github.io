(function createSiteApp(global) {
const knownFilters = new Set(['all', 'ai-eda', 'hardware', 'low-power']);
const supportedLanguages = new Set(['en', 'zh']);
const translations = Object.freeze({
en: Object.freeze({
'document.title': 'Shizhang Wang | Academic Homepage',
'document.description': 'Shizhang Wang researches AI for EDA, processor architecture, and low-power integrated circuit optimization at Zhejiang University.',
'skip.main': 'Skip to main content',
'nav.label': 'Primary navigation',
'nav.home': 'About',
'nav.research': 'Research',
'nav.updates': 'Updates',
'nav.publications': 'Publications',
'nav.awards': 'Awards',
'language.label': 'Choose page language',
'language.en': 'EN',
'language.zh': 'CN',
'profile.label': 'Portrait and research keywords',
'profile.photoAlt': 'Portrait of Shizhang Wang',
'profile.name': 'Shizhang Wang',
'profile.role': 'Researcher in AI for EDA & Low-Power Hardware Systems',
'profile.institution': 'Zhejiang University',
'profile.location': 'Hangzhou, China',
'profile.linksLabel': 'Scholarly profiles and homepage',
'profile.interestsLabel': 'Research interests',
'profile.lowPower': 'Low-power design',
'profile.hardware': 'Efficient hardware',
'about.kicker': 'Academic Profile',
'about.metricsLabel': 'Academic highlights',
'about.body1': 'I study AI for EDA and low-power optimization, developing intelligent algorithms and hardware architectures across cell library characterization, design-technology co-optimization (DTCO), EDA parameter tuning, and energy-efficient processors.',
'about.body2': 'My research has appeared at ICCAD, ASP-DAC, MLCAD, ICSICT, and CSTIC, as well as in ACM TODAES and IEICE Electronics Express. Our agile LLM accelerator framework received the Front-End Best Paper Award at ICCAD 2024.',
'metrics.papersLabel': 'Publications',
'metrics.awardLabel': 'Recognition',
'metrics.awardValue': 'ICCAD ’24 Best Paper',
'metrics.focusLabel': 'Core Focus',
'metrics.focusValue': 'AI · EDA · Low-Power IC',
'research.kicker': 'Core Pillars',
'research.title': 'Research Directions',
'research.subtitle': 'Bridging machine learning, circuit characterization, and energy-conscious silicon architecture.',
'research.ai.title': 'AI for EDA',
'research.ai.summary': 'Machine learning for cell characterization, Bayesian tool parameter tuning, subcircuit matching, and early DTCO bring-up.',
'research.ai.cta': 'Filter AI for EDA papers →',
'research.lowPower.title': 'Low-Power Optimization',
'research.lowPower.summary': 'Energy-aware optimization, STA-guided guardband refinement, and NBTI/HCI aging-aware statistical timing signoff.',
'research.lowPower.cta': 'Filter low-power papers →',
'research.hardware.title': 'Efficient Hardware',
'research.hardware.summary': 'Processor architecture optimization, agile LLM accelerators, RISC-V audio engines, and self-calibrated timing circuits.',
'research.hardware.cta': 'Filter hardware papers →',
'education.kicker': 'Academic Journey',
'education.title': 'Education & Affiliation',
'education.zjuAlt': 'Zhejiang University emblem',
'education.zjuName': 'Zhejiang University',
'education.zjuField': 'AI for EDA and efficient hardware systems',
'education.zjuMeta': 'Current affiliation · Hangzhou, China',
'education.hbutAlt': 'Hubei University of Technology emblem',
'education.hbutName': 'Hubei University of Technology',
'education.hbutField': 'Integrated Circuit Design and Integrated Systems',
'education.hbutMeta': 'Undergraduate study · Wuhan, China',
'awards.kicker': 'Distinction',
'awards.title': 'Honors & Awards',
'awards.name': 'William J. McCalla ICCAD Best Paper Award',
'awards.category': 'Front-End category, 43rd IEEE/ACM International Conference on Computer-Aided Design',
'awards.program': 'Official program',
'updates.kicker': 'Chronicle',
'updates.title': 'Recent Updates',
'updates.jan': 'Jan',
'updates.mar': 'Mar',
'updates.may': 'May',
'updates.sep': 'Sep',
'updates.oct': 'Oct',
'updates.nov': 'Nov',
'updates.2027Jan': 'Two papers on standard-cell drive-strength enrichment and DTCO early digital bring-up accepted to ASP-DAC 2027.',
'updates.2026Nov': 'Our macro-parameter identification and diversified Bayesian optimization work appears at ICCAD 2026.',
'updates.2026Oct': 'Two papers on STA-guided library characterization and NBTI/HCI aging signoff appear at ICSICT 2026.',
'updates.2026May': 'ZlibBoost open-source cell characterization framework appears in ACM TODAES.',
'updates.2026Jan': 'Our RISC-V audio noise-suppression processor appears in IEICE Electronics Express.',
'updates.2025Mar': 'Self-calibrated multi-level digital-to-time converter paper appears at IEEE CSTIC 2025.',
'updates.2025Jan': 'Invited paper on ML-assisted standard-cell characterization appears at ASP-DAC 2025.',
'updates.2024Oct': 'Our agile LLM accelerator paper receives the ICCAD Front-End Best Paper Award.',
'updates.2024Sep': 'Subcircuit identification framework appears at ACM/IEEE MLCAD 2024.',
'publications.kicker': 'Reverse chronological',
'publications.title': 'Selected Publications',
'publications.filterLabel': 'Filter publications',
'publications.all': 'All',
'publications.ai': 'AI for EDA',
'publications.hardware': 'Hardware',
'publications.lowPower': 'Low power',
'publications.forthcoming': 'Accepted',
'publications.invited': 'Invited',
'publications.bestPaper': 'Best Paper',
'publications.aspdac27DriveAlt': 'Design-guided standard-cell drive-strength enrichment and same-die SoC validation workflow',
'publications.aspdac27DtcoAlt': 'DTCO-oriented early digital bring-up framework under incomplete PDK and cell assets',
'publications.iccad26BoAlt': 'Macro-parameter identification and diversified Bayesian optimization framework',
'publications.icsict26GuardbandAlt': 'Design-aware guardband refinement via STA-guided selective library characterization',
'publications.icsict26AgingAlt': 'Liberty-compatible aging variation modeling flow for NBTI and HCI statistical timing signoff',
'publications.zlibboostAlt': 'ZlibBoost standard-cell characterization framework architecture',
'publications.riscvAlt': 'Optimized RISC-V processor architecture for audio noise suppression',
'publications.cstic25DtcAlt': 'Self-calibrated digital-to-time converter architecture using multi-level tunable delay cells',
'publications.aspdacAlt': 'Machine-learning-assisted standard-cell library characterization framework',
'publications.iccadAlt': 'Agile LLM accelerator and system-on-chip design flow',
'publications.mlcadAlt': 'Fast subcircuit identification and subgraph matching framework',
'footer.copyright': '© 2026 Shizhang Wang',
'footer.focus': 'AI for EDA · Low-power optimization · Efficient hardware',
}),
zh: Object.freeze({
'document.title': '王诗章 | 学术主页',
'document.description': '王诗章在浙江大学从事 AI for EDA、处理器架构与低功耗集成电路优化研究。',
'skip.main': '跳至主要内容',
'nav.label': '主导航',
'nav.home': '关于',
'nav.research': '研究方向',
'nav.updates': '动态',
'nav.publications': '代表论文',
'nav.awards': '荣誉',
'language.label': '选择页面语言',
'language.en': 'EN',
'language.zh': '中文',
'profile.label': '个人照片与研究关键词',
'profile.photoAlt': '王诗章个人照片',
'profile.name': '王诗章',
'profile.role': 'AI for EDA 与低功耗硬件系统研究者',
'profile.institution': '浙江大学',
'profile.location': '中国杭州',
'profile.linksLabel': '个人主页与学术档案',
'profile.interestsLabel': '研究方向',
'profile.lowPower': '低功耗设计',
'profile.hardware': '高效硬件',
'about.kicker': '学术主页',
'about.metricsLabel': '学术概览',
'about.body1': '我专注于 AI for EDA 与低功耗优化研究，围绕标准单元库表征、设计-工艺协同优化（DTCO）、EDA 工具参数自动调优与高能效处理器架构开展算法与硬件协同探索。',
'about.body2': '相关研究成果发表于 ICCAD、ASP-DAC、MLCAD、ICSICT、CSTIC 以及 ACM TODAES、IEICE Electronics Express。敏捷 LLM 加速器开发框架获 ICCAD 2024 前端最佳论文奖（Front-End Best Paper Award）。',
'metrics.papersLabel': '发表论文',
'metrics.awardLabel': '重要荣誉',
'metrics.awardValue': 'ICCAD ’24 最佳论文',
'metrics.focusLabel': '核心领域',
'metrics.focusValue': 'AI · EDA · 低功耗芯片',
'research.kicker': '核心课题',
'research.title': '研究方向',
'research.subtitle': '贯通机器学习建模、器件与单元库表征，以及高能效硅基架构设计。',
'research.ai.title': 'AI for EDA',
'research.ai.summary': '面向标准单元表征的机器学习建模、多样化贝叶斯工具参数调优、子图匹配与早期 DTCO 启动流程。',
'research.ai.cta': '筛选 AI for EDA 论文 →',
'research.lowPower.title': '低功耗优化',
'research.lowPower.summary': '兼顾时序与可靠性的能效优化、STA 引导的时序裕量精化及 NBTI/HCI 老化统计时序签核。',
'research.lowPower.cta': '筛选低功耗方向论文 →',
'research.hardware.title': '高效硬件',
'research.hardware.summary': '处理器微架构优化、敏捷大语言模型加速器、RISC-V 音频降噪处理器与自校准高精度时序电路。',
'research.hardware.cta': '筛选硬件架构论文 →',
'education.kicker': '学术履历',
'education.title': '教育经历与工作单位',
'education.zjuAlt': '浙江大学校徽',
'education.zjuName': '浙江大学',
'education.zjuField': 'AI for EDA 与高效硬件系统',
'education.zjuMeta': '当前所在单位 · 中国杭州',
'education.hbutAlt': '湖北工业大学校徽',
'education.hbutName': '湖北工业大学',
'education.hbutField': '集成电路设计与集成系统',
'education.hbutMeta': '本科 · 中国武汉',
'awards.kicker': '学术荣誉',
'awards.title': '荣誉与奖励',
'awards.name': 'William J. McCalla ICCAD 最佳论文奖',
'awards.category': 'Front-End 类别，第 43 届 IEEE/ACM 国际计算机辅助设计会议',
'awards.program': '官方会议日程',
'updates.kicker': '时间轴',
'updates.title': '近期动态',
'updates.jan': '1月',
'updates.mar': '3月',
'updates.may': '5月',
'updates.sep': '9月',
'updates.oct': '10月',
'updates.nov': '11月',
'updates.2027Jan': '两篇关于标准单元驱动强度增强与不完整 PDK 下早期 DTCO 启动的论文被 ASP-DAC 2027 录用。',
'updates.2026Nov': 'EDA 宏参数识别与多样化贝叶斯优化论文发表于 ICCAD 2026。',
'updates.2026Oct': '两篇关于 STA 引导选择性单元库表征与 NBTI/HCI 老化统计时序签核的论文发表于 ICSICT 2026。',
'updates.2026May': 'ZlibBoost 开源标准单元表征框架发表于 ACM TODAES。',
'updates.2026Jan': '面向音频降噪的高能效 RISC-V 微处理器架构发表于 IEICE Electronics Express。',
'updates.2025Mar': '自校准多级可调延迟单元数字时间转换器（DTC）研究发表于 IEEE CSTIC 2025。',
'updates.2025Jan': '机器学习辅助标准单元库表征邀请论文发表于 ASP-DAC 2025。',
'updates.2024Oct': '敏捷 LLM 加速器开发框架获 ICCAD 2024 前端最佳论文奖。',
'updates.2024Sep': '快速子电路识别与子图匹配框架发表于 ACM/IEEE MLCAD 2024。',
'publications.kicker': '按时间倒序排列',
'publications.title': '代表性论文',
'publications.filterLabel': '按主题筛选论文',
'publications.all': '全部',
'publications.ai': 'AI for EDA',
'publications.hardware': '硬件架构',
'publications.lowPower': '低功耗',
'publications.forthcoming': '已录用',
'publications.invited': '邀请论文',
'publications.bestPaper': '最佳论文',
'publications.aspdac27DriveAlt': '设计引导的标准单元驱动强度增强与同晶粒 SoC 验证流程图',
'publications.aspdac27DtcoAlt': '不完整 PDK 与单元库下面向 DTCO 的早期数字设计启动框架图',
'publications.iccad26BoAlt': '面向 EDA 参数调优的宏参数识别与多样化贝叶斯优化框架图',
'publications.icsict26GuardbandAlt': '基于 STA 引导选择性库表征的时序裕量精化流程图',
'publications.icsict26AgingAlt': '兼容 Liberty 的 NBTI/HCI 老化统计时序签核建模流程图',
'publications.zlibboostAlt': 'ZlibBoost 标准单元表征框架架构图',
'publications.riscvAlt': '面向音频降噪优化的 RISC-V 处理器架构图',
'publications.cstic25DtcAlt': '基于多级可调延迟单元的自校准数字时间转换器架构图',
'publications.aspdacAlt': '机器学习辅助标准单元库表征框架图',
'publications.iccadAlt': '敏捷 LLM 加速器及片上系统设计流程图',
'publications.mlcadAlt': '快速子电路识别与子图匹配框架图',
'footer.copyright': '© 2026 王诗章',
'footer.focus': 'AI for EDA · 低功耗优化 · 高效硬件',
}),
});
const languageStorageKey = 'site-language';
function normalizeLanguage(language) {
return supportedLanguages.has(language) ? language : 'en';
}
function getTranslation(language, key) {
const normalized = normalizeLanguage(language);
return translations[normalized][key] ?? translations.en[key] ?? key;
}
function formatPublicationCount(total, language) {
const safeTotal = Number.isInteger(total) && total >= 0 ? total : 0;
if (normalizeLanguage(language) === 'zh') return `显示 ${safeTotal} 篇论文`;
return `Showing ${safeTotal} publication${safeTotal === 1 ? '' : 's'}`;
}
function getStoredLanguage(storage) {
try {
return normalizeLanguage(storage?.getItem(languageStorageKey));
} catch {
return 'en';
}
}
function storeLanguage(storage, language) {
try {
storage?.setItem(languageStorageKey, normalizeLanguage(language));
} catch {
}
}
function countVisiblePublications(document) {
return [...document.querySelectorAll('[data-publication-id]')]
.filter((article) => !article.hidden).length;
}
function applyLanguage(document, language) {
const selected = normalizeLanguage(language);
document.documentElement.lang = selected === 'zh' ? 'zh-CN' : 'en';
document.documentElement.dataset.language = selected;
document.title = getTranslation(selected, 'document.title');
const description = document.querySelector('meta[name="description"]');
if (description) {
description.content = getTranslation(selected, 'document.description');
}
for (const element of document.querySelectorAll('[data-i18n]')) {
element.textContent = getTranslation(selected, element.dataset.i18n);
}
for (const element of document.querySelectorAll('[data-i18n-alt]')) {
element.alt = getTranslation(selected, element.dataset.i18nAlt);
}
for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
element.setAttribute(
'aria-label',
getTranslation(selected, element.dataset.i18nAriaLabel),
);
}
for (const button of document.querySelectorAll(
'.language-switch [data-language]',
)) {
button.setAttribute(
'aria-pressed',
String(button.dataset.language === selected),
);
}
const count = document.querySelector('.result-count');
if (count) {
count.textContent = formatPublicationCount(
countVisiblePublications(document),
selected,
);
}
return selected;
}
function setUpLanguage(document, storage) {
let selected = applyLanguage(document, getStoredLanguage(storage));
for (const button of document.querySelectorAll(
'.language-switch [data-language]',
)) {
button.addEventListener('click', () => {
selected = applyLanguage(document, button.dataset.language);
storeLanguage(storage, selected);
});
}
}
function sortPublications(records) {
if (!Array.isArray(records)) return [];
return [...records].sort((left, right) => {
if (right.year !== left.year) return right.year - left.year;
return String(left.id).localeCompare(String(right.id));
});
}
function filterPublications(records, filter) {
if (!Array.isArray(records)) return [];
if (!knownFilters.has(filter) || filter === 'all') return [...records];
return records.filter(
({ topics }) => Array.isArray(topics) && topics.includes(filter),
);
}
function hasValidPublicationData(records) {
return (
Array.isArray(records) &&
records.length > 0 &&
records.every(
({ id, topics, year }) =>
typeof id === 'string' &&
Array.isArray(topics) &&
Number.isInteger(year),
)
);
}
function setUpFilters(document, records) {
const buttons = [...document.querySelectorAll('[data-filter]')];
const articles = [...document.querySelectorAll('[data-publication-id]')];
const jumpButtons = [...document.querySelectorAll('[data-jump-filter]')];
const count = document.querySelector('.result-count');
if (buttons.length === 0 || articles.length === 0 || !count) return;
const applyFilter = (filter) => {
const normalized = knownFilters.has(filter) ? filter : 'all';
const visibleIds = new Set(
filterPublications(records, normalized).map(({ id }) => id),
);
for (const article of articles) {
article.hidden = !visibleIds.has(article.dataset.publicationId);
}
for (const button of buttons) {
button.setAttribute(
'aria-pressed',
String(button.dataset.filter === normalized),
);
}
count.textContent = formatPublicationCount(
visibleIds.size,
document.documentElement.dataset.language,
);
};
for (const button of buttons) {
button.addEventListener('click', () => applyFilter(button.dataset.filter));
}
const publicationsSection = document.getElementById('publications');
for (const jump of jumpButtons) {
jump.addEventListener('click', () => {
applyFilter(jump.dataset.jumpFilter);
publicationsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
}
}
function setUpActiveNavigation(document) {
if (typeof global.IntersectionObserver !== 'function') return;
const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const linkById = new Map(
links.map((link) => [link.getAttribute('href').slice(1), link]),
);
const sections = [...linkById.keys()]
.map((id) => document.getElementById(id))
.filter(Boolean);
if (sections.length === 0) return;
const observer = new global.IntersectionObserver(
(entries) => {
const visible = entries
.filter(({ isIntersecting }) => isIntersecting)
.sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
if (!visible) return;
for (const link of links) link.removeAttribute('aria-current');
linkById.get(visible.target.id)?.setAttribute('aria-current', 'location');
},
{ rootMargin: '-18% 0px -64% 0px', threshold: [0.12, 0.35] },
);
for (const section of sections) observer.observe(section);
}
function injectWaveDrop(grid, cols, rows, gx, gy, radius, strength) {
const cx = Math.round(gx);
const cy = Math.round(gy);
const r = Math.max(1, Math.round(radius));
const rSq = r * r;
const minY = Math.max(1, cy - r);
const maxY = Math.min(rows - 2, cy + r);
const minX = Math.max(1, cx - r);
const maxX = Math.min(cols - 2, cx + r);
for (let y = minY; y <= maxY; y += 1) {
const dy = y - cy;
for (let x = minX; x <= maxX; x += 1) {
const dx = x - cx;
const distSq = dx * dx + dy * dy;
if (distSq <= rSq) {
const falloff = Math.cos((Math.sqrt(distSq) / r) * (Math.PI * 0.5));
const idx = y * cols + x;
grid[idx] = Math.max(-180, Math.min(180, grid[idx] + strength * falloff));
}
}
}
}
function stepWaveGrid(current, previous, cols, rows, damping = 0.968) {
let totalEnergy = 0;
for (let y = 1; y < rows - 1; y += 1) {
const rowOffset = y * cols;
for (let x = 1; x < cols - 1; x += 1) {
const idx = rowOffset + x;
const nextVal =
((current[idx - 1] +
current[idx + 1] +
current[idx - cols] +
current[idx + cols]) *
0.5 -
previous[idx]) *
damping;
previous[idx] = nextVal;
totalEnergy += Math.abs(nextVal);
}
}
return totalEnergy;
}
function advectWaveGrid(grid, scratch, cols, rows, shiftY) {
const clamped = Math.max(-3, Math.min(3, Math.trunc(shiftY)));
if (clamped === 0) return;
scratch.set(grid);
for (let y = 1; y < rows - 1; y += 1) {
const srcY = Math.max(1, Math.min(rows - 2, y + clamped));
const dstRow = y * cols;
const srcRow = srcY * cols;
for (let x = 1; x < cols - 1; x += 1) {
grid[dstRow + x] = scratch[srcRow + x] * 0.985;
}
}
}
function setUpCardCaustics(document) {
const cards = [...document.querySelectorAll('.surface-card')];
if (cards.length === 0) return;
for (const card of cards) {
card.addEventListener('pointermove', (event) => {
const rect = card.getBoundingClientRect();
if (rect.width <= 0 || rect.height <= 0) return;
const pctX = ((event.clientX - rect.left) / rect.width) * 100;
const pctY = ((event.clientY - rect.top) / rect.height) * 100;
card.style.setProperty('--spot-x', `${pctX.toFixed(1)}%`);
card.style.setProperty('--spot-y', `${pctY.toFixed(1)}%`);
}, { passive: true });
}
}
function setUpWaterEffects(document) {
const canvas = document.getElementById('water-canvas');
if (!canvas || typeof canvas.getContext !== 'function') return;
const reducedMotion =
typeof global.matchMedia === 'function' &&
global.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion) return;
const ctx = canvas.getContext('2d');
if (!ctx) return;
const cellSize = 8;
let width = 0;
let height = 0;
let dpr = 1;
let cols = 0;
let rows = 0;
let gridA = new Float32Array(0);
let gridB = new Float32Array(0);
let scratch = new Float32Array(0);
let offscreen = null;
let offCtx = null;
let imageData = null;
const clickRipples = [];
const trailNodes = [];
const streamParticles = [];
let scrollFlow = 0;
let scrollCarry = 0;
let lastScrollY = global.scrollY || 0;
let lastPointer = null;
let rafId = 0;
let phase = 0;
function rebuildBuffers() {
width = Math.max(320, global.innerWidth || 1024);
height = Math.max(320, global.innerHeight || 768);
dpr = Math.min(global.devicePixelRatio || 1, 2);
canvas.width = Math.round(width * dpr);
canvas.height = Math.round(height * dpr);
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
cols = Math.max(40, Math.ceil(width / cellSize));
rows = Math.max(30, Math.ceil(height / cellSize));
gridA = new Float32Array(cols * rows);
gridB = new Float32Array(cols * rows);
scratch = new Float32Array(cols * rows);
if (typeof document.createElement === 'function') {
offscreen = document.createElement('canvas');
offscreen.width = cols;
offscreen.height = rows;
offCtx = offscreen.getContext('2d');
imageData = offCtx ? offCtx.createImageData(cols, rows) : null;
}
streamParticles.length = 0;
const count = Math.min(34, Math.max(16, Math.round(width / 48)));
for (let i = 0; i < count; i += 1) {
streamParticles.push({
x: Math.random() * width,
y: Math.random() * height,
len: 28 + Math.random() * 64,
drift: (Math.random() - 0.5) * 0.45,
alpha: 0.08 + Math.random() * 0.14,
sway: Math.random() * Math.PI * 2,
});
}
}
function scheduleFrame() {
if (!rafId && !document.hidden) {
rafId = global.requestAnimationFrame(renderFrame);
}
}
function renderHeightfieldCaustics() {
if (!offCtx || !imageData) return;
const data = imageData.data;
for (let y = 1; y < rows - 1; y += 1) {
const rowOffset = y * cols;
for (let x = 1; x < cols - 1; x += 1) {
const idx = rowOffset + x;
const dx = gridA[idx + 1] - gridA[idx - 1];
const dy = gridA[idx + cols] - gridA[idx - cols];
const slope = Math.abs(dx) + Math.abs(dy);
const p = idx * 4;
if (slope < 0.18) {
data[p + 3] = 0;
continue;
}
const highlight = Math.max(0, dx * 0.65 + dy * 0.75);
const trough = Math.max(0, -dx * 0.5 - dy * 0.6);
data[p] = Math.min(255, Math.round(145 + highlight * 4.4 - trough * 1.4));
data[p + 1] = Math.min(255, Math.round(212 + highlight * 2.4 - trough * 0.6));
data[p + 2] = Math.min(255, Math.round(238 + highlight * 1.3));
data[p + 3] = Math.min(115, Math.round(slope * 3.1 + highlight * 2.2));
}
}
offCtx.putImageData(imageData, 0, 0);
ctx.save();
ctx.imageSmoothingEnabled = true;
ctx.drawImage(offscreen, 0, 0, width, height);
ctx.restore();
}
function renderScrollStreamlines() {
const absFlow = Math.abs(scrollFlow);
if (absFlow < 0.18) return;
const intensity = Math.min(1, absFlow / 26);
const dir = scrollFlow >= 0 ? -1 : 1;
ctx.save();
ctx.lineCap = 'round';
for (let i = 0; i < 4; i += 1) {
const baseY = ((height * (i + 0.5)) / 4 + phase * dir * 24) % height;
const wrappedY = baseY < 0 ? baseY + height : baseY;
ctx.beginPath();
for (let x = 0; x <= width; x += 36) {
const waveY =
wrappedY +
Math.sin(x * 0.008 + phase * 1.7 + i * 1.4) * (8 + intensity * 14);
if (x === 0) ctx.moveTo(x, waveY);
else ctx.lineTo(x, waveY);
}
ctx.strokeStyle = `rgba(38, 152, 196, ${(0.045 + intensity * 0.085).toFixed(3)})`;
ctx.lineWidth = 1.4 + intensity * 1.4;
ctx.stroke();
}
for (const drop of streamParticles) {
drop.y += dir * (1.2 + absFlow * 0.42);
drop.x += Math.sin(phase + drop.sway) * 0.45 + drop.drift;
if (drop.y < -drop.len) drop.y = height + drop.len;
if (drop.y > height + drop.len) drop.y = -drop.len;
if (drop.x < 0) drop.x += width;
if (drop.x > width) drop.x -= width;
const tailY = drop.y - dir * drop.len * (0.45 + intensity * 0.95);
const grad = ctx.createLinearGradient(drop.x, tailY, drop.x, drop.y);
grad.addColorStop(0, 'rgba(56, 168, 208, 0)');
grad.addColorStop(
1,
`rgba(34, 146, 194, ${(drop.alpha * intensity * 1.35).toFixed(3)})`,
);
ctx.beginPath();
ctx.moveTo(drop.x, tailY);
ctx.quadraticCurveTo(
drop.x + Math.sin(phase * 1.5 + drop.sway) * 6,
(tailY + drop.y) * 0.5,
drop.x,
drop.y,
);
ctx.strokeStyle = grad;
ctx.lineWidth = 1.35;
ctx.stroke();
}
ctx.restore();
}
function renderPointerWake() {
if (trailNodes.length === 0) return;
ctx.save();
for (let i = trailNodes.length - 1; i >= 0; i -= 1) {
const node = trailNodes[i];
node.radius += 0.85;
node.life -= 0.026;
if (node.life <= 0) {
trailNodes.splice(i, 1);
continue;
}
ctx.beginPath();
ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
ctx.strokeStyle = `rgba(42, 152, 198, ${(node.life * 0.16).toFixed(3)})`;
ctx.lineWidth = 1.1;
ctx.stroke();
}
ctx.restore();
}
function renderClickRipples() {
if (clickRipples.length === 0) return;
ctx.save();
for (let i = clickRipples.length - 1; i >= 0; i -= 1) {
const wave = clickRipples[i];
wave.age += 1;
wave.radius += wave.speed;
wave.speed *= 0.992;
const progress = wave.radius / wave.maxRadius;
if (progress >= 1) {
clickRipples.splice(i, 1);
continue;
}
const fade = Math.pow(1 - progress, 1.65);
for (let ring = 0; ring < 3; ring += 1) {
const r = wave.radius - ring * 16;
if (r <= 2) continue;
const ringAlpha = fade * (0.34 - ring * 0.095);
ctx.beginPath();
ctx.arc(wave.x, wave.y, r, 0, Math.PI * 2);
ctx.strokeStyle = `rgba(28, 138, 190, ${ringAlpha.toFixed(3)})`;
ctx.lineWidth = Math.max(0.8, (2.4 - ring * 0.55) * fade + 0.4);
ctx.stroke();
ctx.beginPath();
ctx.arc(wave.x, wave.y, Math.max(1, r - 2.2), 0, Math.PI * 2);
ctx.strokeStyle = `rgba(255, 255, 255, ${(ringAlpha * 0.85).toFixed(3)})`;
ctx.lineWidth = 1;
ctx.stroke();
}
}
ctx.restore();
}
function renderFrame() {
rafId = 0;
phase += 0.035;
ctx.clearRect(0, 0, width, height);
if (Math.abs(scrollCarry) >= cellSize) {
const shiftCells = Math.trunc(scrollCarry / cellSize);
scrollCarry -= shiftCells * cellSize;
advectWaveGrid(gridA, scratch, cols, rows, shiftCells);
advectWaveGrid(gridB, scratch, cols, rows, shiftCells);
}
const energy = stepWaveGrid(gridA, gridB, cols, rows, 0.968);
const swap = gridA;
gridA = gridB;
gridB = swap;
renderHeightfieldCaustics();
renderScrollStreamlines();
renderPointerWake();
renderClickRipples();
scrollFlow *= 0.91;
if (Math.abs(scrollFlow) < 0.05) scrollFlow = 0;
if (
energy > 3.5 ||
clickRipples.length > 0 ||
trailNodes.length > 0 ||
Math.abs(scrollFlow) >= 0.18
) {
scheduleFrame();
}
}
rebuildBuffers();
global.addEventListener('resize', () => {
rebuildBuffers();
scheduleFrame();
}, { passive: true });
global.addEventListener('pointermove', (event) => {
const x = event.clientX;
const y = event.clientY;
if (lastPointer) {
const dx = x - lastPointer.x;
const dy = y - lastPointer.y;
const dist = Math.hypot(dx, dy);
const steps = Math.min(8, Math.max(1, Math.ceil(dist / 14)));
const strength = Math.min(34, 10 + dist * 0.42);
for (let s = 1; s <= steps; s += 1) {
const ix = lastPointer.x + (dx * s) / steps;
const iy = lastPointer.y + (dy * s) / steps;
injectWaveDrop(
gridA,
cols,
rows,
ix / cellSize,
iy / cellSize,
2.4,
strength / steps + 6,
);
}
if (dist > 4 && trailNodes.length < 28) {
trailNodes.push({ x, y, radius: 5, life: 1 });
}
} else {
injectWaveDrop(gridA, cols, rows, x / cellSize, y / cellSize, 2.5, 16);
}
lastPointer = { x, y };
scheduleFrame();
}, { passive: true });
global.addEventListener('pointerdown', (event) => {
const x = event.clientX;
const y = event.clientY;
injectWaveDrop(gridA, cols, rows, x / cellSize, y / cellSize, 5.2, 78);
if (clickRipples.length >= 8) clickRipples.shift();
clickRipples.push({
x,
y,
radius: 6,
maxRadius: Math.min(340, Math.max(190, Math.hypot(width, height) * 0.22)),
speed: 4.1,
age: 0,
});
scheduleFrame();
}, { passive: true });
global.addEventListener('scroll', () => {
const currentY = global.scrollY || 0;
const delta = currentY - lastScrollY;
lastScrollY = currentY;
if (delta === 0) return;
const clampedDelta = Math.max(-64, Math.min(64, delta));
scrollFlow = scrollFlow * 0.55 + clampedDelta * 0.65;
scrollCarry += clampedDelta * 0.45;
const crestY = clampedDelta > 0 ? rows - 4 : 3;
const crestX = 3 + Math.floor(Math.random() * Math.max(2, cols - 6));
injectWaveDrop(
gridA,
cols,
rows,
crestX,
crestY,
3.4,
Math.min(42, 12 + Math.abs(clampedDelta) * 0.55),
);
scheduleFrame();
}, { passive: true });
document.addEventListener('visibilitychange', () => {
if (document.hidden && rafId) {
global.cancelAnimationFrame(rafId);
rafId = 0;
} else if (!document.hidden) {
scheduleFrame();
}
});
}
function init() {
const document = global.document;
if (!document) return;
let storage = null;
try {
storage = global.localStorage;
} catch {
}
document.documentElement.classList.add('js');
setUpLanguage(document, storage);
if (hasValidPublicationData(global.PUBLICATIONS)) {
setUpFilters(document, global.PUBLICATIONS);
}
setUpActiveNavigation(document);
setUpCardCaustics(document);
setUpWaterEffects(document);
}
const api = Object.freeze({
advectWaveGrid,
filterPublications,
formatPublicationCount,
getStoredLanguage,
getTranslation,
injectWaveDrop,
normalizeLanguage,
sortPublications,
stepWaveGrid,
storeLanguage,
});
global.SiteApp = api;
if (typeof module !== 'undefined' && module.exports) {
module.exports = api;
}
if (global.document) {
if (global.document.readyState === 'loading') {
global.document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
init();
}
}
}(typeof globalThis !== 'undefined' ? globalThis : window));
