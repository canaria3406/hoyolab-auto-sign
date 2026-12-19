<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    hoyolab-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/hoyolab-auto-sign?style=flat-square" alt="">
    <br><a href="/README_zh-tw.md">繁體中文</a>　<a href="/README_zh-cn.md">简体中文</a>　<a href="/README.md">English</a>　<a href="/README_ru-ru.md">Русский</a>　<a href="/README_ja-jp.md">日本語</a>　<b>한국어</b>
</p>

HoYoLAB 일일 출석 보상을 자동으로 수령하는 가볍고 안전한 무료 스크립트입니다.\
원신, 붕괴3rd, 붕괴: 스타레일, 미해결사건부, 젠레스 존 제로, 쁘띠플래닛을 지원합니다. 여러 계정을 사용할 수 있습니다.

## 특징
* **가벼움** - 간단한 설정만 필요하며 코드는 약 100줄에 불과합니다.
* **보안** - 직접 Google Apps Script에 배포하므로 데이터 유출을 걱정할 필요가 없습니다.
* **무료** - Google Apps Script는 현재 무료로 이용할 수 있습니다.
* **간편함** - 브라우저를 열지 않아도 실행되며 Discord 또는 Telegram으로 자동 알림을 보냅니다.

## 설치
1. [Google Apps Script](https://script.google.com/home/start)에서 원하는 이름으로 새 프로젝트를 만듭니다.
2. 편집기에 코드([Discord 버전](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-discord_ko-kr.gs) / [Telegram 버전](https://github.com/canaria3406/hoyolab-auto-sign/blob/main/src/main-telegram_ko-kr.gs))를 붙여 넣고 아래 설명에 따라 설정한 뒤 저장합니다.
3. 상단에서 main을 선택하고 실행 버튼을 클릭합니다.
   필요한 권한을 허용하고 설정이 올바른지 확인합니다(실행 시작 → 실행 완료).
4. 왼쪽에서 트리거를 클릭해 새 트리거를 추가합니다.
   실행할 함수는 main을 선택합니다.
   이벤트 소스는 시간 기반을 선택합니다.
   시간 기반 트리거 유형은 일 단위 타이머를 선택합니다.
   실행 시간은 접속이 적은 오전 9시부터 오후 3시 사이를 권장합니다.

## 설정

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
    accountName: "닉네임"
  }
];
```

* 예시의 `token`을 자신의 쿠키로 바꾸세요. 쿠키를 얻는 방법은 아래 설명을 참고하세요.
* `token`, `discordWebhook`, `telegramBotToken`, `myTelegramID`는 스크립트 속성에 저장할 수 있습니다. 네 항목 모두 스크립트 속성 값이 우선합니다. 스크립트 속성을 사용하는 경우 코드의 해당 값을 `""`로 바꾸세요.
* 계정이 여러 개라면 `token`을 스크립트 속성에 저장하지 말고, 각 계정의 `token`에 해당 계정의 쿠키를 입력하세요.

> [!IMPORTANT]
> HoYoLAB의 쿠키가 HttpOnly 쿠키로 변경되었습니다. 쿠키를 직접 복사해 ltoken_v2와 ltuid_v2를 가져오세요.\
> 코드나 스크린샷, 게시판에 쿠키를 공개하지 마세요. 스크립트 프로젝트도 비공개로 유지하세요.

**`token` 설정 방법**

`token` 값은 같은 HoYoLAB 계정의 쿠키 두 개를 조합해 만듭니다.

1. PC 브라우저에서 [HoYoLAB](https://www.hoyolab.com/home)에 로그인하고 오른쪽 위의 계정을 확인하세요. 처음에는 게임의 출석 페이지를 열어 직접 출석해 보세요.
2. HoYoLAB 탭에서 `F12`를 누르거나 페이지를 마우스 오른쪽 버튼으로 클릭하고 검사를 선택합니다. 브라우저에 따라 쿠키 목록을 엽니다.
   - **Chrome / Edge** — 애플리케이션(Application, 숨겨져 있으면 `»` 클릭) → 저장용량(Storage) → 쿠키(Cookies) → `https://www.hoyolab.com`.
   - **Firefox** — 저장소(Storage) → 쿠키(Cookies) → `https://www.hoyolab.com`.
3. 필터에 `v2`를 입력합니다. `ltoken_v2`와 `ltuid_v2` 행을 차례로 선택하고 각각의 값(Value)을 끝까지 복사합니다. 표에 `…`가 보이면 아래쪽 세부 정보에서 복사합니다. `ltoken_v2`의 `v2_` 접두사는 그대로 두세요. `ltuid_v2`에는 게임 UID 대신 쿠키 값을 사용합니다.
4. 아래 예시에서 `ltoken_v2=`와 `ltuid_v2=` 뒤의 값을 각각 복사한 값으로 바꿉니다. 이름과 등호, 세미콜론을 그대로 두고 한 줄로 작성합니다. 따옴표나 `Cookie:` 접두사, 다른 쿠키는 넣지 마세요.

   ```text
   ltoken_v2=v2_CANARIAXXXXXXXXXXXXXXXXXXXXXXXXXXXX3406; ltuid_v2=26XXXXX20;
   ```

5. 이 한 줄을 코드의 `token`에 입력합니다. 스크립트 속성을 사용하려면 Google Apps Script의 프로젝트 설정 → 스크립트 속성 → 스크립트 속성 추가를 열고, 이름에 `token`을 입력한 뒤 값에 이 한 줄 전체를 붙여 넣고 저장합니다.
6. `main`을 실행하고 실행 로그에서 게임별 결과를 확인합니다. `OK` 또는 이미 출석했다는 메시지가 나오면 성공입니다.

항목이 없으면 로그인 여부와 HoYoLAB 도메인을 확인하고 페이지를 새로 고치세요. 여러 게임에서 로그인 오류가 발생하면 다시 로그인하고 두 값을 갱신하세요. 한 게임만 실패하면 해당 캐릭터와 서버를 먼저 확인하세요.

<details>
<summary><b>HoYoLAB 설정</b></summary>

1. **token**

   계정이 하나일 때 비워 두면 스크립트 속성 `token`을 읽습니다. 계정이 여러 개라면 각 계정의 `token`에 해당 쿠키를 입력하세요. 쿠키가 없으면 오류가 발생합니다.

2. **genshin**

   원신 자동 출석 여부를 설정합니다.
   사용하려면 true로 설정하고, 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.
   원신 게임을 하지 않거나 계정에 UID가 연결되지 않았다면 false로 설정하거나 해당 줄을 삭제하세요.

3. **honkai_star_rail**

   붕괴: 스타레일 자동 출석 여부를 설정합니다.
   사용하려면 true로 설정하고, 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.
   붕괴: 스타레일 게임을 하지 않거나 계정에 UID가 연결되지 않았다면 false로 설정하거나 해당 줄을 삭제하세요.

4. **honkai_3**

   붕괴3rd 자동 출석 여부를 설정합니다.
   사용하려면 true로 설정하고, 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.
   붕괴3rd 게임을 하지 않거나 계정에 UID가 연결되지 않았다면 false로 설정하거나 해당 줄을 삭제하세요.

5. **tears_of_themis**

   미해결사건부 자동 출석 여부를 설정합니다.
   사용하려면 true로 설정하고, 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.
   미해결사건부 게임을 하지 않거나 계정에 UID가 연결되지 않았다면 false로 설정하거나 해당 줄을 삭제하세요.

6. **tears_of_themis_server**

   `tears_of_themis`를 활성화한 후 글로벌 서버는 `"global"`, 번체 중국어 서버는 `"tw"`, 두 서버 모두는 `"both"`로 설정합니다. 번체 중국어 버전의 기본값은 `"tw"`이고 다른 언어에서는 `"global"`입니다.

7. **zenless_zone_zero**

   젠레스 존 제로 자동 출석 여부를 설정합니다.
   사용하려면 true로 설정하고, 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.
   젠레스 존 제로 게임을 하지 않거나 계정에 UID가 연결되지 않았다면 false로 설정하거나 해당 줄을 삭제하세요.

8. **petit_planet**

   쁘띠플래닛 자동 출석을 사용하려면 true로 설정합니다. 사용하지 않으려면 false로 설정하거나 해당 줄을 삭제합니다.

9. **accountName** - 닉네임을 입력합니다.

   HoYoLAB 또는 게임에서 사용하는 닉네임을 입력하세요.

</details>

<details>
<summary><b>Discord 알림 설정(<a href="./src/main-discord_ko-kr.gs">Discord 버전</a> 전용)</b></summary>

```javascript
const discord_notify = true
const myDiscordID = "20000080000000040"
const discordWebhook = "https://discord.com/api/webhooks/1050000000000000060/6aXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXnB"
```

1. **discord_notify**

   Discord 알림 사용 여부를 설정합니다.
   출석 알림을 받으려면 true, 받지 않으려면 false로 설정합니다.

2. **myDiscordID** - Discord 사용자 ID를 입력합니다.

   자동 출석 실패 시 멘션을 받을지 설정합니다.
   `23456789012345678`과 같은 ID를 복사해 따옴표 안에 붙여 넣습니다.
   ID를 찾는 방법은 [여기](https://support.discord.com/hc/ko/articles/206346498)를 참고하세요.
   멘션을 원하지 않으면 따옴표 안을 비워 둡니다.

3. **discordWebhook** - 알림을 받을 채널의 Discord 웹훅을 입력합니다.

   [안내 문서](https://support.discord.com/hc/ko/articles/228383668)를 참고해 웹훅을 만듭니다.
   웹훅을 만들면 URL이 발급됩니다.
   URL을 복사해 따옴표 안에 붙여 넣습니다.

</details>

<details>
<summary><b>Telegram 알림 설정(<a href="./src/main-telegram_ko-kr.gs">Telegram 버전</a> 전용)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = "6XXXXXXXXX:AAAAAAAAAAXXXXXXXXXX8888888888Peko"
```

1. **telegram_notify**

   Telegram 알림 사용 여부를 설정합니다.
   출석 알림을 받으려면 true, 받지 않으려면 false로 설정합니다.

2. **myTelegramID** - Telegram 사용자 ID를 입력합니다.

   [@IDBot](https://t.me/myidbot)에 `/getid`를 보내 사용자 ID를 확인합니다.
   `123456780`과 같은 ID를 복사해 따옴표 안에 붙여 넣습니다.

3. **telegramBotToken** - Telegram 봇 토큰을 입력합니다.

   [@BotFather](https://t.me/botfather)에 `/newbot`을 보내 새 봇을 만듭니다.
   봇 생성이 완료되면 토큰이 발급됩니다.
   토큰을 복사해 따옴표 안에 붙여 넣습니다.
   자세한 내용은 [안내 문서](https://core.telegram.org/bots/features#botfather)를 참고하세요.

</details>

## 실행 예시

```text
HuTao님의 자동 출석이 완료되었습니다
원신: OK
붕괴: 스타레일: 오늘은 이미 출석했습니다
```

한 게임이라도 출석에 실패하면 첫 줄에는 계정 이름만 표시됩니다.

<details>
<summary><b>계정 하나로 자동 출석하고 Discord 알림과 멘션 받기</b></summary>
원신과 붕괴: 스타레일의 자동 출석, Discord 알림과 멘션을 활성화합니다.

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
<summary><b>계정 두 개로 자동 출석하고 Telegram 알림 받기</b></summary>
계정 A는 원신, 계정 B는 붕괴3rd에 자동 출석하고 Telegram으로 알림을 받습니다.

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

## 변경 기록
2022-12-30 프로젝트 공개\
2023-04-27 붕괴3rd 및 붕괴: 스타레일 지원 추가\
2023-04-27 Discord 알림 설정 추가\
2023-05-12 토큰을 얻는 방법 업데이트 [#2](https://github.com/canaria3406/hoyolab-auto-sign/pull/2)\
2023-05-12 Telegram 알림 지원 추가 [#3](https://github.com/canaria3406/hoyolab-auto-sign/pull/3)\
2023-05-13 여러 계정 지원 추가 [#4](https://github.com/canaria3406/hoyolab-auto-sign/pull/4)\
2024-07-10 젠레스 존 제로 및 미해결사건부 지원 추가 [#45](https://github.com/canaria3406/hoyolab-auto-sign/pull/45)\
2024-11-21 젠레스 존 제로 출석 오류 수정 및 게임별 요청 헤더 지원 [#55](https://github.com/canaria3406/hoyolab-auto-sign/pull/55)\
2026-12-19 쁘띠플래닛, 미해결사건부 서버 선택, 6개 언어의 Discord 및 Telegram 버전 추가 [#64](https://github.com/canaria3406/hoyolab-auto-sign/pull/64)
