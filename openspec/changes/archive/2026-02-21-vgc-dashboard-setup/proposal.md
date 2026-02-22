## Why

建立寶可夢 VGC 數據平台的基礎架構與核心頁面。目前缺乏一個完整的中/英/日三語 VGC 數據分析工具，需要從零搭建 Nuxt 4 專案，建立 dashboard 版型、使用率統計、隊伍分析與建構器等核心功能。

## What Changes

- 初始化 Nuxt 4 專案，整合 shadcn-vue、Tailwind CSS、i18n、color-mode
- 建立側邊欄 + 頂部列的 dashboard 版型
- 建立首頁儀表板，顯示 VGC 數據摘要
- 建立使用率排行頁面（篩選、搜尋、排序）
- 建立寶可夢詳情頁（VGC 數據 / 基本資料 / 隊伍 三個 tab）
- 建立隊伍分析頁面（熱門組合排行）
- 建立隊伍建構器（6 槽位、招式/道具/特性設定、Showdown 匯出入）
- 串接 rotom-dex API（基本資料），VGC 統計數據先用 mock data
- 支援中/英/日三語即時切換
- 支援深色/亮色模式切換

## Capabilities

### New Capabilities

- `dashboard-layout`: 側邊欄 + 頂部列的 dashboard 版型，包含全域搜尋、賽季選擇器、語言切換、主題切換
- `pokemon-usage`: 使用率排行榜頁面，含篩選、搜尋、排序功能
- `pokemon-detail`: 寶可夢詳情頁，整合 VGC 數據、基本資料、隊伍分析三個 tab
- `team-analysis`: 熱門隊伍組合排行與雙核心搭配率分析
- `team-builder`: 隊伍建構器，支援完整配置與 Showdown 格式匯出入
- `api-integration`: rotom-dex API 串接層與 VGC mock data
- `i18n-support`: 中/英/日三語支援與即時切換機制
- `theme-support`: 深色/亮色模式切換

### Modified Capabilities

（無既有 spec）

## Impact

- **新專案初始化**: 需要建立完整的 Nuxt 4 專案結構
- **依賴**: shadcn-vue、@nuxtjs/i18n、@nuxtjs/color-mode、Tailwind CSS
- **API**: 串接 rotom-dex 的 Pokemon 相關端點
- **資料型別**: 需對齊 swagger.json 的 `service.PokemonFormDTO`
