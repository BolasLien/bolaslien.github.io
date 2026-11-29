/** 全部作品列表：文字照 Bolas 定稿的原型第 15 版，不要改寫。 */

export type ProjectKind = 'own' | 'job';

export interface Project {
  year: string;
  title: string;
  note?: string;
  /** 在專案裡的角色標籤 */
  role?: string;
  kind: ProjectKind;
  /** 列在說明下方的連結，各自可點；這種列本身不是連結。preview 是滑過該連結時跟著游標的預覽圖 */
  links?: { label: string; href: string; preview?: string }[];
}

export const kindLabel: Record<ProjectKind, string> = {
  own: '個人專案',
  job: '公司專案',
};

export const projects: Project[] = [
  { year: '2026', title: 'small-pos', note: '朋友擺市集得背價格、用備忘錄記帳，做了一個手機 POS', kind: 'own', links: [
    { label: 'Demo ↗', href: 'https://bolaslien.github.io/small-pos/' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/small-pos' },
  ] },
  { year: '2026', title: '番茄鐘 Vue 3', note: '五年前的 Vue 2 專案，用 AI 幾小時遷移完', kind: 'own', links: [
    { label: 'Demo ↗', href: 'https://bolaslien.github.io/pomodoro/' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/pomodoro' },
  ] },
  { year: '2026', title: 'claude-code-status-line', note: 'Claude Code 的狀態列', kind: 'own', links: [
    { label: 'Github ↗', href: 'https://github.com/BolasLien/claude-code-status-line' },
  ] },
  { year: '2026', title: 'skills', note: '我自己每天在用的 AI Skills', kind: 'own', links: [
    { label: 'Github ↗', href: 'https://github.com/BolasLien/skills' },
  ] },
  { year: '2026', title: '點點印 主題募集', note: '一個人做完活動頁前台：登入、投稿、留言', kind: 'job' },
  { year: '2025', title: 'USphere', note: '社群平台，負責後端與 API', kind: 'own', links: [
    { label: 'Github ↗', href: 'https://github.com/BolasLien/usphere-backend' },
  ] },
  { year: '2023', title: 'PChome 內部系統', role: '前端 Lead', note: '內容、行銷受眾、商品三套後台的前端架構', kind: 'job' },
  { year: '2022', title: '露天市集 購物車', note: '重構、導入 Cypress、編譯時間縮短 60%', kind: 'job' },
  { year: '2021', title: '露天 從 SVN 換到 Git', note: '寫流程文件、分階段推廣，兩個月全公司轉完，改用 CI/CD 部署，硬碟空間省 10 倍', kind: 'job' },
  { year: '2021', title: '技術部落格', note: '寫前端與工作心得，現在用 Astro', kind: 'own', links: [
    { label: '網站 ↗', href: 'https://bolaslien.github.io/blog/' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/blog' },
  ] },
  { year: '2020', title: '抽卡小遊戲', note: '只用 CSS 做的抽卡動畫', kind: 'own', links: [
    { label: 'Demo ↗', href: 'https://bolaslien.github.io/css-card-game/', preview: '/shots/cardgame.jpg' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/css-card-game' },
  ] },
  { year: '2020', title: '小閣樓甜點電商', note: '職訓專題，一個人做前台、後台、API 三個 repo', kind: 'own', links: [
    { label: '前台 ↗', href: 'https://bolaslien.github.io/miniAttic-front-app/' },
    { label: '後台 ↗', href: 'https://bolaslien.github.io/miniAttic-back-app/' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/miniAttic-api-server' },
  ] },
  { year: '2020', title: '打殭屍遊戲', note: 'jQuery 做的關卡、分數、排行榜', kind: 'own', links: [
    { label: 'Demo ↗', href: 'https://bolaslien.github.io/zombie-game/' },
    { label: 'Github ↗', href: 'https://github.com/BolasLien/zombie-game' },
  ] },
  { year: '2020', title: '拜啵 Line 機器人', note: '查聖經經文的 Line 機器人', kind: 'own', links: [
    { label: 'Github ↗', href: 'https://github.com/BolasLien/line-bible-bot' },
  ] },
  { year: '2018', title: 'Double Tap', role: '專案負責人', note: 'VR 遊戲，給遊戲機台', kind: 'job' },
  { year: '2017–2019', title: '白色懼塔 Horror Hospital', role: '專案負責人', note: 'VR 遊戲，給義大遊樂世界', kind: 'job' },
  { year: '2017–2019', title: '卷之守護者 Super Ninja', role: '專案負責人', note: 'VR 遊戲，給 VR 體驗館', kind: 'job' },
  { year: '2017–2019', title: '怪怪屋 Mystery House', role: '專案負責人', note: 'VR 遊戲', kind: 'job' },
  { year: '2017–2019', title: '瘋狂維京人 Viking Craft', role: '專案負責人', note: 'VR 遊戲', kind: 'job' },
  { year: '2016', title: 'Galaxy Reavers 銀河掠奪者', role: '專案負責人', note: '手機遊戲，執行製作與 Unity 效能優化', kind: 'job' },
  { year: '2015', title: '世界2 The World II', kind: 'job' },
  { year: '2015', title: 'Project PW', kind: 'job' },
  { year: '2014', title: '無限のジグラット', note: '網頁遊戲，做 UI 系統', kind: 'job' },
  { year: '2013', title: '仙姬幻想', role: '專案負責人', note: '網頁遊戲，關卡與系統設計', kind: 'job' },
];
