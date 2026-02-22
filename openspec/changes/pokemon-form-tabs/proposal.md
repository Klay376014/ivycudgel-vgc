## Why

用 `species_id` 查詢寶可夢時，API 回傳可能包含多個型態（如超級進化、地區型態），但目前詳情頁只顯示單一型態，使用者無法瀏覽同一隻寶可夢的不同型態資料。

## What Changes

- `usePokemonDetail` composable 回傳型別從 `PokemonForm` 改為 `PokemonForm[]`
- 詳情頁新增型態切換 tab 列（位於 VGC/Teams tabs 上方），僅多型態時顯示
- Tab 名稱取自 `PokemonForm.names`，對應當前頁面語系
- 切換型態時更新基本資料區塊（圖片、名稱、屬性、特性、種族值雷達圖）
- VGC usage 資料暫不隨型態切換（後續再設計）

## Capabilities

### New Capabilities

- `pokemon-form-switching`: 寶可夢詳情頁多型態切換功能

### Modified Capabilities

- `pokemon-detail`: composable 回傳型別變更，頁面需處理陣列資料

## Impact

- `app/composables/usePokemon.ts` — 回傳型別變更
- `app/pages/pokemon/[id].vue` — 新增型態 tab UI 與選擇邏輯
