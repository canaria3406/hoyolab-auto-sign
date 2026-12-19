<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    hoyolab-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <br><a href="/README_zh-tw.md">繁體中文</a>　<a href="/README_zh-cn.md">简体中文</a>　<b>English</b>　<a href="/README_ru-ru.md">Русский</a>　<a href="/README_ja-jp.md">日本語</a>　<a href="/README_ko-kr.md">한국어</a>
</p>

A lightweight, secure, and free script that automatically collect HoYoLAB daily check in rewards.\
Supports Genshin Impact, Honkai Impact 3rd, Honkai: Star Rail, Tears of Themis, Zenless Zone Zero, and Petit Planet. Support multiple accounts.

## Features
* **Lightweight** - The script only requires minimal configuration and is just about 100 lines of code.
* **Secure** - The script can be self-deployed to Google Apps Script, no worries about data leaks.
* **Free** - Google Apps Script is currently a free service.
* **Simple** - The script can run without a browser and will automatically notify you through Discord or Telegram.

## Setup
1. Go to [Google Apps Script](https://script.google.com/home/start) and create a new project with your custom name.
2. Select the editor and paste the code( [Discord version](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord.gs) / [Telegram version](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram.gs) ). Refer to the instructions below to configure the config file and save it.
3. Select "main" and click the "Run" button at the top.
   Grant the necessary permissions and confirm that the configuration is correct (Execution started > completed).
4. Click the trigger button on the left side and add a new trigger.
   Select the function to run: main
   Select the event source: Time-driven
   Select the type of time based trigger: Day timer
   Select the time of day: recommended to choose any off-peak time between 0900 to 1500.

## Configuration

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    honkai_star_rail: true,
    honkai_3: false,
    tears_of_themis: false,
    tears_of_themis_server: "global",
    zenless_zone_zero: false,
    petit_planet: false,
    accountName: "YOUR NICKNAME"
  }
];
```

* Replace the `token` in the example with your own cookie. See the instructions below for how to get it.
* You can store `token`, `discordWebhook`, `telegramBotToken` and `myTelegramID` in Script Properties. The `myTelegramID` property takes precedence over the value in the code. For the other properties, set the matching values in the code to `""`.
* If you have multiple accounts, do not store `token` in Script Properties. Enter each account’s own cookie in its `token`.

> [!IMPORTANT]
> HoYoLAB has changed the cookie to HttpOnly cookie. Please use the method of manually copying the cookie to obtain the ltoken_v2 and ltuid_v2.\
> Keep cookies out of published code, screenshots and discussions. Keep the script project private.

**How to get `token`**

The value of `token` combines two cookies from the same HoYoLAB account.

1. Sign in to [HoYoLAB](https://www.hoyolab.com/home) in a desktop browser. Check the account in the upper right. For the first run, open the game’s Check-In page and try checking in manually.
2. On the HoYoLAB tab, press `F12` or right-click the page and select **Inspect**. Open the cookie list for your browser.
   - **Chrome / Edge** — **Application** (look under `»` if hidden) → **Storage → Cookies → `https://www.hoyolab.com`**.
   - **Firefox** — **Storage → Cookies → `https://www.hoyolab.com`**.
3. Filter by `v2`. Select the rows named `ltoken_v2` and `ltuid_v2` in turn and copy each complete **Value**. If the table shows `…`, copy from the details pane below it. Keep the `v2_` prefix of `ltoken_v2`. Use the `ltuid_v2` cookie value, never your in-game UID.
4. In the example below, replace the values after `ltoken_v2=` and `ltuid_v2=` with those values, respectively. Keep both names, equals signs and semicolons on one line. Omit quotes, the `Cookie:` prefix and all other cookies.

   ```text
   ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;
   ```

5. Paste the entire line into `token` in the code. To use Script Properties instead, open **Project Settings → Script Properties → Add script property** in Google Apps Script, enter `token` as the property name, paste the entire line as its value and click **Save script properties**.
6. Run `main` and check the execution log for each game. `OK` or an already-checked-in message indicates success.

If either row is missing, confirm you are signed in, select the HoYoLAB domain and reload. If several games report login errors, sign in again and update both values. If only one fails, check its character and server first.

<details>
<summary><b>HoYoLAB settings</b></summary>

1. **token**

   For one account, leave this blank to read the `token` script property. For multiple accounts, enter each account’s cookie in its own `token` field. A missing cookie raises an error.

2. **genshin**

   Whether to enable auto check in for Genshin Impact.
   If you want, set it to true. If not, please set it to false, or delete this line.
   If you do not play Genshin Impact, or your account is not bound to an uid, please set it to false, or delete this line.

3. **honkai_star_rail**

   Whether to enable auto check in for Honkai: Star Rail.
   If you want, set it to true. If not, please set it to false, or delete this line.
   If you do not play Honkai: Star Rail, or your account is not bound to an uid, please set it to false, or delete this line.

4. **honkai_3**

   Whether to enable auto check in for Honkai Impact 3rd.
   If you want, set it to true. If not, please set it to false, or delete this line.
   If you do not play Honkai Impact 3rd, or your account is not bound to an uid, please set it to false, or delete this line.

