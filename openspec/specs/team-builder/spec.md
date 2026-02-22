## ADDED Requirements

### Requirement: 寶可夢槽位管理
系統 SHALL 提供 6 個寶可夢槽位，使用者可點擊空槽位搜尋並新增寶可夢。

#### Scenario: 新增寶可夢至槽位
- **WHEN** 使用者點擊空槽位並搜尋「Garchomp」
- **THEN** 系統 SHALL 顯示搜尋結果，選擇後將烈咬陸鯊加入該槽位

#### Scenario: 移除槽位寶可夢
- **WHEN** 使用者點擊已填入的槽位的移除按鈕
- **THEN** 該槽位 SHALL 清空

### Requirement: 寶可夢配置
每個槽位的寶可夢 SHALL 可設定：招式（4 招）、道具、特性、性格、努力值（EVs）、個體值（IVs）。

#### Scenario: 設定招式
- **WHEN** 使用者為某隻寶可夢選擇招式
- **THEN** 系統 SHALL 顯示該寶可夢可學習的招式列表供選擇，最多 4 招

#### Scenario: 設定努力值
- **WHEN** 使用者調整努力值
- **THEN** 系統 SHALL 確保單項不超過 252，總和不超過 510

### Requirement: 屬性覆蓋分析
系統 SHALL 即時顯示當前隊伍的屬性覆蓋與弱點分析圖表。

#### Scenario: 顯示弱點分析
- **WHEN** 隊伍中有 2 隻以上寶可夢
- **THEN** 系統 SHALL 顯示隊伍對各屬性的抗性/弱點統計圖表

### Requirement: Showdown 格式匯出入
系統 SHALL 支援匯出與匯入 Pokemon Showdown paste format。

#### Scenario: 匯出隊伍
- **WHEN** 使用者點擊匯出按鈕
- **THEN** 系統 SHALL 以 Showdown paste format 顯示隊伍文字，可複製

#### Scenario: 匯入隊伍
- **WHEN** 使用者貼上 Showdown paste format 文字並確認匯入
- **THEN** 系統 SHALL 解析文字並填入對應的 6 個槽位

### Requirement: 隊伍儲存
系統 SHALL 將隊伍資料儲存至 localStorage，使用者下次訪問時 SHALL 可載入先前儲存的隊伍。

#### Scenario: 自動儲存
- **WHEN** 使用者修改隊伍配置
- **THEN** 系統 SHALL 自動將當前隊伍狀態儲存至 localStorage

#### Scenario: 載入儲存的隊伍
- **WHEN** 使用者進入建構器頁面
- **THEN** 系統 SHALL 顯示 localStorage 中已儲存的隊伍列表供載入
