<h1 align="center">
    <img width="120" height="120" src="../pic/logo.svg" alt=""><br>
    hoyolab-auto-sign for Node.js
</h1>

A lightweight, secure, and free script that automatically collects HoYoLAB daily check-in rewards with Node.js.\
Supports Genshin Impact, Honkai Impact 3rd, Honkai: Star Rail, Tears of Themis, Zenless Zone Zero, and Petit Planet. Supports multiple accounts.

## Features
* **Lightweight** - The script only requires minimal configuration and is just about 120 lines of code. Nothing needs to be installed.
* **Secure** - The script runs on your own computer or server, and your cookies stay on your own machine.
* **Free** - Node.js is free and open source.
* **Simple** - The script runs without a browser and can notify you through Discord, Telegram or both.

## Setup
1. Install [Node.js](https://nodejs.org/) 22 or later.
2. Download this repository. The script only uses built-in Node.js features. `package.json` only marks this folder as ES modules, so there is nothing to install.
3. Copy `.env.example` to `.env` in this folder and fill in your settings as described below.
   `main.js` loads `.env` automatically. You can also set the same variables in your system or scheduler, which take precedence over `.env`.
4. Run `node main.js` in this folder, or `node nodejs/main.js` from the repository root.
   Each run checks the selected games once and exits. Confirm that each game shows `OK` or an already-checked-in message.
5. Schedule the command to run once a day with Task Scheduler (Windows), cron (Linux) or launchd (macOS).
   Recommended to choose any off-peak time between 0900 to 1500.

## Configuration

Set `HOYOLAB_PROFILES` to a JSON array. Use double quotes for keys and strings. In `.env`, write the array on one line and wrap it in single quotes, as in `.env.example`.

```json
[
  {
    "token": "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    "genshin": true,
    "honkai_star_rail": true,
    "honkai_3": false,
    "tears_of_themis": false,
    "tears_of_themis_server": "global",
    "zenless_zone_zero": false,
    "petit_planet": false,
    "accountName": "YOUR NICKNAME"
  }
]
```

* Replace the `token` in the example with your own cookie. See the instructions below for how to get it.
* If you have multiple accounts, add one object per account to the array, each with its own `token`.
* Set `HOYOLAB_LANG` to choose the language of the results: `en-us` (default), `zh-tw`, `zh-cn`, `ru-ru`, `ja-jp` or `ko-kr`.

> [!IMPORTANT]
> HoYoLAB has changed the cookie to HttpOnly cookie. Please use the method of manually copying the cookie to obtain the ltoken_v2 and ltuid_v2.\
> Keep cookies out of Git, command history, screenshots and public logs. `.gitignore` in this folder keeps `.env` out of Git.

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

5. Paste the entire line into the account's `token` in `HOYOLAB_PROFILES`, inside the double quotes.

6. Run `node main.js` and check the console for each game. `OK` or an already-checked-in message indicates success.

If either row is missing, confirm you are signed in, select the HoYoLAB domain and reload. If several games report login errors, sign in again and update both values. If only one fails, check its character and server first.

<details>
<summary><b>HoYoLAB settings</b></summary>

1. **token** - Please enter the cookie of this account.

   Each account needs its own cookie. See "How to get `token`" above.
   An account without a valid cookie is reported as an error and is not checked.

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

   Enable `tears_of_themis` and choose `"global"` for the global server, `"tw"` for the Traditional Chinese server, or `"both"` for both. The default is `"tw"` when `HOYOLAB_LANG` is `zh-tw`, and `"global"` otherwise.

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
<summary><b>discord notify settings</b></summary>

```text
DISCORD_WEBHOOK=https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB
DISCORD_ID=20000080000000040
```

1. **DISCORD_WEBHOOK** - Please enter the Discord webhook for the server channel to send notify.

   Discord notify is enabled when this variable is not empty.
   You can refer to [this article](https://support.discord.com/hc/en-us/articles/228383668) to create a Discord webhook.
   Once you have finished creating the Discord webhook, you will receive your Discord webhook URL, which like `https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`.

2. **DISCORD_ID** - Please enter your Discord user ID.

   Whether you want to be ping when there is an unsuccessful check-in.
   Your Discord user ID looks like `23456789012345678`.
   You can refer to [this article](https://support.discord.com/hc/en-us/articles/206346498) to find your Discord user ID.
   If you don't want to be pinged, leave this variable empty.

</details>

<details>
<summary><b>telegram notify settings</b></summary>

```text
TELEGRAM_CHAT_ID=1XXXXXXX0
TELEGRAM_BOT_TOKEN=6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko
```

Telegram notify is enabled when both variables are not empty. Discord and Telegram can be used together.

1. **TELEGRAM_CHAT_ID** - Please enter your Telegram ID.

   Use the `/getid` command to find your Telegram user ID by messaging [@IDBot](https://t.me/myidbot).
   Your Telegram ID looks like `123456780`.

2. **TELEGRAM_BOT_TOKEN** - Please enter your Telegram Bot Token.

   Use the `/newbot` command to create a new bot on Telegram by messaging [@BotFather](https://t.me/botfather).
   Once you have finished creating the bot, you will receive your Telegram Bot Token, which like `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`.
   For more detailed instructions, you can refer to [this article](https://core.telegram.org/bots/features#botfather).

</details>

## Demo
Successful check-ins show `OK`. Repeat check-ins show `Already checked in today`. If any check-in fails, the first line shows only the account name.

Duplicate check-ins count as success. Check-in errors, invalid settings and notification failures return exit code 1, so your scheduler can report them. Complete any CAPTCHA manually on HoYoLAB.

The examples below set the variables in a terminal for a quick test. For daily use, put them in `.env` instead, so your cookies stay out of command history.

<details>
<summary><b>Single HoYoLAB account auto check-in with Discord notification and ping (Linux / macOS).</b></summary>
Enable Genshin Impact and Honkai: Star Rail auto check in, enable Discord notify, ping in Discord when a check-in fails.

```sh
export HOYOLAB_PROFILES='[{"token":"ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;","genshin":true,"honkai_star_rail":true,"accountName":"HuTao"}]'
export DISCORD_WEBHOOK='https://discord.com/api/webhooks/10xxxxxxxxxxxxxxx60/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB'
export DISCORD_ID='240000800000300040'
node main.js
```

```text
Check-in completed for HuTao
Genshin Impact: OK
Honkai: Star Rail: OK
```

</details>

<details>
<summary><b>Two HoYoLAB accounts auto check-in with Telegram notification (Windows PowerShell).</b></summary>
Enable Genshin Impact auto check-in on accountA, Honkai Impact 3rd auto check-in on accountB, enable Telegram notify.

```powershell
$env:HOYOLAB_PROFILES = '[{"token":"ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;","genshin":true,"accountName":"accountA"},{"token":"ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;","honkai_3":true,"accountName":"accountB"}]'
$env:TELEGRAM_CHAT_ID = '1XXXXXXX0'
$env:TELEGRAM_BOT_TOKEN = '6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko'
node main.js
```

```text
Check-in completed for accountA
Genshin Impact: OK
Check-in completed for accountB
Honkai Impact 3rd: OK
```

</details>
