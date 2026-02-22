## ADDED Requirements

### Requirement: 三語支援
系統 SHALL 支援繁體中文（zh-TW）、英文（en）、日文（ja）三種語系。

#### Scenario: 切換至日文
- **WHEN** 使用者點擊語言切換並選擇日文
- **THEN** 所有 UI 文字 SHALL 即時切換為日文，頁面不重整

### Requirement: UI 文字翻譯
UI 文字（按鈕、標題、提示訊息等）SHALL 使用 `@nuxtjs/i18n` 的 locale files 管理。

#### Scenario: UI 元素顯示當前語系
- **WHEN** 語系為 zh-TW
- **THEN** 側邊欄顯示「儀表板」、「使用率排行」等中文文字

### Requirement: 寶可夢名稱多語顯示
寶可夢、招式、道具、特性名稱 SHALL 依當前語系顯示對應語言。資料來源為 API 回傳的多語欄位。

#### Scenario: 依語系顯示名稱
- **WHEN** 語系為 ja，查看皮卡丘詳情頁
- **THEN** 名稱 SHALL 顯示為「ピカチュウ」

### Requirement: 語系持久化
系統 SHALL 將使用者的語系偏好儲存至 cookie，下次訪問自動套用。

#### Scenario: 記住語系偏好
- **WHEN** 使用者選擇英文後關閉瀏覽器，再次訪問
- **THEN** 系統 SHALL 自動以英文顯示
