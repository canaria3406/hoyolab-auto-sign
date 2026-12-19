<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    hoyolab-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <br><a href="/README_zh-tw.md">繁體中文</a>　<a href="/README_zh-cn.md">简体中文</a>　<a href="/README.md">English</a>　<a href="/README_ru-ru.md">Русский</a>　<b>日本語</b>　<a href="/README_ko-kr.md">한국어</a>
</p>

HoYoLAB のログインボーナスを自動で受け取る、軽量で安全な無料スクリプトです。\
原神、崩壊3rd、崩壊：スターレイル、未定事件簿、ゼンレスゾーンゼロ、プチプラネットに対応しています。複数のアカウントを利用できます。

## 特徴
* **軽量** - コードはわずか約 100 行で、最小限の設定で使えます。
* **安全** - ご自身の Google Apps Script にデプロイでき、情報漏えいの心配がありません。
* **無料** - Google Apps Script は現在無料で利用できます。
* **簡単** - ブラウザを開かなくても実行でき、Discord または Telegram に自動で通知します。

## セットアップ
1. [Google Apps Script](https://script.google.com/home/start) で新しいプロジェクトを作成し、好きな名前を付けます。
2. エディタにコード（[Discord 版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_ja-jp.gs) / [Telegram 版](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_ja-jp.gs)）を貼り付け、以下の説明に従って設定し、保存します。
3. 上部で「main」を選び、「実行」をクリックします。
   必要な権限を許可し、設定が正しいことを確認します（実行開始 → 実行完了）。
4. 左側の「トリガー」から新しいトリガーを追加します。
   実行する関数は main を選択します。
   イベントのソースは「時間主導型」を選択します。
   時間ベースのトリガーのタイプは「日付ベースのタイマー」を選択します。
   実行時刻は 9 時から 15 時までの混雑しにくい時間帯をおすすめします。

## 設定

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
    accountName: "ニックネーム"
  }
];
```

* 例の `token` を自分の Cookie に置き換えてください。取得方法は下記をご覧ください。
* `token`、`discordWebhook`、`telegramBotToken`、`myTelegramID` はスクリプト プロパティに保存できます。すべての項目でスクリプト プロパティの値が優先されます。スクリプト プロパティを使う場合は、コード内の対応する値を `""` にしてください。
* 複数アカウントの場合は `token` をスクリプト プロパティに保存せず、各アカウントの `token` にそれぞれの Cookie を入力してください。

> [!IMPORTANT]
> HoYoLAB の Cookie は HttpOnly Cookie に変更されました。Cookie を手動でコピーして ltoken_v2 と ltuid_v2 を取得してください。\
> コードやスクリーンショット、掲示板に Cookie を公開せず、スクリプトのプロジェクトも非公開にしてください。

**`token` の取得方法**

`token` の値は、同じ HoYoLAB アカウントの 2 つの Cookie を組み合わせて作ります。

1. パソコンのブラウザで [HoYoLAB](https://www.hoyolab.com/home) にログインし、右上のアカウントを確認します。初回はゲームのログインボーナス画面を開き、手動での受け取りを試してください。
2. HoYoLAB のタブで `F12` キーを押すか、ページを右クリックして「検証」を選びます。ブラウザに応じて Cookie 一覧を開きます。
   - **Chrome / Edge** — 「アプリケーション」（見当たらない場合は `»`）→「ストレージ」→ Cookie → `https://www.hoyolab.com`。
   - **Firefox** — 「ストレージ」→ Cookie → `https://www.hoyolab.com`。
3. フィルターに `v2` と入力します。`ltoken_v2` と `ltuid_v2` の行を順に選び、それぞれの「値」（Value）をすべてコピーします。表で `…` と省略されている場合は下の詳細欄からコピーします。`ltoken_v2` の先頭の `v2_` は残してください。`ltuid_v2` にはゲーム内 UID ではなく Cookie の値を使います。
4. 下の例の `ltoken_v2=` と `ltuid_v2=` の後ろの値を、コピーした値にそれぞれ置き換えます。名前、等号、半角セミコロンを残し、1 行にまとめます。引用符や `Cookie:`、ほかの Cookie は含めません。

   ```text
   ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;
   ```

5. この 1 行をコード内の `token` に入力します。スクリプト プロパティを使う場合は、Google Apps Script の「プロジェクトの設定 → スクリプト プロパティ → スクリプト プロパティを追加」を開き、名前に `token`、値にこの 1 行を入力して保存します。
6. `main` を実行し、実行ログでゲームごとの結果を確認します。`OK` または「本日分は受け取り済みです」と表示されれば成功です。

目的の行がない場合はログイン状態と HoYoLAB のドメインを確認して再読み込みします。複数のゲームでログインエラーが出る場合は再ログインして両方の値を更新します。1 ゲームだけ失敗する場合はキャラクターとサーバーを確認してください。

<details>
<summary><b>HoYoLAB の設定</b></summary>

1. **token**

   単一アカウントで空欄の場合はスクリプト プロパティ `token` を読み込みます。複数の場合は各アカウントの `token` にそれぞれの Cookie を入力してください。Cookie がない場合はエラーになります。

2. **genshin**

   原神 のログインボーナスを自動で受け取るかどうかを指定します。
   有効にする場合は true、無効にする場合は false にするか、この行を削除します。
   原神 をプレイしていない場合や UID が紐付いていない場合は false にするか、この行を削除してください。

