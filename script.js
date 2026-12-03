(function createSiteApp(global) {
const knownFilters = new Set([
'all',
'ai-eda',
'cell-dtco',
'hardware',
'low-power',
]);
const supportedLanguages = new Set(['en', 'zh']);
const translations = Object.freeze({
en: Object.freeze({
'document.title': 'Shizhang Wang | Academic Monograph',
'document.description': 'Shizhang Wang researches AI for EDA, standard-cell characterization and DTCO, and energy-efficient hardware architectures at Zhejiang University.',
'skip.main': 'Skip to main content',
'nav.label': 'Primary navigation',
'nav.home': 'Profile',
'nav.news': 'Highlights',
'nav.publications': 'Publications',
'nav.awards': 'Honors',
'nav.education': 'Alma Mater',
'language.label': 'Choose page language',
'language.en': 'EN',
'language.zh': '中文',
'rail.label': 'Section index',
'profile.photoAlt': 'Portrait of Shizhang Wang',
'profile.name': 'Shizhang Wang',
'profile.affiliationLine': 'Researcher in AI for EDA & Integrated Circuits · Zhejiang University, Hangzhou',
'profile.linksLabel': 'Scholarly profiles and homepage',
'profile.linkHome': 'Homepage (talentdedcat.github.io)',
'profile.linkGithub': 'GitHub (@talentdedcat)',
'profile.linkOrcid': 'ORCID (0009-0005-5853-4931)',
'profile.linkDblp': 'DBLP Bibliography',
'profile.tooltipHome': 'Homepage',
'profile.tooltipGithub': 'GitHub',
'profile.tooltipOrcid': 'ORCID',
'profile.tooltipDblp': 'DBLP',
'about.body1': 'My research bridges machine learning and electronic design automation across the silicon design stack, spanning fast foundation-library modeling, statistical signoff under process and aging variation, automated tool-parameter exploration, and domain-specific hardware.',
'about.body2': 'Recent work appears in ICCAD, ASP-DAC, MLCAD, ACM TODAES, and IEICE Electronics Express, with open-source and silicon-validated contributions from standard-cell characterization to agile accelerator generation.',
'research.label': 'Research domains',
'research.item1Title': 'AI for EDA',
'research.item1Body': 'ML-assisted cell modeling, diversified Bayesian parameter tuning, and subcircuit matching.',
'research.item2Title': 'Cell Library & DTCO',
'research.item2Body': 'Open-source characterization, drive-strength enrichment, early DTCO bring-up, and aging SSTA.',
'research.item3Title': 'Architecture & Low-Power IC',
'research.item3Body': 'Agile LLM accelerators, low-power RISC-V audio cores, and self-calibrated timing circuits.',
'updates.title': 'Recent Highlights',
'updates.2027Jan': 'Two papers on standard-cell drive-strength enrichment and DTCO early digital bring-up accepted to ASP-DAC 2027.',
'updates.2026Nov': 'Macro-parameter identification and diversified Bayesian optimization paper appears at ICCAD 2026.',
'updates.2026Oct': 'Two papers on STA-guided library characterization and NBTI/HCI aging statistical signoff appear at ICSICT 2026.',
'updates.2026May': 'ZlibBoost open-source standard-cell characterization framework published in ACM TODAES.',
'updates.2024Oct': 'Agile LLM accelerator paper honored with the ICCAD 2024 Best Paper Award (Front-End).',
'publications.title': 'Publications',
'publications.filterLabel': 'Filter publications by topic',
'publications.all': 'All (11)',
'publications.ai': 'AI for EDA (5)',
'publications.cellDtco': 'Cell Library & DTCO (6)',
'publications.hardware': 'Architecture & Circuits (3)',
'publications.lowPower': 'Low-Power Design (2)',
'publications.forthcoming': 'Accepted',
'publications.invited': 'Invited Paper',
'publications.bestPaper': '★ ICCAD Best Paper Award',
'publications.zlibboostAlt': 'Figure 2 from ZlibBoost: overview of the standard-cell characterization framework',
'publications.riscvAlt': 'Figure 2 from ELEX: optimized RISC-V processor architecture for audio noise suppression',
'publications.aspdacAlt': 'Figure 1 from ASP-DAC 2025: machine-learning-assisted standard-cell library characterization framework',
'publications.iccadAlt': 'Figure 8 from ICCAD 2024: agile LLM accelerator and SoC design flow',
'publications.mlcadAlt': 'Figure 2 from MLCAD 2024: fast subcircuit identification and subgraph matching framework',
'awards.title': 'Honors & Awards',
'awards.name': 'ACM/IEEE William J. McCalla ICCAD Best Paper Award',
'awards.category': 'Front-End category, 43rd IEEE/ACM International Conference on Computer-Aided Design',
'awards.program': '[Official Program]',
'education.title': 'Alma Mater & Affiliation',
'education.zjuAlt': 'Zhejiang University emblem',
'education.zjuName': 'Zhejiang University',
'education.zjuField': 'AI for EDA, standard-cell characterization & efficient hardware',
'education.zjuMeta': 'CURRENT · HANGZHOU',
'education.hbutAlt': 'Hubei University of Technology emblem',
'education.hbutName': 'Hubei University of Technology',
'education.hbutField': 'Integrated Circuit Design and Integrated Systems',
'education.hbutMeta': 'B.ENG. · WUHAN',
'lightbox.close': 'Close [ESC]',
'footer.copyright': '© 2026 Shizhang Wang · Zhejiang University',
'footer.backToTop': 'Back to top ↑',
}),
zh: Object.freeze({
'document.title': '王诗章 | 学术主页',
'document.description': '王诗章在浙江大学从事 AI for EDA、标准单元表征与 DTCO，以及高能效处理器与加速器架构研究。',
'skip.main': '跳至主要内容',
'nav.label': '主导航',
'nav.home': '简介',
'nav.news': '近况',
'nav.publications': '论著',
'nav.awards': '荣誉',
'nav.education': '履历',
'language.label': '选择页面语言',
'language.en': 'EN',
'language.zh': '中文',
'rail.label': '章节索引',
'profile.photoAlt': '王诗章个人照片',
'profile.name': '王诗章',
'profile.affiliationLine': 'AI for EDA 与集成电路设计研究 · 浙江大学（杭州）',
'profile.linksLabel': '个人主页与学术档案',
'profile.linkHome': '个人主页 (talentdedcat.github.io)',
'profile.linkGithub': 'GitHub (@talentdedcat)',
'profile.linkOrcid': 'ORCID (0009-0005-5853-4931)',
'profile.linkDblp': 'DBLP 论文索引',
'profile.tooltipHome': '个人主页',
'profile.tooltipGithub': 'GitHub',
'profile.tooltipOrcid': 'ORCID',
'profile.tooltipDblp': 'DBLP',
'about.body1': '聚焦机器学习与电子设计自动化（EDA）在芯片设计全栈中的深度融合，涵盖基础单元库快速建模、工艺与老化变异下的统计静态时序签核、设计工具参数自动探索，以及专用高能效硬件架构。',
'about.body2': '相关工作发表于 ICCAD、ASP-DAC、MLCAD、ACM TODAES 与 IEICE Electronics Express 等国际会议与期刊，致力于推进从开源标准单元表征到敏捷加速器生成的软硬件协同方法。',
'research.label': '研究方向概览',
'research.item1Title': 'AI for EDA',
'research.item1Body': '标准单元机器学习建模、多样化贝叶斯工具参数调优与子电路图匹配识别。',
'research.item2Title': '单元库、DTCO 与签核',
'research.item2Body': '开源表征框架、驱动强度增强、不完整 PDK 早期 DTCO 启动及 NBTI/HCI 老化统计签核。',
'research.item3Title': '架构、电路与低功耗 IC',
'research.item3Body': '敏捷 LLM 硬件加速器、低功耗 RISC-V 音频降噪核心与自校准数字时间转换器。',
'updates.title': '近期动态',
'updates.2027Jan': '两篇关于标准单元驱动强度增强与不完整 PDK 下早期 DTCO 数字设计启动的论文被 ASP-DAC 2027 录用。',
'updates.2026Nov': '面向 EDA 参数调优的宏参数识别与多样化贝叶斯优化论文发表于 ICCAD 2026。',
'updates.2026Oct': '两篇关于 STA 引导选择性库表征与 NBTI/HCI 老化统计时序签核的论文发表于 ICSICT 2026。',
'updates.2026May': 'ZlibBoost 开源标准单元表征框架发表于 ACM TODAES。',
'updates.2024Oct': '敏捷 LLM 加速器论文获 ICCAD 2024 前端最佳论文奖（Best Paper Award）。',
'publications.title': '发表论著',
'publications.filterLabel': '按研究主题筛选论文',
'publications.all': '全部 (11)',
'publications.ai': 'AI for EDA (5)',
'publications.cellDtco': '单元库与 DTCO (6)',
'publications.hardware': '架构与电路 (3)',
'publications.lowPower': '低功耗设计 (2)',
'publications.forthcoming': '已录用',
'publications.invited': '邀请论文',
'publications.bestPaper': '★ ICCAD 最佳论文奖',
'publications.zlibboostAlt': 'ZlibBoost 论文原图（Figure 2）：标准单元表征框架总体架构',
'publications.riscvAlt': 'ELEX 论文原图（Figure 2）：面向音频降噪优化的 RISC-V 处理器架构',
'publications.aspdacAlt': 'ASP-DAC 2025 论文原图（Figure 1）：机器学习辅助标准单元库表征框架',
'publications.iccadAlt': 'ICCAD 2024 论文原图（Figure 8）：敏捷 LLM 加速器与 SoC 设计流程',
'publications.mlcadAlt': 'MLCAD 2024 论文原图（Figure 2）：快速子电路识别与子图匹配框架',
'awards.title': '荣誉与奖励',
'awards.name': 'ACM/IEEE William J. McCalla ICCAD 最佳论文奖',
'awards.category': 'Front-End 类别，第 43 届 IEEE/ACM 国际计算机辅助设计会议',
'awards.program': '[官方日程]',
'education.title': '教育与工作履历',
'education.zjuAlt': '浙江大学校徽',
'education.zjuName': '浙江大学',
'education.zjuField': 'AI for EDA、标准单元库表征与高能效硬件系统',
'education.zjuMeta': '当前单位 · 杭州',
'education.hbutAlt': '湖北工业大学校徽',
'education.hbutName': '湖北工业大学',
'education.hbutField': '集成电路设计与集成系统',
'education.hbutMeta': '工学学士 · 武汉',
'lightbox.close': '关闭 [ESC]',
'footer.copyright': '© 2026 王诗章 · 浙江大学',
'footer.backToTop': '返回顶部 ↑',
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
for (const element of document.querySelectorAll('[data-i18n-tooltip]')) {
element.setAttribute(
'data-tooltip',
getTranslation(selected, element.dataset.i18nTooltip),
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
function setUpLanguage(document, storage, onLanguageChange) {
let selected = applyLanguage(document, getStoredLanguage(storage));
for (const button of document.querySelectorAll(
'.language-switch [data-language]',
)) {
button.addEventListener('click', () => {
selected = applyLanguage(document, button.dataset.language);
storeLanguage(storage, selected);
if (typeof onLanguageChange === 'function') onLanguageChange();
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
function setUpFilters(document, records, onLayoutChange, pinSection) {
const buttons = [...document.querySelectorAll('[data-filter]')];
const ledgerTriggers = [...document.querySelectorAll('[data-jump-filter]')];
const articles = [...document.querySelectorAll('[data-publication-id]')];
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
if (typeof onLayoutChange === 'function') onLayoutChange();
};
for (const button of buttons) {
button.addEventListener('click', () => applyFilter(button.dataset.filter));
}
const publicationsSection = document.getElementById('publications');
for (const trigger of ledgerTriggers) {
trigger.addEventListener('click', () => {
if (typeof pinSection === 'function') pinSection('publications');
applyFilter(trigger.dataset.jumpFilter);
publicationsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
}
}
function setUpFigureLightbox(document) {
const dialog = document.getElementById('figure-lightbox');
if (!dialog || typeof dialog.showModal !== 'function') return;
const previewImg = dialog.querySelector('img');
const captionText = dialog.querySelector('.lightbox-title');
const closeBtn = dialog.querySelector('.lightbox-close');
if (!previewImg || !captionText || !closeBtn) return;
const openFigure = (figure) => {
const img = figure.querySelector('img');
if (!img) return;
previewImg.src = img.src;
previewImg.alt = img.alt;
captionText.textContent = img.alt;
dialog.showModal();
};
for (const figure of document.querySelectorAll('.publication-figure')) {
figure.addEventListener('click', () => openFigure(figure));
figure.addEventListener('keydown', (event) => {
if (event.key === 'Enter' || event.key === ' ') {
event.preventDefault();
openFigure(figure);
}
});
}
closeBtn.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
if (event.target === dialog) dialog.close();
});
}
function setUpNavigationAndProgress(document) {
const topNavLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const railLinks = [...document.querySelectorAll('.rail-index a[href^="#"]')];
const allNavLinks = [...topNavLinks, ...railLinks];
const sectionIds = [];
for (const link of railLinks.length > 0 ? railLinks : topNavLinks) {
const id = link.getAttribute('href').slice(1);
if (id && !sectionIds.includes(id) && document.getElementById(id)) {
sectionIds.push(id);
}
}
const sections = sectionIds.map((id) => document.getElementById(id));
const railList = document.querySelector('.rail-index');
const railItems = railLinks.map((link) => link.closest('li') || link);
let pinnedId = null;
let pinnedUntilMs = 0;
let lastSettledScrollY = 0;
const updateNavigationState = () => {
if (sections.length === 0) return;
const viewportH = Math.max(320, global.innerHeight || 800);
const scrollY = Math.max(0, global.scrollY || 0);
const docHeight = Math.max(
viewportH,
document.documentElement.scrollHeight || viewportH,
);
const maxScroll = Math.max(0, docHeight - viewportH);
const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
if (pinnedId && nowMs >= pinnedUntilMs && Math.abs(scrollY - lastSettledScrollY) > 14) {
pinnedId = null;
}
let activeIdx = 0;
if (pinnedId) {
const idx = sectionIds.indexOf(pinnedId);
if (idx !== -1) activeIdx = idx;
if (nowMs < pinnedUntilMs) lastSettledScrollY = scrollY;
} else if (maxScroll <= 4 || scrollY <= 6) {
activeIdx = 0;
} else if (scrollY >= maxScroll - 8) {
activeIdx = sections.length - 1;
} else {
const tops = sections.map((sec) => sec.getBoundingClientRect().top + scrollY);
const scrollRatio = scrollY / maxScroll;
const tailSweep = Math.max(0, (scrollRatio - 0.72) / 0.28);
const probeY = scrollY + 74 + viewportH * (0.18 + tailSweep * 0.56);
for (let i = 0; i < tops.length; i += 1) {
if (probeY >= tops[i]) {
activeIdx = i;
} else {
break;
}
}
}
const activeId = sectionIds[activeIdx];
for (const link of allNavLinks) {
if (link.getAttribute('href') === `#${activeId}`) {
link.setAttribute('aria-current', 'location');
} else {
link.removeAttribute('aria-current');
}
}
if (railList && railItems.length === sections.length) {
const activeItem = railItems[activeIdx];
const centerY = activeItem
? activeItem.offsetTop + activeItem.offsetHeight * 0.5
: 16;
railList.style.setProperty('--rail-fill', `${centerY.toFixed(1)}px`);
railList.style.setProperty('--rail-dot-y', `${centerY.toFixed(1)}px`);
}
};
const pinSection = (id) => {
if (!sectionIds.includes(id)) return;
const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
pinnedId = id;
pinnedUntilMs = nowMs + 950;
lastSettledScrollY = global.scrollY || 0;
updateNavigationState();
};
const releasePin = () => {
if (pinnedId) {
pinnedId = null;
updateNavigationState();
}
};
for (const anchor of document.querySelectorAll('a[href^="#"]')) {
anchor.addEventListener('click', () => {
const rawId = anchor.getAttribute('href').slice(1);
const targetId = rawId === 'main-content' ? 'about' : rawId;
pinSection(targetId);
});
}
global.addEventListener('wheel', releasePin, { passive: true });
global.addEventListener('touchmove', releasePin, { passive: true });
global.addEventListener('keydown', (event) => {
if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
releasePin();
}
});
global.addEventListener('scroll', updateNavigationState, { passive: true });
global.addEventListener('resize', updateNavigationState, { passive: true });
updateNavigationState();
const revealItems = [...document.querySelectorAll('.reveal-block')];
if (typeof global.IntersectionObserver === 'function' && revealItems.length > 0) {
const revealObserver = new global.IntersectionObserver(
(entries) => {
for (const entry of entries) {
if (entry.isIntersecting) {
entry.target.classList.add('is-visible');
revealObserver.unobserve(entry.target);
}
}
},
{ rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
);
for (const item of revealItems) revealObserver.observe(item);
} else {
for (const item of revealItems) item.classList.add('is-visible');
}
return { pinSection, updateNavigationState };
}
function computeSwellEnvelope(progress) {
if (progress <= 0 || progress >= 1) return 0;
const fadeIn = progress < 0.24
? 0.5 - 0.5 * Math.cos((progress / 0.24) * Math.PI)
: 1;
const fadeOut = Math.pow(1 - progress, 1.9);
return fadeIn * fadeOut;
}
function smoothViscousFlow(currentFlow, targetFlow, ease = 0.04, decay = 0.962) {
const nextTarget = targetFlow * decay;
const nextCurrent = currentFlow + (nextTarget - currentFlow) * ease;
return {
current: Math.abs(nextCurrent) < 0.004 ? 0 : nextCurrent,
target: Math.abs(nextTarget) < 0.004 ? 0 : nextTarget,
};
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
let width = 0;
let height = 0;
let dpr = 1;
const swells = [];
const ribbonPoints = [];
const waterMotes = [];
let pointerGoal = null;
let pointerSmooth = null;
let lastWakeStamp = 0;
let flowTarget = 0;
let flowCurrent = 0;
let flowPhase = 0;
let flowOffset = 0;
let lastScrollY = global.scrollY || 0;
let rafId = 0;
let lastFrameMs = 0;
function resizeCanvas() {
width = Math.max(320, global.innerWidth || 1024);
height = Math.max(320, global.innerHeight || 768);
dpr = Math.min(global.devicePixelRatio || 1, 2);
canvas.width = Math.round(width * dpr);
canvas.height = Math.round(height * dpr);
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
waterMotes.length = 0;
const moteCount = Math.min(22, Math.max(10, Math.round(width / 72)));
for (let i = 0; i < moteCount; i += 1) {
waterMotes.push({
x: Math.random() * width,
y: Math.random() * height,
r: 18 + Math.random() * 34,
seed: Math.random() * Math.PI * 2,
alpha: 0.035 + Math.random() * 0.045,
});
}
}
function wakeLoop() {
if (!rafId && !document.hidden) {
lastFrameMs = 0;
rafId = global.requestAnimationFrame(stepWater);
}
}
function spawnSwell(x, y, options) {
if (swells.length >= 28) swells.shift();
swells.push({
x,
y,
minR: options.minR,
maxR: options.maxR,
duration: options.duration,
delay: options.delay || 0,
elapsed: 0,
peakAlpha: options.peakAlpha,
bandRatio: options.bandRatio,
});
}
function updateAndDrawPointerRibbon(nowMs, dtMs) {
for (let i = ribbonPoints.length - 1; i >= 0; i -= 1) {
ribbonPoints[i].age += dtMs;
if (ribbonPoints[i].age > 1550) {
ribbonPoints.splice(i, 1);
}
}
if (pointerGoal) {
if (!pointerSmooth) {
pointerSmooth = { x: pointerGoal.x, y: pointerGoal.y };
} else {
const dx = pointerGoal.x - pointerSmooth.x;
const dy = pointerGoal.y - pointerSmooth.y;
const dist = Math.hypot(dx, dy);
pointerSmooth.x += dx * 0.068;
pointerSmooth.y += dy * 0.068;
if (dist > 2.2) {
const lastPt = ribbonPoints[ribbonPoints.length - 1];
if (!lastPt || Math.hypot(pointerSmooth.x - lastPt.x, pointerSmooth.y - lastPt.y) > 5) {
ribbonPoints.push({ x: pointerSmooth.x, y: pointerSmooth.y, age: 0 });
}
}
if (dist > 3.2 && nowMs - lastWakeStamp >= 110) {
lastWakeStamp = nowMs;
const gentleAlpha = Math.min(0.11, 0.055 + dist * 0.00022);
spawnSwell(pointerSmooth.x, pointerSmooth.y, {
minR: 22,
maxR: 145,
duration: 3900,
peakAlpha: gentleAlpha,
bandRatio: 0.46,
});
}
}
}
if (ribbonPoints.length >= 3) {
ctx.save();
ctx.lineCap = 'round';
ctx.lineJoin = 'round';
for (let i = 1; i < ribbonPoints.length - 1; i += 1) {
const prev = ribbonPoints[i - 1];
const curr = ribbonPoints[i];
const next = ribbonPoints[i + 1];
const life = Math.max(0, 1 - curr.age / 1550);
const smoothLife = life * life * (3 - 2 * life);
if (smoothLife < 0.02) continue;
const mx0 = (prev.x + curr.x) * 0.5;
const my0 = (prev.y + curr.y) * 0.5;
const mx1 = (curr.x + next.x) * 0.5;
const my1 = (curr.y + next.y) * 0.5;
ctx.beginPath();
ctx.moveTo(mx0, my0);
ctx.quadraticCurveTo(curr.x, curr.y, mx1, my1);
ctx.strokeStyle = `rgba(74, 146, 182, ${(smoothLife * 0.065).toFixed(4)})`;
ctx.lineWidth = 6 + (1 - smoothLife) * 26;
ctx.stroke();
ctx.beginPath();
ctx.moveTo(mx0, my0);
ctx.quadraticCurveTo(curr.x, curr.y, mx1, my1);
ctx.strokeStyle = `rgba(255, 255, 255, ${(smoothLife * 0.14).toFixed(4)})`;
ctx.lineWidth = 2 + (1 - smoothLife) * 8;
ctx.stroke();
}
ctx.restore();
}
}
function drawSoftSwells(dtMs) {
for (let i = swells.length - 1; i >= 0; i -= 1) {
const s = swells[i];
if (s.delay > 0) {
s.delay -= dtMs;
continue;
}
s.elapsed += dtMs;
const t = s.elapsed / s.duration;
if (t >= 1) {
swells.splice(i, 1);
continue;
}
const eased = 1 - Math.pow(1 - t, 2.65);
const radius = s.minR + (s.maxR - s.minR) * eased;
const env = computeSwellEnvelope(t);
const alpha = s.peakAlpha * env;
if (alpha < 0.002) continue;
const halfBand = Math.max(30, radius * s.bandRatio);
const innerR = Math.max(0, radius - halfBand);
const outerR = radius + halfBand * 0.82;
const grad = ctx.createRadialGradient(
s.x,
s.y,
innerR,
s.x,
s.y,
outerR,
);
grad.addColorStop(0, 'rgba(68, 138, 174, 0)');
grad.addColorStop(0.36, `rgba(68, 138, 174, ${(alpha * 0.58).toFixed(4)})`);
grad.addColorStop(0.56, `rgba(255, 255, 255, ${(alpha * 1.15).toFixed(4)})`);
grad.addColorStop(0.78, `rgba(98, 166, 198, ${(alpha * 0.42).toFixed(4)})`);
grad.addColorStop(1, 'rgba(98, 166, 198, 0)');
ctx.fillStyle = grad;
ctx.beginPath();
ctx.arc(s.x, s.y, outerR, 0, Math.PI * 2);
ctx.fill();
}
}
function drawGentleScrollCurrent(dtMs) {
const flowState = smoothViscousFlow(flowCurrent, flowTarget, 0.04, 0.962);
flowCurrent = flowState.current;
flowTarget = flowState.target;
const strength = Math.min(1, Math.abs(flowCurrent) / 8.5);
if (strength < 0.008) return;
const dtSec = dtMs * 0.001;
flowPhase += dtSec * (0.7 + strength * 0.65);
flowOffset -= flowCurrent * dtSec * 24;
for (const s of swells) s.y -= flowCurrent * dtSec * 15;
for (const pt of ribbonPoints) pt.y -= flowCurrent * dtSec * 15;
ctx.save();
const horizonCount = 4;
for (let i = 0; i < horizonCount; i += 1) {
const span = height + 240;
const rawY = ((height * (i + 0.45)) / horizonCount + flowOffset * (0.68 + i * 0.16)) % span;
const centerY = (rawY < 0 ? rawY + span : rawY) - 120;
const bandHalf = 64 + i * 16;
const alpha = (0.042 + strength * 0.068) * (1 - i * 0.15);
const grad = ctx.createLinearGradient(0, centerY - bandHalf, 0, centerY + bandHalf);
grad.addColorStop(0, 'rgba(72, 144, 180, 0)');
grad.addColorStop(0.44, `rgba(72, 144, 180, ${(alpha * 0.65).toFixed(4)})`);
grad.addColorStop(0.58, `rgba(255, 255, 255, ${(alpha * 1.15).toFixed(4)})`);
grad.addColorStop(1, 'rgba(92, 162, 196, 0)');
ctx.beginPath();
const stepX = 44;
for (let x = 0; x <= width + stepX; x += stepX) {
const wave =
Math.sin(x * 0.0038 + flowPhase + i * 1.7) * (14 + strength * 18) +
Math.cos(x * 0.0019 - flowPhase * 0.65 + i) * 9;
const py = centerY + wave - bandHalf;
if (x === 0) ctx.moveTo(x, py);
else ctx.lineTo(x, py);
}
for (let x = width + stepX; x >= 0; x -= stepX) {
const wave =
Math.sin(x * 0.0038 + flowPhase + i * 1.7) * (14 + strength * 18) +
Math.cos(x * 0.0019 - flowPhase * 0.65 + i) * 9;
ctx.lineTo(x, centerY + wave + bandHalf);
}
ctx.closePath();
ctx.fillStyle = grad;
ctx.fill();
}
for (const mote of waterMotes) {
mote.y -= flowCurrent * dtSec * 28;
mote.x += Math.sin(flowPhase + mote.seed) * 0.35;
if (mote.y < -mote.r * 2) mote.y = height + mote.r * 2;
if (mote.y > height + mote.r * 2) mote.y = -mote.r * 2;
const mAlpha = mote.alpha * strength;
const mg = ctx.createRadialGradient(mote.x, mote.y, 0, mote.x, mote.y, mote.r);
mg.addColorStop(0, `rgba(255, 255, 255, ${(mAlpha * 1.4).toFixed(4)})`);
mg.addColorStop(0.5, `rgba(88, 158, 192, ${(mAlpha * 0.65).toFixed(4)})`);
mg.addColorStop(1, 'rgba(88, 158, 192, 0)');
ctx.fillStyle = mg;
ctx.beginPath();
ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
ctx.fill();
}
ctx.restore();
}
function stepWater(nowMs) {
rafId = 0;
const dtMs = lastFrameMs ? Math.min(40, Math.max(8, nowMs - lastFrameMs)) : 16.67;
lastFrameMs = nowMs;
ctx.clearRect(0, 0, width, height);
drawGentleScrollCurrent(dtMs);
updateAndDrawPointerRibbon(nowMs, dtMs);
drawSoftSwells(dtMs);
const pointerLag = pointerGoal && pointerSmooth
? Math.hypot(pointerGoal.x - pointerSmooth.x, pointerGoal.y - pointerSmooth.y)
: 0;
if (
swells.length > 0 ||
ribbonPoints.length > 0 ||
Math.abs(flowCurrent) >= 0.008 ||
Math.abs(flowTarget) >= 0.008 ||
pointerLag > 2.5
) {
rafId = global.requestAnimationFrame(stepWater);
}
}
resizeCanvas();
global.addEventListener('resize', () => {
resizeCanvas();
wakeLoop();
}, { passive: true });
const clickableSelector = 'a[href], button:not(:disabled), .publication-figure, .publication';
let lastHoveredClickable = null;
let lastHoverRippleMs = 0;
global.addEventListener('pointermove', (event) => {
pointerGoal = { x: event.clientX, y: event.clientY };
if (!pointerSmooth) {
pointerSmooth = { x: event.clientX, y: event.clientY };
}
const sheenCard = event.target && typeof event.target.closest === 'function'
? event.target.closest('.ledger-cell, .publication')
: null;
if (sheenCard && typeof sheenCard.getBoundingClientRect === 'function') {
const rect = sheenCard.getBoundingClientRect();
sheenCard.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
sheenCard.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
}
const clickable = event.target && typeof event.target.closest === 'function'
? event.target.closest(clickableSelector)
: null;
if (clickable !== lastHoveredClickable) {
lastHoveredClickable = clickable;
const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
if (clickable && now - lastHoverRippleMs >= 160) {
lastHoverRippleMs = now;
spawnSwell(event.clientX, event.clientY, {
minR: 12,
maxR: 128,
duration: 3400,
delay: 0,
peakAlpha: 0.095,
bandRatio: 0.44,
});
}
}
wakeLoop();
}, { passive: true });
global.addEventListener('pointerdown', (event) => {
const x = event.clientX;
const y = event.clientY;
spawnSwell(x, y, {
minR: 18,
maxR: 235,
duration: 4300,
delay: 0,
peakAlpha: 0.145,
bandRatio: 0.34,
});
spawnSwell(x, y, {
minR: 14,
maxR: 175,
duration: 4500,
delay: 280,
peakAlpha: 0.105,
bandRatio: 0.38,
});
spawnSwell(x, y, {
minR: 10,
maxR: 118,
duration: 4600,
delay: 560,
peakAlpha: 0.075,
bandRatio: 0.44,
});
wakeLoop();
}, { passive: true });
global.addEventListener('scroll', () => {
const currentY = global.scrollY || 0;
const rawDelta = currentY - lastScrollY;
lastScrollY = currentY;
if (rawDelta === 0) return;
const softInput = Math.max(-22, Math.min(22, rawDelta * 0.22));
flowTarget = Math.max(-11, Math.min(11, flowTarget * 0.78 + softInput * 0.36));
wakeLoop();
}, { passive: true });
document.addEventListener('visibilitychange', () => {
if (document.hidden && rafId) {
global.cancelAnimationFrame(rafId);
rafId = 0;
} else if (!document.hidden && (swells.length > 0 || Math.abs(flowCurrent) >= 0.008)) {
wakeLoop();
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
const navController = setUpNavigationAndProgress(document);
setUpLanguage(document, storage, navController?.updateNavigationState);
if (hasValidPublicationData(global.PUBLICATIONS)) {
setUpFilters(
document,
global.PUBLICATIONS,
navController?.updateNavigationState,
navController?.pinSection,
);
}
setUpFigureLightbox(document);
setUpWaterEffects(document);
}
const api = Object.freeze({
computeSwellEnvelope,
filterPublications,
formatPublicationCount,
getStoredLanguage,
getTranslation,
normalizeLanguage,
smoothViscousFlow,
sortPublications,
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
