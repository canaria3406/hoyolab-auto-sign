<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    hoyolab-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <br><b>繁體中文</b>　<a href="/README_zh-cn.md">简体中文</a>　<a href="/README.md">English</a>　<a href="/README_ru-ru.md">Русский</a>　<a href="/README_ja-jp.md">日本語</a>　<a href="/README_ko-kr.md">한국어</a>
</p>

hoyolab自動簽到script，每月約可自動領取60石，堪比蚊子腿。\
支援 原神、崩壞：星穹鐵道、崩壞3rd、未定事件簿、絕區零、星布谷地。支援多帳號。

## 特色
* **輕巧** - 僅需少量的設定即可運作，程式碼僅約100行
* **安全** - 自行部署至Google Apps Script，不必擔心資料外洩的問題
* **免費** - Google Apps Script目前是免費使用的佛心服務
* **簡單** - 無須電腦瀏覽器即可自動幫你簽到，並由 Discord 或 Telegram 自動通知

## 配置
1. 進入[Google Apps Script](https://script.google.com/home/start)，新增專案，名稱可自訂。
2. 選擇編輯器，貼上程式碼( [Discord版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_zh-tw.gs) / [Telegram版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_zh-tw.gs) )，並參考下述說明配置config檔，完成後儲存。
3. 在上方選擇main、點選上方的[**執行**]，並授予權限，確認配置是否正確(開始執行>執行完畢)。
4. 在左側選擇觸發條件，新增觸發條件
   選擇您要執行的功能: main
   選取活動來源: 時間驅動
   選取時間型觸發條件類型: 日計時器
   選取時段: 自行選擇，建議選擇0900~1500之離峰任意時段

## config檔設定

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    honkai_star_rail: true,
    honkai_3: false,
    tears_of_themis: false,
    tears_of_themis_server: "tw",
    zenless_zone_zero: false,
    petit_planet: false,
    accountName: "你的名字"
  }
];
```

* 請修改範例中的 `token`，替換成你自己的 Cookie，取得方式請見下方說明。
* 你可以使用指令碼屬性儲存 `token`、`discordWebhook`、`telegramBotToken`、`myTelegramID`。所有數值皆會優先讀取指令碼屬性，若使用指令碼屬性，請將程式中對應的值改成 `""`。
* 多帳號使用者請勿使用指令碼屬性儲存 `token`，請在每個帳號的 `token` 分別填入該帳號的 Cookie。

> [!IMPORTANT]
> HoYoLAB 已將 cookie 變更為 HttpOnly cookie。請改用手動方式複製cookie，以取得ltoken_v2和ltuid_v2。\
> 請勿將 Cookie 貼到公開程式碼、截圖或討論區，也不要與他人共用含有憑證的指令碼專案。

**如何取得 `token`**

`token` 的值由同一個 HoYoLAB 帳號的兩個 Cookie 組成。

1. 在電腦瀏覽器登入 [HoYoLAB](https://www.hoyolab.com/home)，確認右上角是要簽到的帳號。首次使用建議先進入遊戲的「簽到」頁面，手動簽到一次。
2. 在 HoYoLAB 分頁按 `F12`，或在頁面上按右鍵選「檢查」。依瀏覽器開啟 Cookie 清單。
   - **Chrome / Edge** — 「應用程式」（Application，若看不到請展開 `»`）→「儲存空間」（Storage）→ Cookies → `https://www.hoyolab.com`。
   - **Firefox** — 「儲存空間」（Storage）→ Cookies → `https://www.hoyolab.com`。
3. 在篩選欄輸入 `v2`。依序點選「名稱」為 `ltoken_v2` 和 `ltuid_v2` 的兩列，分別複製完整的「值」（Value）。若表格顯示 `…`，請從下方詳細資料複製。保留 `ltoken_v2` 開頭的 `v2_`，`ltuid_v2` 請用 Cookie 裡的值，勿填遊戲 UID。
4. 將下方範例中 `ltoken_v2=` 和 `ltuid_v2=` 後面的值，分別換成剛剛複製的值。保留名稱、等號和半形分號，整串寫成一行。不要加引號、`Cookie:` 前綴或其他 Cookie。

   ```text
   ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;
   ```

5. 將這一行填入程式中的 `token`。若使用指令碼屬性，請開啟 Google Apps Script 的「專案設定 → 指令碼屬性 → 新增指令碼屬性」，屬性名稱填 `token`，值貼上整行 Cookie，按「儲存指令碼屬性」。
6. 執行 `main` 並檢查每款遊戲的執行記錄。顯示 `OK` 或「已經簽到過了」代表成功。

找不到欄位時，請確認已登入、選到 HoYoLAB 網域，再重新整理頁面。若多款遊戲都顯示登入失敗，請重新登入並更新這兩個值。只有一款失敗時，先確認該遊戲的角色與伺服器。

<details>
<summary><b>hoyolab 設定</b></summary>

1. **token**

   單帳號可留空，程式會讀取指令碼屬性 `token`。多帳號請在各自的 `token` 填入該帳號的 Cookie。缺少 Cookie 會報錯。

2. **genshin**

   是否要進行 **原神** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。
   若您沒有遊玩**原神**，或帳號未綁定uid，請填寫false，或刪除此行。

3. **honkai_star_rail**

   是否要進行 **崩壞：星穹鐵道** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。
   若您沒有遊玩**崩壞：星穹鐵道**，或帳號未綁定uid，請填寫false，或刪除此行。

