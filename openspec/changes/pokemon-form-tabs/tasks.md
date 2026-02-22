## 1. 更新 composable 回傳型別

- [ ] 1.1 修改 `app/composables/usePokemon.ts` 中 `usePokemonDetail` 的回傳型別從 `PokemonForm` 改為 `PokemonForm[]`

## 2. 更新詳情頁面 script

- [ ] 2.1 將 `pokemon` 改為 `forms`（陣列），新增 `selectedFormIndex` ref 和 `currentForm` computed
- [ ] 2.2 新增 `watch(forms, ...)` 在載入時預設選取 `is_default: true` 的型態
- [ ] 2.3 新增 `formTabValue` computed 和 `onFormTabChange` handler
- [ ] 2.4 更新 `abilities` computed 改用 `currentForm`

## 3. 更新詳情頁面 template

- [ ] 3.1 將 loading 判斷從 `!pokemon` 改為 `!currentForm`，所有 `pokemon.xxx` 改為 `currentForm.xxx`
- [ ] 3.2 在 VGC/Teams tabs 上方新增型態 tab 列（`v-if="forms && forms.length > 1"`）
