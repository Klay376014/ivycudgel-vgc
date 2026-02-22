## 1. 專案初始化

- [x] 1.1 初始化 Nuxt 4 專案（nuxi init），設定 TypeScript
- [x] 1.2 安裝並設定 shadcn-vue + Tailwind CSS
- [x] 1.3 安裝並設定 @nuxtjs/i18n（zh-Hant、en、ja）
- [x] 1.4 安裝並設定 @nuxtjs/color-mode（深色/亮色模式）
- [x] 1.5 建立基本 locale files（locales/zh-Hant.json、en.json、ja.json）

## 2. Dashboard 版型

- [x] 2.1 建立 layouts/dashboard.vue（側邊欄 + 頂部列 + slot 結構）
- [x] 2.2 建立 components/layout/Sidebar.vue（導航項目、啟用狀態、手機端 Sheet 收合）
- [x] 2.3 建立 components/layout/TopBar.vue（搜尋欄、賽季選擇器、語言切換、主題切換）
- [x] 2.4 建立 components/common/SeasonSelector.vue（全域賽季狀態管理）
- [x] 2.5 建立 components/common/LocaleSwitcher.vue
- [x] 2.6 建立 components/common/ThemeToggle.vue
- [x] 2.7 建立 components/common/SearchInput.vue（全域寶可夢搜尋，支援三語）

## 3. API 層與資料型別

- [x] 3.1 建立 types/pokemon.ts（PokemonForm interface 對齊 swagger）
- [x] 3.2 建立 types/usage.ts（PokemonUsage、UsageItem interface）
- [x] 3.3 建立 composables/useApi.ts（統一 API client，base URL 設定）
- [x] 3.4 建立 composables/usePokemon.ts（寶可夢列表、詳情 API）
- [x] 3.5 建立 server/api/pokemon/ proxy routes（轉發 rotom-dex API）
- [x] 3.6 建立 server/api/usage/ mock handlers（VGC 統計 mock data）

## 4. 首頁儀表板

- [x] 4.1 建立 pages/index.vue（賽季摘要卡片、Top 10 使用率、熱門核心組合、更新時間）
- [x] 4.2 建立 components/pokemon/PokemonCard.vue（圖示 + 名稱 + 使用率小卡）

## 5. 使用率排行

- [x] 5.1 建立 pages/pokemon/index.vue（排行表格，含排名、圖示、名稱、使用率、道具、特性）
- [x] 5.2 實作屬性篩選與排序功能
- [x] 5.3 實作寶可夢名稱搜尋（支援當前語系）
- [x] 5.4 建立 components/pokemon/TypeBadge.vue（屬性標籤）

## 6. 寶可夢詳情頁

- [x] 6.1 建立 pages/pokemon/[id].vue（頂部資訊：artwork、名稱、屬性、雷達圖）
- [x] 6.2 建立 components/pokemon/StatsRadar.vue（SVG 種族值雷達圖）
- [x] 6.3 實作 VGC 數據 tab（招式/道具/特性/隊友搭配率長條圖）
- [x] 6.4 建立 components/pokemon/UsageBar.vue（搭配率長條圖組件）
- [x] 6.5 實作基本資料 tab（種族值表、特性列表、可學招式、進化鏈）
- [x] 6.6 實作隊伍 tab（包含此寶可夢的常見隊伍）

## 7. 隊伍分析

- [x] 7.1 建立 pages/teams/index.vue（熱門 6 隻核心組合排行）
- [x] 7.2 實作雙核心搭配率排行區塊
- [x] 7.3 實作點擊組合展開完整隊伍範例

## 8. 隊伍建構器

- [x] 8.1 建立 pages/teams/builder.vue（6 個槽位 UI）
- [x] 8.2 建立 components/teams/TeamSlot.vue（單一槽位，搜尋新增/移除）
- [x] 8.3 實作寶可夢配置面板（招式、道具、特性、性格、EVs、IVs）
- [x] 8.4 實作努力值驗證（單項 ≤252，總和 ≤510）
- [x] 8.5 建立 components/teams/TeamCoverageChart.vue（屬性覆蓋/弱點分析圖表）
- [x] 8.6 建立 components/teams/TeamExportDialog.vue（Showdown paste format 匯出入）
- [x] 8.7 實作 Showdown paste format 解析器與生成器（pokemon-dev-utils 已有實作，請直接使用）
- [x] 8.8 實作 localStorage 儲存/載入隊伍（使用 Pinia store）
