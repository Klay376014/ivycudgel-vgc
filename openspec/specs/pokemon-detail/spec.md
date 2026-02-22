## ADDED Requirements

### Requirement: 寶可夢詳情頁頂部
系統 SHALL 在 `/pokemon/[id]` 頁面頂部顯示寶可夢的 artwork 圖片、三語名稱、屬性標籤、種族值雷達圖。

#### Scenario: 顯示寶可夢資訊
- **WHEN** 使用者進入 `/pokemon/25`（皮卡丘）
- **THEN** 系統 SHALL 顯示皮卡丘的 artwork、當前語系名稱、電屬性標籤、種族值雷達圖

### Requirement: VGC 數據 Tab
系統 SHALL 在第一個 tab 顯示 VGC 數據，包含常見招式、道具、特性、隊友的搭配率長條圖。

#### Scenario: 查看搭配率
- **WHEN** 使用者檢視 VGC 數據 tab
- **THEN** 系統 SHALL 以長條圖形式顯示各搭配項目的使用率百分比，依使用率降序排列

### Requirement: 基本資料 Tab
系統 SHALL 在第二個 tab 顯示基本資料，包含種族值數值表、特性列表、可學招式列表、進化鏈。

#### Scenario: 查看種族值
- **WHEN** 使用者切換至基本資料 tab
- **THEN** 系統 SHALL 顯示 HP、攻擊、防禦、特攻、特防、速度的數值與橫條圖

### Requirement: 隊伍 Tab
系統 SHALL 在第三個 tab 顯示包含此寶可夢的常見隊伍組合。

#### Scenario: 查看相關隊伍
- **WHEN** 使用者切換至隊伍 tab
- **THEN** 系統 SHALL 顯示包含該寶可夢的隊伍列表，每組顯示 6 隻寶可夢圖示與使用率
