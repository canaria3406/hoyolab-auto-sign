// Messages and game names for each HOYOLAB_LANG value.
export default {
  "en-us": {
    completed: account => `Check-in completed for ${account}`,
    names: {
      genshin: "Genshin Impact",
      honkai_star_rail: "Honkai: Star Rail",
      honkai_3: "Honkai Impact 3rd",
      tears_of_themis: "Tears of Themis",
      zenless_zone_zero: "Zenless Zone Zero",
      petit_planet: "Petit Planet"
    },
    region: "Invalid Tears of Themis server",
    none: "No games enabled",
    auth: "Missing or invalid cookie",
    notify: "Notification failed. Check settings.",
    messages: {
      offline: "Connection failed",
      invalid: "Unexpected response",
      duplicate: "Already checked in today",
      captcha: "CAPTCHA required. Check in manually.",
      login: "Check login, activity ID and game headers.",
      role: "No character found. Check the server.",
      malformed: "Malformed request. Check parameters and headers.",
      cookie: "Invalid cookies. Sign in again.",
      ended: "The event has ended."
    },
    discordName: "auto-sign"
  },
  "zh-tw": {
    completed: account => `${account} 的自動簽到作業已完成`,
    names: {
      genshin: "原神",
      honkai_star_rail: "崩壞：星穹鐵道",
      honkai_3: "崩壞3rd",
      tears_of_themis: "未定事件簿",
      zenless_zone_zero: "絕區零",
      petit_planet: "星布谷地"
    },
    region: "未定事件簿伺服器設定錯誤",
    none: "未啟用任何遊戲",
    auth: "請設定 Cookie",
    notify: "通知發送失敗，請檢查設定",
    messages: {
      offline: "連線失敗",
      invalid: "回應格式錯誤",
      duplicate: "你已經簽到過了~",
      captcha: "需要圖形驗證，請手動簽到",
      login: "請確認登入狀態、活動 ID 與遊戲請求標頭",
      role: "找不到角色，請確認伺服器",
      malformed: "請求格式錯誤，請檢查參數與標頭",
      cookie: "Cookie 無效，請重新登入",
      ended: "活動已結束"
    },
    discordName: "自動簽到"
  },
  "ru-ru": {
    completed: account => `Автоматический сбор наград завершён для ${account}`,
    names: {
      genshin: "Genshin Impact",
      honkai_star_rail: "Honkai: Star Rail",
      honkai_3: "Honkai Impact 3rd",
      tears_of_themis: "Tears of Themis",
      zenless_zone_zero: "Zenless Zone Zero",
      petit_planet: "Petit Planet"
    },
    region: "Неверный сервер Tears of Themis",
    none: "Не выбрано ни одной игры",
    auth: "Проверьте настройки куки",
    notify: "Не удалось отправить уведомление. Проверьте настройки.",
    messages: {
      offline: "Ошибка подключения",
      invalid: "Неожиданный ответ",
      duplicate: "Награда за сегодня уже получена",
      captcha: "Пройдите CAPTCHA вручную",
      login: "Проверьте вход, ID события и заголовки запроса.",
      role: "Персонаж не найден. Проверьте сервер.",
      malformed: "Неверный запрос. Проверьте параметры и заголовки.",
      cookie: "Недействительные куки. Войдите снова.",
      ended: "Событие завершено."
    },
    discordName: "Автоотметка"
  },
  "zh-cn": {
    completed: account => `${account} 的自动签到作业已完成`,
    names: {
      genshin: "原神",
      honkai_star_rail: "崩坏：星穹铁道",
      honkai_3: "崩坏3",
      tears_of_themis: "未定事件簿",
      zenless_zone_zero: "绝区零",
      petit_planet: "星布谷地"
    },
    region: "未定事件簿服务器设置有误",
    none: "未启用任何游戏",
    auth: "请设置 Cookie",
    notify: "通知发送失败，请检查设置",
    messages: {
      offline: "连接失败",
      invalid: "响应格式错误",
      duplicate: "你已经签到过了~",
      captcha: "需要图形验证，请手动签到",
      login: "请检查登录状态、活动 ID 和游戏请求头",
      role: "找不到角色，请确认服务器",
      malformed: "请求格式错误，请检查参数和请求头",
      cookie: "Cookie 无效，请重新登录",
      ended: "活动已结束"
    },
    discordName: "自动签到"
  },
  "ja-jp": {
    completed: account => `${account} の自動チェックインが完了しました`,
    names: {
      genshin: "原神",
      honkai_star_rail: "崩壊：スターレイル",
      honkai_3: "崩壊3rd",
      tears_of_themis: "未定事件簿",
      zenless_zone_zero: "ゼンレスゾーンゼロ",
      petit_planet: "プチプラネット"
    },
    region: "未定事件簿のサーバー設定が無効です",
    none: "ゲームが選択されていません",
    auth: "Cookie を設定してください",
    notify: "通知の送信に失敗しました。設定を確認してください。",
    messages: {
      offline: "接続に失敗しました",
      invalid: "応答形式が正しくありません",
      duplicate: "本日分は受け取り済みです",
      captcha: "画像認証が必要です。手動で受け取ってください",
      login: "ログイン状態、イベント ID、ゲームのリクエストヘッダーを確認してください",
      role: "キャラクターが見つかりません。サーバーを確認してください",
      malformed: "リクエスト形式が不正です。パラメーターとヘッダーを確認してください",
      cookie: "Cookie が無効です。再ログインしてください",
      ended: "イベントは終了しました"
    },
    discordName: "自動チェックイン"
  },
  "ko-kr": {
    completed: account => `${account}님의 자동 출석이 완료되었습니다`,
    names: {
      genshin: "원신",
      honkai_star_rail: "붕괴: 스타레일",
      honkai_3: "붕괴3rd",
      tears_of_themis: "미해결사건부",
      zenless_zone_zero: "젠레스 존 제로",
      petit_planet: "쁘띠플래닛"
    },
    region: "미해결사건부 서버 설정을 확인하세요",
    none: "선택한 게임이 없습니다",
    auth: "쿠키를 설정하세요",
    notify: "알림 전송에 실패했습니다. 설정을 확인하세요.",
    messages: {
      offline: "연결 실패",
      invalid: "잘못된 응답 형식",
      duplicate: "오늘은 이미 출석했습니다",
      captcha: "이미지 인증이 필요합니다. 직접 출석해 주세요",
      login: "로그인 상태, 이벤트 ID, 게임 요청 헤더를 확인하세요",
      role: "캐릭터를 찾을 수 없습니다. 서버를 확인하세요",
      malformed: "요청 형식이 잘못되었습니다. 매개변수와 헤더를 확인하세요",
      cookie: "쿠키가 유효하지 않습니다. 다시 로그인하세요",
      ended: "이벤트가 종료되었습니다"
    },
    discordName: "자동 출석"
  }
};