5. **tears_of_themis**

   Whether to enable auto check in for Tears of Themis.
   If you want, set it to true. If not, please set it to false, or delete this line.
   If you do not play Tears of Themis, or your account is not bound to an uid, please set it to false, or delete this line.

6. **tears_of_themis_server**

   Enable `tears_of_themis` and choose `"global"` for the global server, `"tw"` for the Traditional Chinese server, or `"both"` for both. The Traditional Chinese script defaults to `"tw"`. All other languages default to `"global"`.

7. **zenless_zone_zero**

   Whether to enable auto check in for Zenless Zone Zero.
   If you want, set it to true. If not, please set it to false, or delete this line.
   If you do not play Zenless Zone Zero, or your account is not bound to an uid, please set it to false, or delete this line.

8. **petit_planet**

   Set to true to enable auto check-in for Petit Planet. Otherwise, set it to false or delete this line.

9. **accountName** - Please enter your customized nickname.

   Please enter your customized HoYoLAB or in-game nickname here.

</details>

<details>
<summary><b>discord notify settings (only for <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord.gs">Discord version</a>)</b></summary>

```javascript
const discord_notify = true
const myDiscordID = "20000080000000040"
const discordWebhook = "https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```

1. **discord_notify**

   Whether to enable Discord notify.
   If you want to enable auto check-in notify, set it to true. If not, please set it to false.

2. **myDiscordID** - Please enter your Discord user ID.

   Whether you want to be ping when there is an unsuccessful check-in.
   Copy your Discord user ID which like `23456789012345678` and fill it in "quotes".
   You can refer to [this article](https://support.discord.com/hc/en-us/articles/206346498) to find your Discord user ID.
   If you don't want to be pinged, leave the "quotes" empty.

3. **discordWebhook** - Please enter the Discord webhook for the server channel to send notify.

   You can refer to [this article](https://support.discord.com/hc/en-us/articles/228383668) to create a Discord webhook.
   Once you have finished creating the Discord webhook, you will receive your Discord webhook URL, which like `https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`.
   Copy the webhook URL and paste it in "quotes".

</details>

<details>
<summary><b>telegram notify settings (only for <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram.gs">Telegram version</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```

1. **telegram_notify**

   Whether to enable Telegram notify.
   If you want to enable auto check in notify, set it to true. If not, please set it to false.

2. **myTelegramID** - Please enter your Telegram ID.

   Use the `/getid` command to find your Telegram user ID by messaging [@IDBot](https://t.me/myidbot).
   Copy your Telegram ID which like `123456780` and fill it in "quotes".

3. **telegramBotToken** - Please enter your Telegram Bot Token.

   Use the `/newbot` command to create a new bot on Telegram by messaging [@BotFather](https://t.me/botfather).
   Once you have finished creating the bot, you will receive your Telegram Bot Token, which like `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`.
   Copy your Telegram Bot Token and fill it in "quotes".
   For more detailed instructions, you can refer to [this article](https://core.telegram.org/bots/features#botfather).

</details>

## Demo
If the auto check in process is success, it will send "OK".
If you have already check in today, it will send "Traveler/Trailblazer/Captain, you've already checked in today"

<details>
<summary><b>Single HoYoLAB account auto check-in with Discord notification and ping.</b></summary>
Enable Genshin Impact and Honkai: Star Rail auto check in, enable Discord notify, ping in Discord.

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    honkai_star_rail: true,
    accountName: "HuTao"
  }
];

const discord_notify = true
const myDiscordID = "240000800000300040"
const discordWebhook = "https://discord.com/api/webhooks/10xxxxxxxxxxxxxxx60/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```
![image](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/pic/E02.png)

</details>

<details>
<summary><b>Two HoYoLAB accounts auto check-in with Telegram notification.</b></summary>
Enable Genshin Impact auto check-in on accountA, Honkai Impact 3rd auto check-in on accountB, enable Telegram notify.

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    accountName: "accountA"
  },
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    honkai_3: true,
    accountName: "accountB"
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```
![image](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/pic/E03.png)

</details>

## Changelog
2022-12-30 Project launched.\
2023-04-27 Add support for Honkai Impact 3rd, and Honkai: Star Rail.\
2023-04-27 Add switch for Discord notify.\
2023-05-12 Update get token process. [#2](https://github.com/canaria3406/hoyolab-auto-sign/pull/2)\
2023-05-12 Add Telegram notify support. [#3](https://github.com/canaria3406/hoyolab-auto-sign/pull/3)\
2023-05-13 Support multiple HoYoLAB accounts. [#4](https://github.com/canaria3406/hoyolab-auto-sign/pull/4)\
2024-07-10 Add support for Zenless Zone Zero and Tears of Themis. [#45](https://github.com/canaria3406/hoyolab-auto-sign/pull/45)\
2024-11-21 Fix Zenless Zone Zero check-in and support per-game headers. [#55](https://github.com/canaria3406/hoyolab-auto-sign/pull/55)\
2026-12-19 Add Petit Planet, server selection for Tears of Themis, and Discord and Telegram scripts in six languages. [#64](https://github.com/canaria3406/hoyolab-auto-sign/pull/64)
