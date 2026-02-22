## Context

從零建立 VGC 數據平台。目前專案只有 `package.json` 和 `shadcn-vue` 依賴，尚無 Nuxt 專案結構。後端 rotom-dex API 提供寶可夢基本資料（對齊 `service.PokemonFormDTO`），VGC 統計數據尚未就緒。設計文件已於 `docs/plans/2026-02-07-vgc-dashboard-design.md` 完成。

## Goals / Non-Goals

**Goals:**

- 建立可運行的 Nuxt 4 專案，含 shadcn-vue + Tailwind + i18n + color-mode
- 建立 dashboard 版型（側邊欄 + 頂部列）
- 實作使用率排行、寶可夢詳情、隊伍分析、隊伍建構器四大頁面
- 串接 rotom-dex API，VGC 數據用 mock data 替代
- 支援中/英/日即時切換與深色/亮色模式

**Non-Goals:**

- 使用者認證/帳號系統
- VGC 數據的爬取或計算邏輯
- 後端 API 的開發或修改
- SEO 優化（後續迭代）
- 行動端 App

## Decisions

### 1. UI 組件庫：shadcn-vue（非 PrimeVue）

此專案使用 shadcn-vue，雖然 CLAUDE.md 全域規範指定 PrimeVue，但此專案有明確需求使用 shadcn-vue。shadcn-vue 提供 copy-paste 模式，組件可完全客製化，搭配 Tailwind 更靈活。

### 2. 狀態管理：`useState` composable 優先，必要時 Pinia

賽季選擇器等全域狀態使用 Nuxt 的 `useState`。隊伍建構器因狀態複雜（6 隻寶可夢 × 多項配置），使用 Pinia store。避免過早引入 Pinia 造成不必要的複雜度。

### 3. API 層：composables 封裝 + Nuxt server proxy

- `composables/useApi.ts` 封裝 `$fetch`，統一 base URL 與錯誤處理
- 使用 `server/api/` 作為 proxy，避免前端直接暴露後端 URL
- VGC mock data 放在 `server/api/` 下，未來替換為真實 API 時只需改 server 層

### 4. i18n：API 多語欄位 + locale files

- UI 文字用 `@nuxtjs/i18n` locale files
- 寶可夢名稱等資料由 API 回傳多語欄位，前端用 computed 依 locale 取值
- API 尚未提供多語名稱前，先用英文名稱 + 前端 mock 映射

### 5. 寶可夢圖片：使用 API 提供的 `sprite_url` 和 `artwork_url`

直接使用 rotom-dex API 回傳的圖片 URL，不另外建立圖片資源。

### 6. 隊伍建構器資料持久化：localStorage

初期使用 localStorage 儲存隊伍，透過 VueUse 的 `useLocalStorage` 實作。未來可無縫切換為後端 API 儲存。

### 7. 圖表：輕量方案

種族值雷達圖使用 SVG 自製組件（避免引入大型圖表庫）。使用率長條圖用 Tailwind + CSS 實作。若後續需求更複雜再引入 Chart.js。

## Risks / Trade-offs

- **VGC 數據全為 mock** → Mock data 結構嚴格對齊未來 API schema，降低替換成本
- **API 無多語名稱** → 先用英文，預留 `LocalizedName` 介面，API 擴充後直接對接
- **shadcn-vue 組件需手動維護** → 組件數量有限（Table、Card、Tabs 等），可控範圍內
- **隊伍建構器狀態複雜** → 用 Pinia store 隔離，搭配 TypeScript 嚴格型別約束
