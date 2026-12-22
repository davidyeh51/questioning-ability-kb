# 提問能力知識庫（Questioning Ability Knowledge Base）

專為 **自己、家庭與團隊成員** 打造的「提問能力」共學知識庫。全站以 **繁體中文** 呈現，採用 **麥肯錫顧問風格（金字塔原理）** 進行知識萃取、10 分鐘簡報呈現與原創 SVG 視覺圖解，並部署於 **GitHub Pages**，後端串接 **Supabase**（Google OAuth 登入、管理者／成員角色控管、RLS 行級安全與雲端共學筆記／實戰打卡）。

## 線上網址
- 知識庫首頁：`https://davidyeh51.github.io/questioning-ability-kb/`
- BK01《聰明人都這樣提問》10 分鐘簡報：`decks/bk01-smart-questioning.html`

## 功能特色
1. **可擴充書籍單元架構**：以每本書為一個會議單元（`BK01` 已上線，`BK02–BK04` 預留擴充槽位），管理者可在後台直接新增或修改書單與簡報連結。
2. **即時關鍵字搜尋**：支援跨章節、句式名稱、適用場景、金句與投影片內容即時搜尋，點擊結果可一鍵跳轉至對應投影片頁碼（`#slide=N`）。
3. **10 分鐘麥肯錫風格簡報（15 頁）**：每頁以金字塔「行動結論標題」開頭，搭配原創 SVG 向量圖表、10 分鐘節奏計時器、三段式講者備忘錄（`N` 鍵開啟）、縮圖總覽（`G` 鍵）與列印/PDF 匯出。
4. **Google 帳號登入與權限控管**：
   - 管理者（`admin`）：`davidyeh51@gmail.com`（永久鎖定，無法停用或降級）
   - 使用者（`member`）：家庭與團隊成員由管理者於後台白名單新增與管理
5. **家庭／團隊雲端互動（Supabase）**：共讀筆記、個人重點頁書籤、提問句式實戰打卡紀錄。

## 安全架構
- 前端僅公開 Supabase `URL` 與 `publishable / anon key`，**不含任何 `service_role key`**。
- 全部 `qkb_*` 資料表皆啟用 Row Level Security（RLS），並撤銷 `anon` / `authenticated` 直讀直寫權限。
- 所有資料操作一律透過 `SECURITY DEFINER` RPC 驗證 Google JWT email 白名單與角色。

## 如何擴充下一本書（BK02、BK03...）
1. 在 `decks/` 新增對應的 16:9 簡報檔（例如 `decks/bk02-xxx.html`）。
2. 在 `data/search-index.json` 加入該書的關鍵字索引項目。
3. 以管理者帳號登入首頁 → 開啟「後台管理」→ 編輯 `BK02`（或新增 `BK05`），填入書名、作者、狀態改為 `live` 與簡報路徑。
