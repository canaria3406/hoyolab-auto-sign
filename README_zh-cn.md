<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    hoyolab-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <br><a href="/README_zh-tw.md">繁體中文</a>　<b>简体中文</b>　<a href="/README.md">English</a>　<a href="/README_ru-ru.md">Русский</a>　<a href="/README_ja-jp.md">日本語</a>　<a href="/README_ko-kr.md">한국어</a>
</p>

hoyolab自动签到script，每月约可自动领取60石，堪比蚊子腿。\
支持 原神、崩坏：星穹铁道、崩坏3、未定事件簿、绝区零、星布谷地。支持多账号。

## 特色
* **轻巧** - 仅需少量的设置即可运作，代码仅约100行
* **安全** - 自行部署至Google Apps Script，不必担心数据泄露的问题
* **免费** - Google Apps Script目前是免费使用的佛心服务
* **简单** - 无须电脑浏览器即可自动帮你签到，并由 Discord 或 Telegram 自动通知

## 配置
1. 进入[Google Apps Script](https://script.google.com/home/start)，新增项目，名称可自订。
2. 选择编辑器，粘贴代码( [Discord版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_zh-cn.gs) / [Telegram版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_zh-cn.gs) )，并参考下述说明配置config文件，完成后保存。
3. 在上方选择main、点击上方的[**执行**]，并授予权限，确认配置是否正确(开始执行>执行完毕)。
4. 在左侧选择触发条件，新增触发条件
   选择您要执行的功能: main
   选择活动来源: 时间驱动
   选择时间型触发条件类型: 日计时器
   选择时段: 自行选择，建议选择0900~1500之离峰任意时段

## config文件设置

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
    accountName: "你的名字"
  }
];
```

* 请修改示例中的 `token`，替换成你自己的 Cookie，获取方法请见下方说明。
* 你可以使用脚本属性保存 `token`、`discordWebhook`、`telegramBotToken`、`myTelegramID`。所有值均优先读取脚本属性，若使用脚本属性，请将代码中对应的值改为 `""`。
* 多账号用户请勿使用脚本属性保存 `token`，请在每个账号的 `token` 中分别填入该账号的 Cookie。

> [!IMPORTANT]
> HoYoLAB 已将 cookie 变更为 HttpOnly cookie。请改用手动方式复制cookie，以获取ltoken_v2和ltuid_v2。\
> 请勿在公开代码、截图或讨论区中泄露 Cookie，也不要与他人共享包含凭据的脚本项目。

**如何获取 `token`**

`token` 的值由同一个 HoYoLAB 账号的两个 Cookie 组成。

1. 在电脑浏览器中登录 [HoYoLAB](https://www.hoyolab.com/home)，确认右上角是需要签到的账号。首次使用建议先进入游戏的「签到」页面，手动签到一次。
2. 在 HoYoLAB 标签页按 `F12`，或右键点击页面选择「检查」。根据浏览器打开 Cookie 列表。
   - **Chrome / Edge** — 「应用」（Application，找不到时展开 `»`）→「存储」（Storage）→ Cookies → `https://www.hoyolab.com`。
   - **Firefox** — 「存储」（Storage）→ Cookies → `https://www.hoyolab.com`。
3. 在筛选框输入 `v2`。依次点击「名称」为 `ltoken_v2` 和 `ltuid_v2` 的两行，分别复制完整的「值」（Value）。如果表格显示 `…`，请从下方详情中复制。保留 `ltoken_v2` 开头的 `v2_`，`ltuid_v2` 请使用 Cookie 里的值，不要填写游戏 UID。
4. 将下方示例中 `ltoken_v2=` 和 `ltuid_v2=` 后面的值，分别替换为刚才复制的值。保留名称、等号和英文分号，整串写成一行。不要添加引号、`Cookie:` 前缀或其他 Cookie。

   ```text
   ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;
   ```

5. 将这一行填入代码中的 `token`。若使用脚本属性，请打开 Google Apps Script 的「项目设置 → 脚本属性 → 添加脚本属性」，属性名称填 `token`，值粘贴整行 Cookie，点击「保存脚本属性」。
6. 运行 `main` 并查看每款游戏的执行日志。显示 `OK` 或「已经签到过了」表示成功。

找不到字段时，请确认已登录并选中 HoYoLAB 域名，然后刷新页面。如果多款游戏都提示登录失败，请重新登录并更新这两个值。只有一款游戏失败时，先检查该游戏的角色和服务器。

<details>
<summary><b>hoyolab 设置</b></summary>

1. **token**

   单账号可留空，程序会读取脚本属性 `token`。多账号请在各自的 `token` 中填入对应账号的 Cookie。缺少 Cookie 会报错。

2. **genshin**

   是否要进行 **原神** 的自动签到。若要进行自动签到则为true，若不要请填入false，或删除此行。
   若您没有游玩**原神**，或账号未绑定uid，请填写false，或删除此行。

3. **honkai_star_rail**

   是否要进行 **崩坏：星穹铁道** 的自动签到。若要进行自动签到则为true，若不要请填入false，或删除此行。
   若您没有游玩**崩坏：星穹铁道**，或账号未绑定uid，请填写false，或删除此行。

