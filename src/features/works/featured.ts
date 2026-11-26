/** 置頂作品：文字照 Bolas 定稿的原型第 15 版，不要改寫。 */

export interface WorkLink {
  label: string;
  href: string;
}

export type FeaturedMedia =
  | { kind: 'image'; src: string; alt: string; width: number; height: number; position?: string; stamp?: string }
  | { kind: 'video'; src: string; poster: string; label: string; width: number; height: number }
  | { kind: 'saytype' }
  | { kind: 'usage' };

export interface FeaturedWork {
  title: string;
  tags: string;
  body: string;
  /** 版面格位，對應 FeaturedWorks.astro 的 .c-a～.c-f */
  slot: 'c-a' | 'c-b' | 'c-c' | 'c-d';
  media: FeaturedMedia;
  /** 第一個連結會覆蓋整張卡片 */
  links: WorkLink[];
}

export const featuredWorks: FeaturedWork[] = [
  {
    title: 'Nextline',
    tags: '2026 · React · Cloudflare · MCP',
    body: '原本我的任務管理系統是用付費的服務，後來自己做一套來取代付費方案。看板上分清楚哪些事是我做、哪些交給 AI，每次開工都知道這張票是從哪來的。從規劃、開發，再到實際上線使用大約兩天，現在已開源。',
    slot: 'c-a',
    media: { kind: 'image', src: '/shots/nextline.jpg', alt: 'Nextline 看板畫面：Todo、In Progress、待驗收、Done 四欄', width: 1600, height: 1000 },
    links: [
      { label: '官網 ↗', href: 'https://bolaslien.github.io/nextline/' },
      { label: 'GitHub ↗', href: 'https://github.com/BolasLien/nextline' },
    ],
  },
  {
    title: '多語言打字遊戲',
    tags: '2026 · TypeScript · Durable Objects',
    body: '原本只是想練習輸入法，後來延伸成打字遊戲：中文、日文、英文的字塊從上面落下，打對就消掉，可以 2～4 人同房即時比賽。',
    slot: 'c-b',
    media: { kind: 'video', src: '/shots/typing.mp4', poster: '/shots/typing-poster.jpg', label: '多語言打字遊戲的遊玩畫面：中日英字塊落下，輸入答案後消掉', width: 1280, height: 800 },
    links: [],
  },
  {
    title: 'Gem TD',
    tags: '2026 · 3D 網頁 · 可試玩',
    body: '因為太喜歡 Warcraft 3 的寶石 TD，忍不住拿來用 AI 重做，每次只是想測一個功能，最後都會默默把整個關卡打完。可是開發過程 AI 總是需要我持續介入，才能把視覺品質拉起來。這個專案占用了很多精力跟時間，我決定先到此為止，留餘裕去做其他事情。',
    slot: 'c-c',
    media: { kind: 'image', src: '/shots/gemtd.jpg', alt: 'Gem TD 3D 網頁版的遊玩畫面：寶石塔沿著路線攻擊來襲的怪物', width: 1600, height: 1000, stamp: 'RETIRED' },
    links: [
      { label: '試玩 ↗', href: 'https://gem-td.bolaslien.com/?3d' },
      { label: '開發過程 ↗', href: 'https://www.facebook.com/permalink.php?story_fbid=pfbid094ieZW3xYPsznkR5BN6RbF3H62BtbAJFtFTgmoB1pu9jepbEUopTygpFssVi16uMl&id=61589776693252' },
      { label: '開發終止日誌 ↗', href: 'https://www.facebook.com/permalink.php?story_fbid=pfbid02BJvhHt54YHFRTh2xrX1A2XPDC1vYqZKzpMDitxixZJ8gaowi2BwAtSofaJD4NMJWl&id=61589776693252' },
    ],
  },
  {
    title: 'SayType',
    tags: '2026 · Swift · Whisper · 介面示意',
    body: '按住快捷鍵說話，本機辨識後整理成通順的文字，貼到游標位置。我每天都在用它寫東西。',
    slot: 'c-d',
    media: { kind: 'saytype' },
    links: [],
  },
  {
    title: 'Agent Usage',
    tags: '2026 · Swift · macOS · 介面示意',
    body: '選單列同時看 Claude Code 和 Codex 的用量，額度快用完前就知道。',
    slot: 'c-a',
    media: { kind: 'usage' },
    links: [],
  },
  {
    title: 'ScanChat',
    tags: '2026 · WebRTC P2P · Cloudflare · 可試用',
    body: '電腦開網頁、手機掃 QR Code，兩台裝置就能像聊天視窗一樣直接互傳文字和照片。點對點加密直連不經過伺服器存檔，免安裝、免登入，關掉分頁就清空。',
    slot: 'c-b',
    media: {
      kind: 'image',
      src: '/shots/scanchat.jpg',
      alt: 'ScanChat 官網首屏：掃描 QR Code，兩台裝置直接互傳文字和圖片',
      width: 1440,
      height: 900,
      position: 'center',
    },
    links: [
      { label: '線上使用 ↗', href: 'https://scanchat.bolaslien.com' },
      { label: 'GitHub ↗', href: 'https://github.com/BolasLien/clipboard-share' },
    ],
  },
];
