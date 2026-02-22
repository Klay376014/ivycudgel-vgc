## ADDED Requirements

### Requirement: Multi-form data fetching
`usePokemonDetail` composable 回傳 `PokemonForm[]` 陣列。

#### Scenario: API returns multiple forms
- **WHEN** 用 species_id 查詢有多個型態的寶可夢
- **THEN** composable 回傳包含所有型態的陣列

### Requirement: Default form selection
頁面載入時自動選取預設型態。

#### Scenario: Forms loaded with is_default
- **WHEN** forms 陣列載入且其中一個型態 `is_default: true`
- **THEN** 自動選取該型態作為 currentForm

#### Scenario: No default form found
- **WHEN** forms 陣列中沒有 `is_default: true` 的型態
- **THEN** 選取陣列第一個型態

### Requirement: Form tab display
型態 tab 列僅在多型態時顯示。

#### Scenario: Single form
- **WHEN** API 回傳只有一個型態
- **THEN** 不顯示型態 tab 列

#### Scenario: Multiple forms
- **WHEN** API 回傳多個型態
- **THEN** 顯示型態 tab 列，每個 tab 名稱為 `PokemonForm.names` 對應當前語系

### Requirement: Form switching updates basic info
切換型態時更新基本資料區塊。

#### Scenario: User switches form tab
- **WHEN** 使用者點擊不同型態的 tab
- **THEN** 圖片、名稱、屬性、特性、種族值雷達圖全部更新為該型態的資料