4. **honkai_3**

   是否要进行 **崩坏3** 的自动签到。若要进行自动签到则为true，若不要请填入false，或删除此行。
   若您没有游玩**崩坏3**，或账号未绑定uid，请填写false，或删除此行。

5. **tears_of_themis**

   是否要进行 **未定事件簿** 的自动签到。若要进行自动签到则为true，若不要请填入false，或删除此行。
   若您没有游玩**未定事件簿**，或账号未绑定uid，请填写false，或删除此行。

6. **tears_of_themis_server**

   启用未定事件簿后，填入 `"tw"` 签到繁中服、`"global"` 签到国际服，或 `"both"` 签到两个服务器。繁中版默认为 `"tw"`，其他语言默认为 `"global"`。

7. **zenless_zone_zero**

   是否要进行 **绝区零** 的自动签到。若要进行自动签到则为true，若不要请填入false，或删除此行。
   若您没有游玩**绝区零**，或账号未绑定uid，请填写false，或删除此行。

8. **petit_planet**

   是否要进行 **星布谷地** 的自动签到。若要进行自动签到则为true，若不需要请填入false，或删除此行。

9. **accountName** - 请输入你的昵称

   请输入你的Hoyolab昵称或游戏内昵称，供通知使用。

</details>

<details>
<summary><b>discord 通知设置 (适用于 <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_zh-cn.gs">Discord版</a>)</b></summary>

```javascript
const discord_notify = true
const myDiscordID = "20000080000000040"
const discordWebhook = "https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```

1. **discord_notify**

   是否要进行Discord的自动签到通知。
   若要进行自动签到通知则为true，若不要请填入false。

2. **myDiscordID** - 请填入自己的 Discord ID

   如果希望在执行失败时被tag，请填入自己的 Discord ID。
   你的 Discord ID 看起来会像`23456789012345678`，复制ID并填入"引号内"即可。
   Discord ID 取得方法可参考[此篇文章](https://www.tech-girlz.com/2022/02/discord-user-id-user-link.html)。
   若您不希望被tag，请让"引号内"保持空白。

3. **discordWebhook** - 请填入发送通知的服务器频道之 Discord Webhook

   Discord Webhook 建立方式可参考[此篇文章](https://help.tumblr.com/hc/zh-hk/articles/4421081082775-Discord-Webhook)。
   当你建立 Discord Webhook 后，您会取得 Discord Webhook 网址，看起来会像`https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`。
   复制 Webhook 网址 并填入"引号内"即可。

</details>

<details>
<summary><b>telegram 通知设置 (适用于 <a href="https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_zh-cn.gs">Telegram版</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```

1. **telegram_notify**

   是否要进行Telegram的自动签到通知。若要进行自动签到通知则为true，若不要请填入false。

2. **myTelegramID** - 请填入您的 Telegram ID.

   向 [@IDBot](https://t.me/myidbot) 发送 `/getid` 指令以取得您的 Telegram ID，
   你的 Telegram ID 看起来会像`123456780`，复制并填入"引号内"即可。

3. **telegramBotToken** - 请填入您的 Telegram Bot Token.

   向 [@BotFather](https://t.me/botfather) 发送 `/newbot` 指令以建立新的 Telegram Bot。
   当你建立 Telegram Bot 后，您会取得 Telegram Bot Token，看起来会像`110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`。
   复制Token并填入"引号内"即可。
   你可以参考[此篇文章](https://core.telegram.org/bots/features#botfather)以获得更详细的说明。

</details>

## Demo

```text
胡桃 的自动签到作业已完成
原神: OK
崩坏：星穹铁道: 你已经签到过了~
```

若有游戏签到失败，首行只显示账号名称。

<details>
<summary><b>示例 单账号自动签到、进行 Discord 通知、进行 Discord tag</b></summary>
进行原神及星穹铁道自动签到、进行 Discord 通知、进行 Discord tag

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
<summary><b>示例 双账号自动签到、进行 Telegram 通知</b></summary>
以账号A进行原神自动签到、以账号B进行崩坏3自动签到、进行 Telegram 通知

```javascript
const profiles = [
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    genshin: true,
    accountName: "账号A"
  },
  {
    token: "ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;",
    honkai_3: true,
    accountName: "账号B"
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```
![image](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/pic/Z03.png)

</details>

## Changelog
2022-12-30 项目公开\
2023-04-27 新增 崩坏：星穹铁道、崩坏3 支持\
2023-04-27 新增 Discord 通知开关\
2023-05-12 更新 getToken 函式 [#2](https://github.com/canaria3406/hoyolab-auto-sign/pull/2)\
2023-05-12 新增 Telegram 版本 [#3](https://github.com/canaria3406/hoyolab-auto-sign/pull/3)\
2023-05-13 支持多账号 [#4](https://github.com/canaria3406/hoyolab-auto-sign/pull/4)\
2024-07-10 新增 绝区零、未定事件簿 支持 [#45](https://github.com/canaria3406/hoyolab-auto-sign/pull/45)\
2024-11-21 修复绝区零签到，支持各游戏的请求头 [#55](https://github.com/canaria3406/hoyolab-auto-sign/pull/55)\
2026-12-19 新增星布谷地签到及未定事件簿服务器设置，补齐六种语言的 Discord、Telegram 版本 [#64](https://github.com/canaria3406/hoyolab-auto-sign/pull/64)
