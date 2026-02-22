## ADDED Requirements

### Requirement: 側邊欄導航
系統 SHALL 顯示固定於左側的側邊欄（寬 240px），包含以下導航項目：儀表板、使用率排行、隊伍分析、隊伍建構器。當前頁面對應的項目 SHALL 顯示為啟用狀態。

#### Scenario: 導航至使用率排行
- **WHEN** 使用者點擊側邊欄的「使用率排行」
- **THEN** 頁面導航至 `/pokemon`，該項目顯示為啟用狀態

#### Scenario: 手機端側邊欄收合
- **WHEN** 螢幕寬度小於 768px
- **THEN** 側邊欄 SHALL 隱藏，顯示 hamburger menu 按鈕，點擊後以 Sheet 形式展開側邊欄

### Requirement: 頂部列
系統 SHALL 顯示頂部列，包含全域搜尋欄、賽季選擇器、語言切換按鈕、主題切換按鈕。

#### Scenario: 全域搜尋寶可夢
- **WHEN** 使用者在頂部搜尋欄輸入寶可夢名稱
- **THEN** 系統 SHALL 顯示匹配結果的下拉選單，支援當前語系的名稱搜尋

#### Scenario: 切換賽季
- **WHEN** 使用者透過賽季選擇器切換至 Regulation G
- **THEN** 全域賽季狀態更新，所有頁面的 VGC 數據 SHALL 對應該賽季

### Requirement: Dashboard 版型結構
系統 SHALL 使用 `layouts/dashboard.vue` 作為主版型，左側為側邊欄，上方為頂部列，右側為主內容區以 `<slot />` 渲染頁面。

#### Scenario: 頁面渲染
- **WHEN** 使用者進入任何頁面
- **THEN** 頁面內容 SHALL 渲染於主內容區，側邊欄與頂部列保持不變
