## ADDED Requirements

### Requirement: API Client 封裝
系統 SHALL 提供統一的 API composable（`useApi.ts`），封裝 base URL 設定與錯誤處理。所有 API 請求 SHALL 透過 Nuxt server proxy（`server/api/`）轉發。

#### Scenario: 呼叫寶可夢列表 API
- **WHEN** 前端需要取得寶可夢列表
- **THEN** 系統 SHALL 透過 `server/api/pokemon` proxy 呼叫 rotom-dex API 的 `GET /api/v1/pokemon`

### Requirement: 資料型別對齊
前端資料型別 SHALL 對齊 rotom-dex swagger.json 的 `service.PokemonFormDTO`，包含所有欄位。

#### Scenario: 型別一致性
- **WHEN** API 回傳寶可夢資料
- **THEN** 前端 SHALL 以 `PokemonForm` TypeScript interface 接收，欄位與 swagger 定義一致

### Requirement: VGC Mock Data
VGC 統計數據 SHALL 由 `server/api/` 下的 mock handler 提供，回傳結構 SHALL 遵循 `PokemonUsage` interface。

#### Scenario: 取得 mock 使用率數據
- **WHEN** 前端請求使用率數據
- **THEN** server handler SHALL 回傳符合 `PokemonUsage` 結構的 mock 資料
