## ADDED Requirements

### Requirement: 深色亮色模式切換
系統 SHALL 支援深色與亮色模式切換，透過頂部列的 ThemeToggle 按鈕操作。

#### Scenario: 切換至深色模式
- **WHEN** 使用者點擊主題切換按鈕
- **THEN** 系統 SHALL 即時切換為深色模式，所有組件樣式對應更新

### Requirement: 系統偏好跟隨
系統 SHALL 預設跟隨使用者的系統主題偏好設定。

#### Scenario: 系統為深色模式
- **WHEN** 使用者系統設定為深色模式，且未手動切換過
- **THEN** 網站 SHALL 以深色模式顯示

### Requirement: 主題持久化
系統 SHALL 將使用者的主題偏好儲存，下次訪問自動套用。

#### Scenario: 記住主題偏好
- **WHEN** 使用者手動切換為亮色模式後再次訪問
- **THEN** 系統 SHALL 以亮色模式顯示，忽略系統偏好