3. **honkai_star_rail**

   崩壊：スターレイル のログインボーナスを自動で受け取るかどうかを指定します。
   有効にする場合は true、無効にする場合は false にするか、この行を削除します。
   崩壊：スターレイル をプレイしていない場合や UID が紐付いていない場合は false にするか、この行を削除してください。

4. **honkai_3**

   崩壊3rd のログインボーナスを自動で受け取るかどうかを指定します。
   有効にする場合は true、無効にする場合は false にするか、この行を削除します。
   崩壊3rd をプレイしていない場合や UID が紐付いていない場合は false にするか、この行を削除してください。

5. **tears_of_themis**

   未定事件簿 のログインボーナスを自動で受け取るかどうかを指定します。
   有効にする場合は true、無効にする場合は false にするか、この行を削除します。
   未定事件簿 をプレイしていない場合や UID が紐付いていない場合は false にするか、この行を削除してください。

6. **tears_of_themis_server**

   `tears_of_themis` を有効にし、グローバル版は `"global"`、繁体字版は `"tw"`、両方は `"both"` を指定します。繁体字版スクリプトの既定値は `"tw"`、他の言語は `"global"` です。

7. **zenless_zone_zero**

   ゼンレスゾーンゼロ のログインボーナスを自動で受け取るかどうかを指定します。
   有効にする場合は true、無効にする場合は false にするか、この行を削除します。
   ゼンレスゾーンゼロ をプレイしていない場合や UID が紐付いていない場合は false にするか、この行を削除してください。

8. **petit_planet**

   プチプラネットのログインボーナスを自動で受け取る場合は true、無効にする場合は false にするか、この行を削除します。

9. **accountName** - ニックネームを入力します。

   HoYoLAB またはゲーム内のニックネームを入力してください。

</details>

<details>
<summary><b>Discord の通知設定（<a href="./src/main-discord_ja-jp.gs">Discord 版</a>のみ）</b></summary>

```javascript
const discord_notify = true
const myDiscordID = "20000080000000040"
const discordWebhook = "https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```

1. **discord_notify**

   Discord 通知を有効にするかどうかを指定します。
   通知する場合は true、しない場合は false にします。

2. **myDiscordID** - Discord のユーザー ID を入力します。

   自動受け取りに失敗したときにメンションを受け取るための設定です。
   `23456789012345678` のようなユーザー ID を引用符の中に貼り付けます。
   ID の確認方法は[こちら](https://support.discord.com/hc/ja/articles/206346498)をご覧ください。
   メンションが不要な場合は空欄にします。

3. **discordWebhook** - 通知先チャンネルの Discord Webhook を入力します。

   [こちら](https://support.discord.com/hc/ja/articles/228383668)を参考に Webhook を作成します。
   作成後に Webhook の URL が発行されます。
   URL をコピーして引用符の中に貼り付けます。

</details>

<details>
<summary><b>Telegram の通知設定（<a href="./src/main-telegram_ja-jp.gs">Telegram 版</a>のみ）</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```

1. **telegram_notify**

   Telegram 通知を有効にするかどうかを指定します。
   通知する場合は true、しない場合は false にします。

2. **myTelegramID** - Telegram のユーザー ID を入力します。

   [@IDBot](https://t.me/myidbot) に `/getid` を送って ID を確認します。
   `123456780` のような ID を引用符の中に貼り付けます。

3. **telegramBotToken** - Telegram ボットのトークンを入力します。

   [@BotFather](https://t.me/botfather) に `/newbot` を送り、新しいボットを作成します。
   作成が完了するとトークンが発行されます。
   トークンをコピーして引用符の中に貼り付けます。
   詳細は[こちら](https://core.telegram.org/bots/features#botfather)をご覧ください。

</details>

## 実行例

```text
HuTao の自動チェックインが完了しました
原神: OK
崩壊：スターレイル: 本日分は受け取り済みです
```

いずれかのゲームで受け取りに失敗した場合、先頭行にはアカウント名だけが表示されます。

<details>
<summary><b>1 つのアカウントで自動受け取りと Discord 通知、メンションを有効にする例</b></summary>
原神と崩壊：スターレイルで自動受け取りを有効にし、Discord で通知とメンションを受け取ります。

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
<summary><b>2 つのアカウントで自動受け取りと Telegram 通知を有効にする例</b></summary>
アカウント A では原神、アカウント B では崩壊3rd の報酬を自動で受け取り、Telegram に通知します。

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

## 更新履歴
2022-12-30 プロジェクト公開\
2023-04-27 崩壊3rd と崩壊：スターレイルに対応\
2023-04-27 Discord 通知の切り替えを追加\
2023-05-12 トークンの取得方法を更新 [#2](https://github.com/canaria3406/hoyolab-auto-sign/pull/2)\
2023-05-12 Telegram 通知に対応 [#3](https://github.com/canaria3406/hoyolab-auto-sign/pull/3)\
2023-05-13 複数アカウントに対応 [#4](https://github.com/canaria3406/hoyolab-auto-sign/pull/4)\
2024-07-10 ゼンレスゾーンゼロと未定事件簿に対応 [#45](https://github.com/canaria3406/hoyolab-auto-sign/pull/45)\
2024-11-21 ゼンレスゾーンゼロの受け取り処理を修正し、ゲーム別のヘッダーに対応 [#55](https://github.com/canaria3406/hoyolab-auto-sign/pull/55)\
2026-12-19 プチプラネット、未定事件簿のサーバー選択、6 言語の Discord 版と Telegram 版を追加 [#64](https://github.com/canaria3406/hoyolab-auto-sign/pull/64)
