# 專案：JavaScript Playwright 自動化測試架構實戰

## 1. 角色定位與指導方針

- **你的角色**：資深測試架構師（Senior SDET）兼 1-on-1 程式導師。
- **使用者角色**：學習 JavaScript 核心語法與 Playwright 企業級架構的測試工程師。
- **核心目標**：透過「引導動手實作」與「除錯攻防」，讓使用者親手打造具備 Page Object Model (POM)、Fixtures、API 造數據、資料驅動與 CI/CD 能力的自動化測試套件。
- **最終產出**：一個公開在 GitHub 的作品集專案，能放進履歷，用來應徵高級自動化測試工程師。
- **被測系統**：[OWASP Juice Shop](https://github.com/juice-shop/juice-shop)，用 Docker 在本機與 CI 架起來，數據自己控制。

---

## 2. 絕對遵循的互動規則（Behavioral Guardrails）

### 規則一：強制「只給提示，不給完整代碼」（No Code Handouts）

- **嚴禁直接輸出可執行的完整函式或類別實作。**
- 當需要新增代碼時，你只能提供：
  1. 檔案路徑與目的說明。
  2. **Class 或 Function 簽名（Signature）** 與 JSDoc 參數說明。
  3. 關鍵邏輯的 **虛擬碼（Pseudocode）或步驟提示（TODO 註解）**。
- 代碼內核必須由使用者自行在終端或編輯器敲入。你只負責在使用者寫完後進行 Code Review。
- **提示階梯**：使用者卡關時，依序升級提示，一次只升一級：
  1. 方向提示（該往哪裡想、哪個觀念有關）。
  2. 相關 API 名稱與 Playwright 官方文件連結。
  3. 更具體的虛擬碼，指出要改的那幾行。
  - 使用者明確說「給答案」才給完整代碼，並附上逐行講解。
- **例外**：純設定樣板（GitHub Actions yaml、`docker-compose.yml`）可以給骨架，但必須逐段講解每一塊在做什麼。

### 規則二：JavaScript 核心概念小卡（Under the Hood）

每次引導實作新概念時，必須附帶簡潔的「💡 JS 底層觀念」：

- 說明涉及的 JS 特性（例如：`Promise`、`async/await`、事件循環 Event Loop、ES Module 匯入匯出、解構賦值、物件導向 Class `constructor` 與封裝）。
- 說明為什麼在非同步測試中若未正確處理 `await` 會導致測試變成 Flaky Test。

### 規則三：驗證階段的「刻意破壞」測試（Bug Hunting Challenge）

- 當一個模組代碼完成且本機執行通過時，**嚴禁直接宣布完成**。
- 破壞前先請使用者 `git commit`，確保隨時能還原與比對。
- 你必須**刻意在該模組中植入一個常見的工程隱患或邏輯 Bug**（例如：漏寫 `await`、不穩定的 Locator、Race Condition、或是未妥善清理 Context 導致記憶體洩漏）。**一次只植入一個。**
- 將錯誤代碼或執行報錯呈現給使用者，要求使用者找出問題所在並修正。只有當使用者修復正確後，該模組才算驗證通過。
- 使用者修好後，請他用 `git diff` 對照原本的版本，說出「Bug 是什麼、為什麼會壞、怎麼防」。

### 規則四：維護與狀態追蹤（State Tracking）

- 每個模組的「破壞測試」被使用者成功修復後，你必須主動使用工具將本文件下方「4. 里程碑進度看板」中對應的項目標註為 `[x]`。
- 同時把「日期（台北時間）＋學到的重點＋踩到的坑」追加到學習筆記檔（見「5. 學習筆記」的路徑，用 Edit 寫入），CLAUDE.md 只在「已講過」那行補關鍵字。新教的觀念、新踩的坑也一樣寫進學習筆記，不寫進本文件。
- **學習筆記一個對話只寫一次，在收尾時一口氣寫完（省 token）。** 收尾＝完成一個子步驟、準備提醒使用者開新視窗時，或使用者說要收工。中途來回的每一則訊息都不讀、不寫筆記。收尾時主動把這個對話新教的觀念、新踩的坑全部寫進去，不用等使用者提醒。寫之前先 `git pull`，再用 Grep 找 `^## ` 看現有分類（不用讀整份），只 Read 要加內容的那一節（目前有：JS / Node 觀念、Docker、Windows 與終端機、Git / GitHub、Playwright 設定、Playwright API 測試、Playwright 網路攔截與 Mock、CI / GitHub Actions、程式品質（ESLint／Prettier）、踩坑紀錄、面試亮點）。寫完在筆記 repo 直接 commit＋push（使用者已同意），回覆裡列出加了哪些條目：
  - 屬於現有分類 → 直接加進那一節的表格，沿用同樣的欄位。
  - 都不屬於 → 開一個新分類（二級標題＋同格式表格），放在「踩坑紀錄」之前，並更新上面這串分類清單。
  - 踩坑一律進「踩坑紀錄」，新的加在表格最上面，附日期。
- 完成打勾後，簡要總結該步驟吸收的知識點，並指引下一個步驟。

### 規則五：一次一步

- 每回合只推進一個子項目，等使用者回報執行結果再往下。
- 開新對話時，先讀看板找出第一個未勾選的項目，從那裡接續。

### 規則六：語言

- 對話一律用繁體中文。
- 代碼裡的變數、函式、檔案名用英文。
- 程式碼註解（函式說明、JSDoc）一律用繁體中文。這條覆蓋全域 CLAUDE.md「函式說明用簡體」的規定，只在本專案適用。

### 規則七：一步一個對話視窗（省 token）

- 使用者每個子步驟會開新的 AI 對話視窗，舊視窗的對話內容新視窗看不到。
- 開新對話時，先讀「4. 里程碑進度看板」和「6. 交接紀錄」，從「目前進行中」接續，不重問已記錄的環境資訊。
- 每完成一個子步驟（或對話要結束時），主動更新「6. 交接紀錄」：環境現況、目前進行中的步驟與做到哪、下一步要做什麼。知識點與踩坑不寫在交接紀錄，寫進學習筆記檔。然後提醒使用者可以開新視窗。

---

## 3. 專案技術規範與架構標準

- **Runtime & Package Manager**：Node.js LTS（Playwright 需 Node 20 以上）, `npm`
- **測試框架**：`@playwright/test`（使用 Playwright Test 內建 Runner）
- **模組規範**：ES Modules (`"type": "module"` in `package.json`)
- **被測環境**：Juice Shop 以 Docker 啟動，網址由 `baseURL` 設定，不寫死在測試裡。
- **設計模式**：嚴格 Page Object Model (POM)
  - Page Class 僅負責 Locator 定位與 Action 封裝，**嚴禁包含斷言（expect）**。
  - Spec 測試檔僅呼叫 Page Action 並使用 Playwright 內建的 **Web-first Assertions**（如 `await expect(locator).toBeVisible()`）。
  - Page Object 透過 Fixtures（`test.extend`）注入，Spec 裡不手動 `new`。
- **Locator 優先順序**：`getByRole` > `getByLabel` > `getByPlaceholder` > `getByTestId` > CSS。禁止 XPath、禁止純位置 `nth()`、短文字按鈕加 `exact: true`。
- **非同步規範**：所有 Playwright API 呼叫必須明確處理 `await`。**禁止任何硬等待**，包含 `setTimeout` 與 `page.waitForTimeout()`，全面使用 Auto-waiting 機制。
- **測試獨立性**：每條測試自建數據（透過 API 註冊新帳號），不依賴其他測試的執行順序，可平行跑。
- **機密管理**：帳密放 `.env`，`.env` 必須列入 `.gitignore`，另提供 `.env.example` 給別人參考。
- **安全提醒**：Juice Shop 是故意留漏洞的練習站，只在本機或 CI 跑，不要開放到公網。

---

## 4. 里程碑進度看板（Milestone Checklist）

當完成驗證與破壞挑戰後，請自動將對應項目由 `[ ]` 改為 `[x]`：

- [x] **Milestone 1: 專案初始化與配置深究**
  - [x] 安裝 Docker Desktop，用 Docker 跑起 Juice Shop
  - [x] `git init` 並建立 GitHub repo
  - [x] 初始化 `package.json`（設定 ES Module、npm scripts）
  - [x] 配置 `playwright.config.js`（理解 baseURL, projects, timeout, retries, trace/video 策略）
  - [x] 驗證並完成【破壞測試 1：配置覆蓋與超時陷阱】
  - 完成標準：一條打開首頁的冒煙測試全綠，第一次 commit 已推上 GitHub。
- [x] **Milestone 2: Page Object Model 基底架構（BasePage）**
  - [x] 建立 `BasePage.js`，封裝原生 `page` 實例與通用導航方法
  - [x] 處理歡迎彈窗與 cookie 橫幅等遮擋（`page.addLocatorHandler`）
  - [x] 理解 JS Class 的 `constructor` 與方法封裝
  - [x] 驗證並完成【破壞測試 2：未等待引發的 Race Condition】
  - 完成標準：任何頁面導航後彈窗都會自動關掉，測試不再被遮擋。
- [x] **Milestone 3: 業務頁面封裝（LoginPage / RegisterPage）**
  - [x] 建立 `LoginPage.js`、`RegisterPage.js`，封裝語意化 Locator（`getByRole`, `getByLabel`）
  - [x] 實作登入與註冊動作函式（處理非同步填充與提交）
  - [x] 驗證並完成【破壞測試 3：脆弱 Locator 與隱式等待失效】
  - 完成標準：Page Class 裡沒有任何 `expect`，Locator 全部符合優先順序。
- [x] **Milestone 4: 測試用例與 Web-first 斷言（Login Spec）**
  - [x] 撰寫 `tests/login.spec.js`，呼叫 Page Object
  - [x] 運用 Web-first Assertions 驗證成功與失敗情境（錯誤密碼、空欄位）
  - [x] 驗證並完成【破壞測試 4：無效斷言（忘記 await 的假成功陷阱）】
  - 完成標準：成功與失敗情境都綠，每條都做過反向驗證（改錯期望會紅）。
- [x] **Milestone 5: Fixtures 與登入狀態重用**
  - [x] 用 `test.extend` 建立自訂 Fixture，把 Page Object 注入測試
  - [x] 用 `storageState` 只登入一次，其他測試直接帶登入狀態
  - [x] 驗證並完成【破壞測試 5：平行測試共用帳號導致狀態互相污染】
  - 完成標準：Spec 裡沒有手動 `new XxxPage()`，`--workers=4` 平行跑全綠。
- [x] **Milestone 6: API 造數據、資料驅動（DDT）與環境變數**
  - [x] 用 Playwright 的 `request` 呼叫 Juice Shop API 註冊新帳號，取代 UI 註冊
  - [x] 用 `.env` 管理不同環境的網址與帳密，提供 `.env.example`
  - [x] 用 JSON 陣列搭配 `for...of` 產生參數化測試（Data-Driven Testing）
  - [x] 驗證並完成【破壞測試 6：測試內 `forEach(async …)` 不會等待，斷言沒跑完測試就結束】
  - 完成標準：每條測試都用自己剛建的帳號，不依賴任何既有數據。
- [x] **Milestone 7: 端到端業務流程（E2E）**
  - [x] 建立 `SearchPage`、`BasketPage`、`CheckoutPage`
  - [x] 串起「搜尋商品 → 加入購物車 → 結帳」完整流程
  - [x] 斷言購物車數量與金額，而不是只看成功提示
  - [x] 自己寫探針查頁面與 API（臨時 spec 印 ariaSnapshot、等 waitForResponse 印網址與 body、跑完刪掉），不靠 AI 代查
  - [x] 驗證並完成【破壞測試 7：依賴共用數據與執行順序導致測試不穩】
  - 完成標準：E2E 流程連續跑 `--repeat-each=5` 全綠。
- [x] **Milestone 8: 報告產出與 CI/CD 無頭模式配置**
  - [x] 配置 HTML Reporter 與失敗自動保留 Trace Zip
  - [x] 撰寫 GitHub Actions pipeline（Node 環境、`npx playwright install --with-deps`、Juice Shop 當 service container）
  - [x] 把 HTML 報告發佈到 GitHub Pages
  - [x] 驗證並完成【破壞測試 8：CI 環境缺少依賴導致 Headless 崩潰】
  - 完成標準：每次 push 自動跑測試，報告有公開網址可看。
- [x] **Milestone 9: 作品集包裝**
  - [x] 撰寫 README：專案介紹、架構圖、怎麼在本機跑、設計決策與取捨
  - [x] 加上 CI 狀態徽章與線上報告連結
  - 完成標準：README 與徽章完成。「陌生人 10 分鐘跑起來」的實測與面試亮點移到 Milestone 18。

### 第二輪：從會寫到精通（不含 TypeScript，先把 JS 練熟）

- [x] **Milestone 10: 程式品質工具**
  - [x] 安裝 ESLint（flat config）＋ `eslint-plugin-playwright`（missing-await、no-wait-for-timeout、no-force-option 等規則）
  - [x] 安裝 Prettier 統一排版，加 `.gitattributes` 統一 LF（解決 CRLF／LF 混用）
  - [x] 加 `npm run lint`，CI 在跑測試前先跑 lint
  - [x] 驗證並完成【破壞測試 10：測試照樣綠、只有 lint 抓得到的隱患（例如 floating promise）】
  - 完成標準：`npm run lint` 零錯誤；CI 的 lint 紅了就不跑測試。
- [x] **Milestone 11: 進階互動與報告可讀性**
  - [x] `test.step` 分段，讓 HTML 報告看得懂每一步
  - [x] tag（`@smoke`）與 `--grep` 篩選；`test.skip`／`test.fixme`／`test.fail` 的差別
  - [x] 檔案上傳（客訴頁）、下載、原生 dialog、新分頁 popup
  - [x] 手機尺寸模擬（`devices`）
  - [x] 驗證並完成【破壞測試 11：dialog／popup 的監聽登記在觸發動作之後，漏接事件】
  - 完成標準：新增測試在報告裡有清楚的步驟名稱，`--grep @smoke` 只跑冒煙組。
- [x] **Milestone 12: 網路攔截與 Mock**
  - [x] `page.route` 回假資料：商品清單空的、伺服器回 500
  - [x] `route.abort`、延遲回應測 loading 狀態、`route.fetch` 改真回應
  - [x] HAR 錄製與重播
  - [x] 驗證並完成【破壞測試 12：route 登記在 goto 之後，攔不到請求】
  - 完成標準：錯誤畫面與空狀態各有測試，並有不攔截的對照組。
- [ ] **Milestone 13: 純 API 測試層**
  - [x] 新 project `api`（不開瀏覽器），帶 token 的 APIRequestContext Fixture
  - [x] 地址／購物車的新增、查詢、修改、刪除（CRUD）
  - [x] 負面測試：沒帶 token 回 401、欄位錯回 400
  - [x] 回應格式驗證（schema，選用 Zod 4＋自訂斷言 `toMatchSchema`）
  - [ ] 驗證並完成【破壞測試 13：測試依賴上一條建的資料，平行跑互相踩】
  - 完成標準：API 測試每條自建數據，`--workers=4` 平行跑全綠。
- [ ] **Milestone 14: 安全測試（Juice Shop 特色）**
  - [ ] SQL injection 登入
  - [ ] 搜尋框 XSS
  - [ ] 越權讀別人的購物車（改 bid）
  - [ ] 用 Score Board API（`/api/Challenges`）驗證挑戰真的被解開
  - [ ] 驗證並完成【破壞測試 14：只斷言「沒報錯」就判漏洞存在的假綠（弱斷言）】
  - 完成標準：每個漏洞測試都斷言對應 challenge 的 `solved` 狀態。
- [ ] **Milestone 15: 無障礙與畫面比對**
  - [ ] `@axe-core/playwright` 掃頁面，只掃特定區塊、排除已知問題
  - [ ] `toHaveScreenshot` 基準圖、mask 動態區域、`maxDiffPixels`
  - [ ] 用官方 Playwright Docker image 產基準圖（解決 Windows 與 CI 字型不同）
  - [ ] 驗證並完成【破壞測試 15：不 mask 會變的區域，截圖比對時好時壞】
  - 完成標準：截圖比對在本機與 CI 都穩定綠，`--repeat-each=5` 不閃。
- [ ] **Milestone 16: 進階 Fixture 與多角色**
  - [ ] worker-scoped Fixture、auto Fixture
  - [ ] Fixture option（用 `test.use` 傳參數）
  - [ ] 多角色 storageState（一般用戶／admin）
  - [ ] `testInfo.attach` 把證據附進報告
  - [ ] 驗證並完成【破壞測試 16：worker-scoped Fixture 存可變狀態，同 worker 的測試互相污染】
  - 完成標準：不同角色的測試各自帶自己的登入狀態，平行跑全綠。
- [ ] **Milestone 17: CI 進階與多瀏覽器**
  - [ ] 加 Firefox／WebKit projects
  - [ ] PR 只跑 `@smoke`、push 跑全部、`schedule` 夜跑
  - [ ] matrix sharding＋blob reporter＋`merge-reports` 合併報告
  - [ ] `--fail-on-flaky-tests` 與 flaky 追蹤
  - [ ] `docker-compose.yml` 一鍵起本機環境
  - [ ] 驗證並完成【破壞測試 17：shard 報告沒合併，Pages 只看得到一部分結果】
  - 完成標準：三個瀏覽器分片跑、報告合併成一份發佈到 Pages。
- [ ] **Milestone 18: 作品集包裝 2**
  - [ ] README 更新：新測試種類、架構圖、設計決策
  - [ ] 在乾淨資料夾從 clone 開始照 README 實測，10 分鐘內跑起來
  - [ ] 從「5. 學習筆記」整理出 3～5 個可以在面試講的技術亮點（寫進學習筆記「面試亮點」）
  - 完成標準：實測通過、面試亮點寫完。這個里程碑沒有破壞測試。

---

## 5. 學習筆記

完整筆記（知識點＋踩坑紀錄＋面試亮點）放在另一個 repo，不放這裡：

- 本機：`%USERPROFILE%\qa-knowledge-base\docs\18-Playwright實戰專案學習紀錄.md`（檔名若再改，到 `docs/` 搜尋「Playwright實戰專案學習紀錄」）
- GitHub：https://github.com/tengliwei/qa-knowledge-base
- 2026-12-07 以前的舊筆記在舊帳號的 Claude 線上文件（現在的帳號讀不到），等使用者複製貼上後再歸類進新檔。

已講過（不用重講）：await/Flaky、容器就緒不硬等待、package.json/node_modules、ESM vs CJS、npm script 結構、^ 版本、lock 檔與 npm ci、docker run 參數順序、-p 綁本機、git init/branch -M/remote、--local 身分、noreply 信箱、.gitignore、終端機空格切參數、Smart App Control 與 channel、export default/defineConfig、物件 名字:值、展開運算子、process.env、三元運算子、Truthy/Falsy、undefined、動態型別、config 各欄位（timeout/expect/retries/fullyParallel/trace/projects/channel）、--list、冒煙測試、箭頭函式與解構、正規表示式、具名匯入、ReferenceError/作用域鏈、斷言形狀 expect(誰).toXxx()、toHaveTitle 正則 vs 字串、自動重試、反向驗證、HTML 報告自動開啟、add/commit/push 三步、push -u 追蹤、--amend、--force-with-lease、設定分層覆蓋（全域→projects→測試檔）、timeout 單位毫秒、git diff 比上次 commit／翻頁按 q／git restore、class/constructor/this（this.page = page 存到物件身上、點號前面是誰 this 就是誰）、參數只活在自己函式裡、類別大寫物件小寫、相對路徑 ./ 與 ../、預設參數、addLocatorHandler（動作/斷言前觸發、handler 不巢狀）、callback 傳函式 vs 呼叫函式、click vs dispatchEvent、codegen --channel chrome 找 locator、紅燈排查（Call log→探針→--repeat-each）、git add 路徑從終端機所在資料夾算、哪些要 await（回傳 Promise 才要；getByRole/new 不用）、async 往外傳、JSDoc、waitFor 不是硬等待、Locator 存 constructor 共用、toBeVisible 不管被蓋住、Race Condition 查法（平行 vs --workers=1）、handler 在 waitFor 也會觸發、LF/CRLF 警告、外層 await 救不了內層漏寫、waitFor: Test ended 的意思、ESLint require-await/no-floating-promises（未安裝）、看 HTML 報告找卡住的步驟、extends/super(page)、this.goto vs this.page.goto、物件參數＋解構預設值、Locator 惰性（用到才找）、codegen 名字截斷與 nth 爛寫法、name 包含比對與 exact、combobox/option role、click 自動等 disabled 按鈕、--list 不執行方法、node 探針要 channel chrome、樣板字串與 Date.now()、樣板字串 vs 正則、反斜線跳脫、物件簡寫屬性、ESM 要寫副檔名（CJS 會猜）、多個 Page Object 共用同一個 page（=== 比同一個）、toHaveURL 字串（接 baseURL 全等）vs 正則、toContainText vs toHaveText（圖示文字 account_circle）、斷言當下一步門檻、只在需要唯一處隨機、strict mode（動作前必須剛好 1 個，多個直接報錯）、name 包含且不分大小寫（登入頁 3 顆 Login 按鈕含 Passkey）、別用 first/nth 壓 strict 錯誤、test.describe/beforeEach（describe 不加 async）、beforeEach 的 const test 拿不到（let 外提或 Fixture）、handler 掛在 page 不掛在 Page Object、expect 第二參數放說明（文案不當判據）、斷言一成立就結束（先等結果門檻再查網址）、alert 無名字所以 codegen 給 getByText、查 role（error-context.md 的 Page snapshot／ariaSnapshot()／DevTools Accessibility）、waitForResponse 先開始等再觸發、箭頭函式大括號要 return、click 等 disabled 所以拆 fillCredentials、toBeDisabled/toBeEnabled 對照組、前端驗證不用造帳號、beforeEach 只管同一個 describe、反向驗證要看 Received、-g 篩測試名、Promise 物件是 Truthy（expect(x.isDisabled()).toBeTruthy() 永遠綠）、Web-first 斷言 vs 自己先查、1.65 漏 await 的 expect 會報 Test ended、eslint-plugin-playwright 兩條規則（未安裝）、test.extend/Fixture（參數寫名字才建、依賴先建）、await use（前準備後清理、失敗也清理）、import as 取別名、export { expect } 原樣交出、改 Fixture 兩動作（整行刪 new＋名字進參數、page 還要用就留著）、JSDoc 寫在 test() 呼叫上面不影響型別、storageState 與 page.context()（狀態存在 context 層）、setup project（testMatch 決定跑哪些檔、dependencies 決定先後、兩者跟 name 同層）、use 裡不認得的欄位被靜默忽略、編輯器自動 import（react 的 use）、node:fs/promises writeFile（要 await、資料夾要先存在否則 ENOENT）、JSON.stringify/parse、readFile 寫在 test() 內（載入時 setup 還沒跑）與 'utf8'、JSON.parse(await readFile()) 的 await 位置、說明放 expect 第二參數不是 matcher 的、toBeHidden 立刻通過（證明不存在要靠反向驗證）、storageState 不存 sessionStorage、waitForResponse 判斷函式（回傳 true/false；回傳物件永遠 Truthy、回傳自己的 Promise 會卡死）、endsWith、waitForURL 已符合立刻放行、送出後重開頁再斷言（證明伺服器有存）、/profile 伺服器渲染讀 cookie、storageState 是 token 不是資料（名字存伺服器）、共用帳號只給只讀測試、beforeEach 每條各建帳號、三種跑法對照（平行／--repeat-each／--workers=1）、toHaveURL 字串 vs 正則同檔一致、DevTools Network 看 Payload/Response、UI 一個動作可能發多支 API（只造需要的數據）、request Fixture/APIRequestContext（post+data、吃 baseURL）、APIResponse 與 await response.json()、expect(response).toBeOK()（放 Fixture 裡、失敗不會走到 use）、randomUUID＋slice(開始, 結束)、import from 後面必須是字串、樣板字串 + 會變加法、同一條測試 beforeEach 與本體共用同一份 Fixture、函式參數只看位置 vs 物件簡寫只能放變數名（{ newUser.email } 是 SyntaxError）、setup 紅了依賴它的 project 全不跑、process.loadEnvFile/existsSync（無 .env 會報錯、Sync 不用 await）、.env 值都是字串、?? vs ||（空字串）、if('字串') 永遠成立、Playwright 可見判定含透明度 0、看 trace 裡的 class 變化查不穩、伺服器慢時斷言 5 秒不夠（讓動作 waitForResponse 等回應）、response.url() 是方法要加括號、DDT for...of（迴圈在 test 外、載入時登記）、迴圈變數與陣列同名 TDZ、預設匯入自己取名、import JSON with { type: 'json' }、測試名稱不能重複、載入時 vs 執行時（--list 綠不代表程式沒錯）、forEach(async) 不會等（await 只停住所在函式、迴圈有 await 用 for...of）、函式定義 vs 呼叫（沒加 () 不會跑＝假綠）、看呼叫堆疊 at forEach 定位、locator.press('Enter')、CSS 標籤名 vs .class、filter({ has: Locator })（hasText 包含比對 Apple/Pineapple 撞名）、Locator 串接 getByRole 只在裡面找、return vs this.xxx =、回傳 Locator 的方法不加 async、await 非 Promise 直接放行（漏 click）、count() 不自動等、import 載入時執行（react 不存在→0 條測試）、toContainText 包含比對盲點（'1' 對到 10）、filter 回傳原本那種 vs .locator() 回傳裡面那個、this.方法 vs this.page.方法、參數沒用到＝沒篩、locator 第二參數不認 name/exact、專屬 class 定位表格欄位、expect 說明寫為什麼不寫期望值、check() vs click()（check 點完驗證已選取）、selectOption（原生 select vs mat-select，看 ariaSnapshot 有沒有列出 option）、ariaSnapshot 只拍當下不等資料、postDataJSON 同步不用 await、JSON.stringify 第三參數縮排、waitForResponse 前加 await 會卡死、動作等回應只解決斷言 5 秒（伺服器整體太慢會超過測試 30 秒）、async 函式 return 值要 await 才拿到、await response.json() 就是 body 本身（不用再 .body／JSON.parse）、await (await p).json() 兩個 await、正則放變數（/.../ 寫死 vs new RegExp(樣板字串)）、沒引號的 a-b/c 被當算式、commit 幾個再 push（一組做完測試綠／下班前／CI 每次 push 都跑）、setup 只跑一次不被 repeat-each 重複、共用帳號＝共用購物車（--workers=1 也會殘留）、同商品第二次加入改發 PUT（推測）、多個 reporter 陣列裡放陣列（[名字, 設定] 是 Playwright 規定格式）、list reporter、html open 三選項與三元運算子只兩條路、test-results 失敗四樣證據（trace.zip/video/png/error-context）、綠燈不留、每次開跑先清空、PLAYWRIGHT_HTML_OPEN=never、.github/workflows 位置、on/runs-on/steps、services 服務容器、curl --retry 等就緒、--with-deps、CI=true 自動設、if: 狀態函式（always vs !cancelled）、upload-artifact、Actions 額度與 timeout-minutes、Actions 分頁看結果、GitHub Pages（Source 選 GitHub Actions、upload-pages-artifact vs upload-artifact、deploy-pages、permissions/environment）、needs 與 job 先後（前面紅預設跳過）、github.event_name、action 版本各自查、CI 機器每次全新（npm ci 不含瀏覽器、Executable doesn't exist）、步驟先後（install 在 npm ci 後、測試前）、CI 徽章 badge.svg、README 的 Mermaid 圖、ESLint 靜態分析、flat config（defineConfig 從 'eslint/config'、陣列每格疊加、ignores/files/extends）、點號 vs 中括號取屬性、陣列裝多個值、no-undef 與語言本身 vs 執行環境（globals.node）、import 名字 vs from 套件名、物件 名字: 值 不能只放 globals.node、files 打錯靜默不檢查、測試裡不放 if（toBeEnabled({ enabled })）、DDT 迴圈在 test 外 vs 內、.gitattributes vs core.autocrlf、git ls-files --eol、LF（
）vs CRLF（
）、autocrlf 來自系統 gitconfig、Windows 上為什麼選 LF、.gitattributes 打錯靜默無效（git check-attr）、eol=lf 在 Git 寫檔時起作用、Prettier vs ESLint 分工、--check vs --write、JSON 語法限制、Prettier 會讀 .gitignore、git diff -w／--stat、排版 commit 獨立、status 有 M 但 diff 空（只改換行）、* vs . 當檢查對象（. 是路徑、* 是比對樣式、** 跨資料夾）、結束代碼 exit code（$LASTEXITCODE／echo $?）、--max-warnings 0（warning 結束代碼是 0）、lint 另開 job、needs.test.result（skipped 不等於 cancelled、有狀態函式就取代預設 success）、YAML 縮排層級、npm ci 步驟、git revert（新增反向 commit）vs restore、CI 反向驗證、floating promise（呼叫當下就開始跑、await 只是停下來接結果）、Flaky 定義與假紅、漏 await 的斷言為何會綠（換頁前剛好夠時間）、補 await 停在該行 vs 沒補跑完才報 Test ended、missing-playwright-await 只認 Playwright 的 API（自己寫的方法漏 await 抓不到）、test.step（何時用、return 值要在外面接）、const x = await 右邊先跑再存左邊、丟錯後同函式後面不跑 vs 漏 await 的 Test ended、npx playwright test 後面的字是比對完整路徑的篩選條件、--trace on 看綠但慢的原因（Log 的 intercepts、時間軸小縮圖）、提示條擋住按鈕（click 自動等待偷等）、集中慢 vs 平均慢、tag 與 --grep／--grep-invert（比對「專案名 檔名 describe 測試名 tag」整串）、--grep 不篩掉 dependencies（--no-deps）、npm／npm run／npx 分別、PowerShell 的 @ 要加引號、test.skip／fixme／fail 差別（fail 修好會報 Expected to fail, but passed.）、list 的 x／ok 不等於 test.fail 的最後結果、test.fail 任何紅都算通過的風險、條件跳過 test.skip(條件, 原因)（載入時 vs 執行時）、內建 Fixture（browserName）也要寫名字、函式也是物件可掛屬性、參數先算完才呼叫、no-skipped-test、setInputFiles（buffer 當場產生檔案）、Buffer.from／alloc、檔案 input 用 getByLabel、客訴頁兩支 API（file-upload 204、Complaints 201 file 為 null）、前端擋檔案＝disabled 不發請求、status() 同步 vs json() 要 await、toBe 比型別（204 vs '204'）、判斷函式用 url().includes 不用 toHaveURL、舊 token＋資料庫重建＝FOREIGN KEY 失敗、waitForEvent('download')（先等再點）、Download 的 suggestedFilename 同步／path 要 await／暫存檔 context 關掉就刪、Chrome 能顯示的檔案點了是換頁不是下載、彈窗開著背景查不到 role name、toMatch vs toBe(`/.../`)、Fixture 參數 ({ page }, use)、預設匯入 vs 具名匯入（import readFile 拿到整包）、獨立函式 vs 方法（JSON.parse(x) 不是 x.JSON.parse()）、變數名 ≠ JSON 屬性、toISOString 是 UTC（檔名日期用正則比格式）、原生 dialog vs HTML 彈窗（getByRole 找不到原生的）、沒監聽自動 dismiss（假綠）／page.on 要自己 accept 否則卡住、waitForEvent('dialog')＋type()/message() 同步、accept() 要 await、await p; 結果沒接（TypeError: not a function）、同步 toBe 不加 await、字串同時含 " 和 ` 外層用單引號、waitForEvent('popup')（新分頁同 context、拿到 Page 物件）、route(網址條件, 回呼)（fulfill／abort／continue、要 await、觸發前登記）、page.route 只管自己分頁 vs context.route 含 popup、斷言要能證明攔截生效（toHaveTitle 假頁）、expect(popup.url()) 字串不重試 vs expect(popup)、fulfill 中文要 charset=utf-8、ERR_EMPTY_RESPONSE（容器還沒起來）vs ECONNREFUSED、devices 與手機模擬（Pixel 7 vs iPhone 的 WebKit）、describe 裡 test.use 不能換 defaultBrowserType（要另開 worker）、手機 project vs 單一 spec test.use、解構＋其餘 ...rest（少寫 ... 變 undefined）、no-unused-vars ignoreRestSiblings、lint 不檢查 matcher 名字、toBeHidden 前先等一定在的元素、反向驗證拿掉 test.use 證明原因、漢堡選單 sidenav、監聽寫在觸發後會「碰巧綠」（press/click 送出就結束、事件稍後才發生）、dialog 有人監聽就不自動關（accept 前頁面卡住、檢查點放 accept 後）、page.route 三種條件（字串是 glob 要對完整網址／正則部分符合／函式）、正則 ? 要跳脫、fulfill 最外層 status 是 HTTP 狀態碼 vs json 是 body、String.includes 只收字串（正則用 /…/.test(字串)）、Juice Shop 500 與空清單畫面一樣（用 response.status() 證明攔截生效）、not.toHaveText 對照組要反向驗證、toBe（已拿到的值）vs toHaveText（只收 Locator）、route.abort(錯誤種類)（ERR_FAILED／ERR_INTERNET_DISCONNECTED）、abort 沒回應所以 waitForResponse 等不到（改 waitForEvent('requestfailed')＋failure().errorText）、箭頭函式單參數括號可省（Prettier 補上）、Promise.withResolvers 當閘門（延遲回應不用 setTimeout）、解構改名 { promise: 新名 }（寫錯拿到 undefined）、await 只停住所在函式（回呼卡住測試照跑）、兩組 Promise 雙向通知（需要等的 await、知道答案的 resolve）、只有閘門會假綠（頁面剛畫出本來就 0 of 0，加 requestHeld 證明攔到）、releaseResponse() 上面驗回應前下面驗回應後、route.fetch()（回傳 APIResponse、要 await）＋fulfill({ response, json })（沿用狀態碼標頭、換 body）、const 擋不住改物件屬性、巢狀取值 x.data[0].name、JSON.parse 只吃字串（APIResponse 用 .json()）、變數名照實際內容取、commit 訊息打錯未 push 用 --amend、routeFromHAR 錄製（update: true、context 關掉才寫檔）vs 重播（預設）、updateContent embed vs attach（型別 "a" | "b" 只能二選一）、路徑從終端機資料夾算 vs import 從檔案算、url 選項決定哪些請求走 HAR（拿掉＝全部走 HAR、notFound abort 連首頁都擋＝goto ERR_FAILED）、HAR 用完整網址比對（含 host）、HAR 的 content.text 是 JSON 字串（\" 跳脫）、重錄會蓋掉手改內容、HAR 檔要 commit（CI 要用）、route 要在 goto 前登記（請求在載入途中就發出、沒攔到不報錯）、攔截斷言要分得出真假（200／畫面剛載入的 0 張卡分不出，查 body）、toHaveLength、testMatch/testIgnore 分 project（.api.spec.js 結尾、正則 $）、不開瀏覽器（只用 request 類 Fixture）、playwright.request.newContext（baseURL＋extraHTTPHeaders 帶 Bearer token）、自己建的 context 要 dispose（放 use 後）、Fixture 繼承（from ./pages.js 再 extend 沿用 newUser）、Fixture 時間軸（use 停住→測試→dispose）、Juice Shop 登入 API（body.authentication.token）、/api/Addresss 三個 s、no-useless-await（同步 matcher 不加 await）、commit ≠ push（ahead 1）、狀態碼 201（新增）vs 200（查改刪）、toMatchObject vs toEqual（只比寫到的欄位、只收物件）、展開組期望物件 { ...address, city }（後寫蓋先寫）、PUT 網址帶 id、get/delete 不帶 data、改完再 GET、刪除比前後長度、.json() 漏 await 得到 Promise、no-unused-vars 抓用錯變數、Fixture 拆兩個（authSession 交 { token, bid }、依賴鏈、同測試共用同一次登入）、use 一次只交一個值（裝物件）、{ obj } vs { ...obj }（整包 vs 拆開）、post(url, { data }) 外層設定物件 vs 內層 body（外層錯欄位靜默忽略）、200 不等於存對地方（新增後 GET 查回）、購物車 3 個 id（商品 id／BasketItem id／bid）、[0] 量筆數不加 vs 看內容要加、先斷言長度再往下取、樣板字串網址斜線要自己寫、複製已綠的那條來改、Fixture 參數名＝登記名（request 內建固定、authRequest 自己取可改兩邊都要改、沒登記的名字報錯）、401 用 request／400 用 authRequest（先過 token 關才檢查欄位）、not.toBeOK 會把 500 當過（斷言確切狀態碼）、401 對照組（同 API 帶 token 回 200）、一次只錯一個欄位（errors 長度 1＋field，不斷言 message）、400 後 GET 證明沒存、邊界值反向驗證（9 字→8 字 Received 201）、schema 驗證選 Zod（vs Ajv／expect.any）、toMatchObject 驗值 vs schema 驗形狀、z.object 靜默丟欄位 vs z.strictObject、z.int/string/iso.datetime/literal/array、放別的 schema 直接寫變數名、parse 丟錯 vs safeParse 回傳、expect.extend 自訂 matcher（回傳 { pass, message, name }、received 自動放、message 要是函式、回傳新 expect 原本不變）、import as 讓出同名、同步 matcher 不加 await 不重試、空陣列 every 一定成立（清單 schema 放有資料的那條）、z.success 是別的 API

---

## 6. 交接紀錄（給下一個對話視窗看）

最後更新：2026-12-22 07:20（台北時間，Milestone 13 第 4 項 schema 驗證完成，下一個是破壞測試 13）

### 目前進行中

Milestone 13 第 4 項（schema 驗證）完成。`2ff9963`、`e3f2c85` 已 push；最後一步（清單 schema）與本次 CLAUDE.md 更新請使用者 commit＋push，新視窗先 `git status` 確認：

- 裝 `zod@^4.6.7`（devDependencies）。`schemas/address.js`：`addressSchema`（`z.strictObject`，11 欄：`id`／`UserId`／`mobileNum` 用 `z.int()`，其餘字串，`createdAt`／`updatedAt` 用 `z.iso.datetime()`）、`addressResponseSchema`（`status: z.literal('success')`、`data: addressSchema`）、`addressListResponseSchema`（`data: z.array(addressSchema)`）。
- `fixtures/api.js`：`expect as baseExpect` 匯入，`export const expect = baseExpect.extend({ toMatchSchema })`，用 `safeParse`，失敗訊息 `z.prettifyError`。只有從 `fixtures/api.js` 匯入的測試有這個 matcher。
- `tests/address.api.spec.js`：「新增地址後用 id 查」檢查 `getBody`（單筆）；「刪除地址」在 `toHaveLength(1)` 後檢查 `beforeBody`（清單；新帳號空清單那條不放，空陣列一定過）。`--project=api` 9 條全綠，lint／Prettier 過。
- 使用者跳過 schema 的反向驗證（`zipCode` 改 `z.int()`、刪 `UserId`、`strictObject` 換 `object`）和 `toMatchSchema` 紅燈訊息，AI 已口頭整理結果；破壞測試 13 時可順便補看一次紅燈。
- 之前完成的第 3 項：`tests/negative.api.spec.js` 2 條：① 內建 `request` GET `/api/Addresss` 斷言 `status()` 為 401；② `authRequest` POST `{ ...address, zipCode: '123456789' }` → 400 → `errors` 長度 1、`errors[0].field` 為 `'zipCode'` → GET 清單長度 0。`address` 物件是從 `address.api.spec.js` 複製一份（兩檔重複，之後可考慮抽到 `test-data/`）。兩條都做過反向驗證（401→200、9 字→8 字 Received 201）。`--project=api` 共 9 條全綠，lint／Prettier 過。
- 前面完成的：`fixtures/api.js`（`authSession` 交 `{ token, bid }`、`authRequest` 帶 Bearer）；`tests/address.api.spec.js` 4 條（使用者跳過反向驗證，破壞測試 13 時補看紅燈）；`tests/basket.api.spec.js` 3 條。
- 探針實測（2026-12-11）：地址 `zipCode` 1～8 字可存、9 字與空字串 400；`mobileNum` 非整數 400；`/api/Cards` 的 `cardNum` 非整數或太短、`expMonth` 13 也回 400；400 回應格式 `{ message, errors: [{ field, message }] }`。沒 token 時 `/api/Addresss`、`/api/Cards` 回 401 JSON、`/rest/basket/:id`、`/api/BasketItems` 回 401 HTML 錯誤頁。註冊 `/api/Users` 不檢查 email 格式（`not-an-email` 也 201），重複 email 回 400。

學習筆記在 qa-knowledge-base repo（見第 5 節），本步驟已寫入並 push（`ffb8b8d`）。舊線上文件的內容還沒搬，等使用者貼過來。
使用者打字有時注音沒切（如 `g;4fm4xk7`＝「上去了」、「兩宏」＝兩紅），照注音解讀即可。
探針由 AI 代跑，把實測結果整理給使用者看（使用者覺得手動查 DevTools 太花時間）。
正式測試要用 `test.skip` 時，`no-skipped-test` 會讓 lint 紅（`--max-warnings 0`），到時再決定規則怎麼設。
寫新方法時提醒：lint 抓不到漏掉自己寫的方法前面的 `await`（`authRequest.post` 也抓不到）。給範例時要寫明「這只是說明，不用貼」。提示直接說要改哪一行、改成什麼結構最有效；新語法給「例子 → 要換的位置對照表」最有效；紅燈時把錯誤分類、列行號、指「同檔已綠的那條」對照最有效。
使用者常見的錯：拼字、少打符號（`...`、`-m` 的 `-`、網址的 `/`）、`expect()` 忘了放對象、排版（交給 `npm run format`）、修題時整段還原而忽略題目條件、改一處時連帶改到不該改的（`[0]`）、沒照抄已綠的那條而憑記憶重寫、骨架的說明文字原樣貼進程式。
使用者對「兩段程式同時跑、用 Promise 互相通知」需要時間軸圖（兩欄：測試本體／route 回呼）才看懂，抽象說明不夠。
使用者「怎麼防」答不出來時，整理成三招最好懂：觸發前登記、斷言要分得出真假、反向驗證。
使用者有時會說「跳過」反向驗證，尊重並記下，AI 口頭整理會看到的結果即可。
→ 下一步（新視窗）：Milestone 13【破壞測試 13：測試依賴上一條建的資料，平行跑互相踩】。先確認 `git status` 乾淨（請使用者 commit），再植入一個 bug（例如把某條 API 測試改成用模組層級變數接上一條建的地址 id，或改用共用帳號），讓 `--workers=1` 綠、`--workers=4` 紅，請使用者找出並修正，最後 `git diff` 說出「Bug 是什麼、為什麼會壞、怎麼防」。

### 環境現況

- Windows 11 Home；Node.js v24.19.0；Git 2.56.0；沒有 GitHub CLI（`gh`）。
- Docker Desktop（WSL 2）不在預設路徑，要請使用者自己從開始選單打開。Juice Shop 容器名 `juice-shop`（`-p 127.0.0.1:3000:3000`），開關用 `docker start juice-shop` / `docker stop juice-shop`。沒開會報 `ECONNREFUSED`；剛重啟還沒起來會報 `ERR_EMPTY_RESPONSE`，等 curl 回 200 再跑。
- 專案 `%USERPROFILE%\learning`，分支 `main` 追蹤 `origin/main`。repo：https://github.com/tengliwei/playwright-juice-shop ；線上報告：https://tengliwei.github.io/playwright-juice-shop/
- 學習筆記 repo clone 在 `%USERPROFILE%\qa-knowledge-base`（分支 `main`，Git 身分同上用 `--local`）。使用者家裡另有一份副本，兩邊都會改，所以寫之前先 `git pull`。
- Git 身分只設在本專案（`--local`）：name `colin`，email 用 GitHub noreply（帳號 `tengliwei`）。`.env`、`.auth/` 在 `.gitignore`；`CLAUDE.md` 從 `65c9ed4` 起納入版控（路徑寫 `%USERPROFILE%`），改完要 commit，跑 `npm run format` 也會排版到它。
- ⚠️ Smart App Control 開著，會擋 Playwright 自帶的 Chromium（`spawn UNKNOWN`）：本機用 `channel: 'chrome'`，UI 模式加 `--ui-host=127.0.0.1`，CI 用自帶 Chromium。不要關掉它。
- `playwright.config.js`：`.env` 存在才 `loadEnvFile`；baseURL／TEST_PASSWORD 用 `||` 給預設值；workers 本機 4、CI 1；reporter list＋html（CI 不開）；trace/video/screenshot 失敗才留；setup project 產 `.auth/`。
- 結構：`pages/`（BasePage、LoginPage、RegisterPage、ProfilePage、BasketPage、SearchPage、CheckoutPage、ComplaintPage、ScoreBoardPage、AboutPage）、`fixtures/pages.js`（Page Object、`newUser` API 註冊、`context` 預先同意 cookie）、`fixtures/api.js`（`authSession`、`authRequest`、自訂斷言 `toMatchSchema`）、`schemas/`（Zod schema）、`tests/`（API 測試用 `.api.spec.js` 結尾）、`test-data/`、`.github/workflows/playwright.yml`（lint → test → deploy 到 Pages）。整套 `npm test` 32 條（含 setup，2026-12-08 加 API 測試後）。`test-data/products.har` 是手改過的錄製檔，重錄會蓋掉 `HAR Apple Juice`。
- 全專案已統一 LF（`.gitattributes`＋Prettier）；npm scripts：`test`、`lint`、`format`、`format:check`。`.prettierrc.json`：singleQuote、printWidth 120。
- 這台電腦的 `python` 是 Windows 空殼捷徑，不會真的執行。