4. **honkai_3**

   是否要進行 **崩壞3rd** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。
   若您沒有遊玩**崩壞3rd**，或帳號未綁定uid，請填寫false，或刪除此行。

5. **tears_of_themis**

   是否要進行 **未定事件簿** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。
   若您沒有遊玩**未定事件簿**，或帳號未綁定uid，請填寫false，或刪除此行。

6. **tears_of_themis_server**

   啟用未定事件簿後，填入 `"tw"` 簽到繁中服、`"global"` 簽到國際服，或 `"both"` 簽到兩服。繁中版預設為 `"tw"`，其他語言預設為 `"global"`。

7. **zenless_zone_zero**

   是否要進行 **絕區零** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。
   若您沒有遊玩**絕區零**，或帳號未綁定uid，請填寫false，或刪除此行。

8. **petit_planet**

   是否要進行 **星布谷地** 的自動簽到。若要進行自動簽到則為true，若不要請填入false，或刪除此行。

9. **accountName** - 請輸入你的暱稱

   請輸入你的Hoyolab暱稱或遊戲內暱稱，供通知使用。

</details>

<details>
<summary><b>discord 通知設定 (適用於 <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_zh-tw.gs">Discord版</a>)</b></summary>

```javascript
const discord_notify = true
const myDiscordID = "20000080000000040"
const discordWebhook = "https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```

1. **discord_notify**

   是否要進行Discord的自動簽到通知。
   若要進行自動簽到通知則為true，若不要請填入false。

2. **myDiscordID** - 請填入自己的 Discord ID

   如果希望在執行失敗時被tag，請填入自己的 Discord ID。
   你的 Discord ID 看起來會像`23456789012345678`，複製ID並填入"引號內"即可。
   Discord ID 取得方法可參考[此篇文章](https://www.tech-girlz.com/2022/02/discord-user-id-user-link.html)。
   若您不希望被tag，請讓"引號內"保持空白。

3. **discordWebhook** - 請填入發送通知的伺服器頻道之 Discord Webhook

   Discord Webhook 建立方式可參考[此篇文章](https://help.tumblr.com/hc/zh-hk/articles/4421081082775-Discord-Webhook)。
   當你建立 Discord Webhook 後，您會取得 Discord Webhook 網址，看起來會像`https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`。
   複製 Webhook 網址 並填入"引號內"即可。

</details>

<details>
<summary><b>telegram 通知設定 (適用於 <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_zh-tw.gs">Telegram版</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```

1. **telegram_notify**

   是否要進行Telegram的自動簽到通知。若要進行自動簽到通知則為true，若不要請填入false。

2. **myTelegramID** - 請填入您的 Telegram ID.

   向 [@IDBot](https://t.me/myidbot) 傳送 `/getid` 指令以取得您的 Telegram ID，
   你的 Telegram ID 看起來會像`123456780`，複製並填入"引號內"即可。

3. **telegramBotToken** - 請填入您的 Telegram Bot Token.

   向 [@BotFather](https://t.me/botfather) 傳送 `/newbot` 指令以建立新的 Telegram Bot。
   當你建立 Telegram Bot 後，您會取得 Telegram Bot Token，看起來會像`110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`。
   複製Token並填入"引號內"即可。
   你可以參考[此篇文章](https://core.telegram.org/bots/features#botfather)以獲得更詳細的說明。

</details>

## Demo

```text
胡桃 的自動簽到作業已完成
原神: OK
崩壞：星穹鐵道: 你已經簽到過了~
```

若有遊戲簽到失敗，首行只顯示帳號名稱。

<details>
<summary><b>範例 單帳號自動簽到、進行 Discord 通知、進行 Discord tag</b></summary>
進行原神及星穹鐵道自動簽到、進行 Discord 通知、進行 Discord tag

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    honkai_star_rail: true,
    accountName: "胡桃"
  }
];

const discord_notify = true
const myDiscordID = "240000800000300040"
const discordWebhook = "https://discord.com/api/webhooks/10xxxxxxxxxxxxxxx60/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```
![image](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/pic/Z02.png)

</details>

<details>
<summary><b>範例 雙帳號自動簽到、進行 Telegram 通知</b></summary>
以帳號A進行原神自動簽到、以帳號B進行崩壞3自動簽到、進行 Telegram 通知

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    accountName: "帳號A"
  },
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    honkai_3: true,
    accountName: "帳號B"
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```
![image](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/pic/Z03.png)

</details>

## Changelog
2022-12-30 專案公開\
2023-04-27 新增 崩壞：星穹鐵道、崩壞3rd 支援\
2023-04-27 新增 Discord 通知開關\
2023-05-12 更新 getToken 函式 [#2](https://github.com/canaria3406/hoyolab-auto-sign/pull/2)\
2023-05-12 新增 Telegram 版本 [#3](https://github.com/canaria3406/hoyolab-auto-sign/pull/3)\
2023-05-13 支援多帳號 [#4](https://github.com/canaria3406/hoyolab-auto-sign/pull/4)\
2024-07-10 新增 絕區零、未定事件簿 支援 [#45](https://github.com/canaria3406/hoyolab-auto-sign/pull/45)\
2024-11-21 修正絕區零簽到，支援各遊戲的請求標頭 [#55](https://github.com/canaria3406/hoyolab-auto-sign/pull/55)\
2026-12-19 新增星布谷地簽到及未定事件簿分服設定，補齊六種語言的 Discord、Telegram 版本 [#64](https://github.com/canaria3406/hoyolab-auto-sign/pull/64)
