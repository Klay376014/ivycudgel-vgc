## ADDED Requirements

### Requirement: 使用率排行表格
系統 SHALL 在 `/pokemon` 頁面顯示寶可夢使用率排行表格，包含欄位：排名、寶可夢圖示+名稱、使用率百分比、常見道具、常見特性。

#### Scenario: 載入排行榜
- **WHEN** 使用者進入 `/pokemon` 頁面
- **THEN** 系統 SHALL 顯示當前賽季的使用率排行表格，依使用率降序排列

#### Scenario: 點擊進入詳情
- **WHEN** 使用者點擊表格中的任一寶可夢列
- **THEN** 導航至 `/pokemon/[id]` 詳情頁

### Requirement: 篩選與搜尋
系統 SHALL 提供屬性篩選、排序方式選擇、以及名稱搜尋功能。搜尋 SHALL 支援當前語系的寶可夢名稱。

#### Scenario: 依屬性篩選
- **WHEN** 使用者選擇「火」屬性篩選
- **THEN** 表格 SHALL 僅顯示包含火屬性的寶可夢

#### Scenario: 搜尋寶可夢名稱
- **WHEN** 使用者輸入「ガブリアス」（日文語系下）
- **THEN** 表格 SHALL 篩選出烈咬陸鯊
