## ADDED Requirements

### Requirement: 熱門隊伍排行
系統 SHALL 在 `/teams` 頁面顯示熱門 6 隻核心組合排行，包含組合的寶可夢圖示與使用率。

#### Scenario: 載入隊伍排行
- **WHEN** 使用者進入 `/teams` 頁面
- **THEN** 系統 SHALL 顯示當前賽季的熱門隊伍組合，依使用率降序排列

#### Scenario: 展開隊伍範例
- **WHEN** 使用者點擊某個隊伍組合
- **THEN** 系統 SHALL 展開顯示該組合的完整隊伍配置範例

### Requirement: 雙核心搭配率
系統 SHALL 顯示雙核心（2 隻寶可夢組合）的搭配率排行。

#### Scenario: 查看雙核心排行
- **WHEN** 使用者查看雙核心搭配區塊
- **THEN** 系統 SHALL 顯示最常一起出現的寶可夢對組，附搭配率百分比
