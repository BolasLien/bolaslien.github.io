# Bolas Lien 作品集

https://bolaslien.github.io/ 的原始碼，用 Astro 建置。

```sh
npm ci
npm run dev      # http://localhost:4321
npm run check    # astro check
npm run build    # 產出 dist/
```

- 內容（作品、經歷、自我介紹）在 `src/features/*/` 的 `.ts` 檔，元件與樣式放在同一個資料夾。
- 圖片與影片在 `public/shots/`。
- 推到 `master` 後由 `.github/workflows/deploy.yml` 建置並發布；repo Settings → Pages 的 Source 要設成「GitHub Actions」。
- `/blog`、`/pomodoro`、`/nextline` 等子路徑是其他 repo 的 GitHub Pages，不在這裡。
