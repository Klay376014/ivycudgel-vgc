## Context

寶可夢詳情頁目前用 `usePokemonDetail` 取得單一 `PokemonForm`，但 API 實際回傳 `PokemonForm[]`。需要讓使用者可以切換不同型態。

## Goals / Non-Goals

**Goals:**
- 支援多型態切換，更新基本資料（圖片、屬性、特性、種族值）
- Tab 名稱依照當前語系顯示
- 單一型態時不顯示 tab 列

**Non-Goals:**
- VGC usage 資料不隨型態切換（後續設計）
- 不新增 API 端點或修改後端

## Decisions

- **型態 tab 位置**：放在基本資料區塊與 VGC/Teams tabs 之間，作為獨立一排
- **預設型態**：載入時選取 `is_default: true` 的型態，找不到則選第一個
- **狀態管理**：用 `selectedFormIndex` ref + `currentForm` computed，不需 Pinia store
- **元件複用**：直接使用現有 shadcn-vue Tabs 元件，不新建元件

## Risks / Trade-offs

- API 回傳陣列順序可能不固定，依賴 `is_default` 欄位來決定預設選取
- 未來 VGC usage 要支援多型態時，需要確認 API 如何識別不同型態
