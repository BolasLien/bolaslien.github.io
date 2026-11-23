/** 經歷與自我介紹：文字照 Bolas 定稿的原型第 15 版，不要改寫。 */

export interface Job {
  when: string;
  title: string;
  company: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    when: '2025.07 — 2026.09', title: '資深前端工程師', company: '點點印 TinTint',
    points: [
      '接手重構 Next.js 後台，build 30 秒→約 10 秒、升級到 Next.js 16',
      '導入 TanStack Query，建 Design Token',
      'GitLab CI/CD＋Docker 部署到 GCP',
      '導入 Playwright、遷移 TypeScript、優化產品編輯器的前端架構',
      '導入 AI 開發流程：建前端 AI agent 工作流程，讓同事照團隊規範產生程式碼、除錯、做 Code Review，並經常分享 AI 使用技巧與心得',
      '帶團隊建立會議、Daily、看板的工作節奏',
    ],
  },
  {
    when: '2023.03 — 2025.03', title: '資深軟體工程師', company: 'PChome',
    points: [
      '主導 CMS／SCM 架構，建內容管理、行銷受眾管理、商品管理三套後台',
      '制定前端架構與規範，導入 React＋TypeScript、Zustand、Zod、TanStack Query、React Hook Form',
      '設計 monorepo 與 CI/CD，執行時間 4 分 20 秒 → 1 分 40 秒',
      '導入 Cypress、Vitest 自動化測試',
      '擔任前端 Lead，跟 10 人以上跨職能團隊合作；導入 Scrum 與 Code Review',
      '帶新人，分享技術文章與 AI 工具經驗',
    ],
  },
  {
    when: '2020.09 — 2023.02', title: '前端工程師', company: '露天市集',
    points: [
      '用 Vue、Vuex、Less 開發維護電商功能',
      '升級 Vue／Vuex 重構購物車，加快頁面載入',
      '導入 Cypress 測試購物車',
      '優化 Webpack，編譯時間少 60%、JS 檔案小 30%',
      '推動 SVN 換到 Git，開發環境硬碟空間省 10 倍',
      '帶 2 位 Junior 前端',
    ],
  },
  {
    when: '2017.05 — 2019.06', title: '資深產品經理', company: '維亞娛樂',
    points: ['帶 15 人以上跨職能團隊（3D、VFX、軟硬體、音效），做了 6 款 VR 遊戲，用在遊樂園、VR 體驗館和遊戲機台'],
  },
  {
    when: '2015.10 — 2017.04', title: '遊戲執行製作人、研發工程師', company: '奧可森',
    points: ['開發手機遊戲《Galaxy Reavers》：需求、時程、美術外包協調', '用 Unity3D 降低特效 Draw Calls，讓手機玩起來順'],
  },
  {
    when: '2015.02 — 2015.09', title: '遊戲研發工程師', company: '咕咕',
    points: ['主導手機遊戲開發（Unity3D、C#）'],
  },
  {
    when: '2013.09 — 2015.01', title: '遊戲研發工程師', company: '弘煜科技',
    points: ['開發網頁和手機遊戲，參與數值與關卡設計'],
  },
];

export interface AboutItem {
  heading: string;
  body: string;
  link?: { label: string; href: string };
}

export const about: AboutItem[] = [
  { heading: '🔧 FRONTEND ENGINEER', body: '我擅長用 React 與 Vue 打造可維護、具擴展性的 UI。無論是 Monorepo、CI/CD、自動化測試還是團隊開發流程，我都有實戰經驗。寫程式對我來說不只是完成任務，更是讓團隊好好合作的設計練習。' },
  { heading: '🤝 TEAMWORKER', body: '我相信好的團隊比個人強太多，協作力才是長期產出的核心。我習慣用 code review、pair programming、文件與 daily 協助隊友對齊、共創節奏。能看到大家一起解決難題、一起成長，就是我選擇寫程式的原因之一。' },
  { heading: '🍳 COOKER', body: '料理讓我重新連結身體，也練習跟情緒好好相處。我享受從備料、起鍋、調味到收拾的完整流程，就像開發一個功能一樣有層次。也許無法天天做菜，但我記得每一次美味都是一次驚喜！' },
  { heading: '🤖 AI BUILDER', body: '現在我每天跟 Claude Code、Codex 一起工作：我制定目標，讓 Agent 動手。當我睡覺的時候，Agent 也持續工作。我也在做一對一陪跑，陪學生用 AI 解決自己工作上的問題。', link: { label: 'bolaslien.com ↗', href: 'https://bolaslien.com' } },
];
