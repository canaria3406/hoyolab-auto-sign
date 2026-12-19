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

const discord_notify = true
const myDiscordID = ""
const discordWebhook = ""

/** 위의 설정 항목은 https://github.com/canaria3406/hoyolab-auto-sign 안내에 따라 입력하세요. **/
/** 아래는 스크립트 코드입니다. 수정하지 마세요. **/

// key, name, host, path, act_id, signgame, server
const games = [
  ["genshin", "원신", "sg-hk4e-api", "sol", "e202102251931481", "hk4e"],
  ["honkai_star_rail", "붕괴: 스타레일", "sg-public-api", "luna/os", "e202303301540311", "hkrpg"],
  ["honkai_3", "붕괴3rd", "sg-public-api", "mani", "e202110291205111", "bh3"],
  ["tears_of_themis", "미해결사건부 (Global)", "sg-public-api", "luna/nxx/os", "e202202281857121", "nxx", "global"],
  ["tears_of_themis", "미해결사건부 (TW)", "sg-public-api", "luna/os", "e202308141137581", "", "tw"],
  ["zenless_zone_zero", "젠레스 존 제로", "sg-public-api", "luna/zzz/os", "e202406031448091", "zzz"],
  ["petit_planet", "쁘띠플래닛", "sg-act-public-api", "luna/hyg/os", "e202611201450041", "hyg"]
];
const signHeaders = {
  "Accept": "application/json, text/plain, */*",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
  "Origin": "https://act.hoyolab.com",
  "Referer": "https://act.hoyolab.com/",
  "x-rpc-client_type": "4",
  "x-rpc-app_version": "2.34.1"
};
const messages = {
  offline: "연결 실패", invalid: "잘못된 응답 형식", duplicate: "오늘은 이미 출석했습니다",
  captcha: "이미지 인증이 필요합니다. 직접 출석해 주세요", login: "로그인 상태, 이벤트 ID, 게임 요청 헤더를 확인하세요", role: "캐릭터를 찾을 수 없습니다. 서버를 확인하세요",
  malformed: "요청 형식이 잘못되었습니다. 매개변수와 헤더를 확인하세요", cookie: "쿠키가 유효하지 않습니다. 다시 로그인하세요", ended: "이벤트가 종료되었습니다"
};

function main() {
  const props = PropertiesService.getScriptProperties().getProperties();
  const batches = [];
  const errors = new Set();
  for (const profile of profiles) {
    const token = (profiles.length === 1 && cookieValue(props.token)) || cookieValue(profile.token);
    if (!token) {
      errors.add((profile.accountName || 'HoYoLAB') + ': 쿠키를 설정하세요');
      continue;
    }
    const { text, failed } = checkIn(profile, token);
    console[failed ? 'error' : 'log'](text);
    const ping = failed && /^\d{1,20}$/.test(myDiscordID) ? String(myDiscordID) : '';
    const content = (ping ? '<@' + ping + '> ' : '') + text;
    let batch = batches[batches.length - 1];
    if (!batch || batch.text.length + content.length + 2 > 2000) {
      batch = { text: '', users: [] };
      batches.push(batch);
    }
    batch.text += (batch.text ? '\n\n' : '') + content;
    if (ping && !batch.users.includes(ping)) batch.users.push(ping);
  }
  const url = props.discordWebhook || discordWebhook;
  for (const batch of batches) {
    if (!discord_notify || !url) break;
    const payload = { username: '자동 출석', avatar_url: 'https://i.imgur.com/LI1D4hP.png',
      content: batch.text, allowed_mentions: { parse: [], users: batch.users } };
    const [status] = post(url, payload);
    if (status < 200 || status >= 300) errors.add('알림 전송에 실패했습니다. 설정을 확인하세요.');
  }
  if (errors.size) throw new Error([...errors].join('\n'));
}

function cookieValue(value) {
  if (typeof value !== 'string' || /[\r\n]/.test(value)) return '';
  // Ignore masked credentials from older examples, including full browser cookies.
  const sample = /(?:^|;)\s*(?:ltoken|ltuid|account_id)(?:_v2)?\s*=\s*(?:gBx{8,}CY|v2_(?:CANARIA|GENSHIN)x{8,}\d+|\d*x{5,}\d*|YOUR_VALUE|YOUR_ID|你的值)\s*(?:;|$)/i;
  return sample.test(value) ? '' : value.trim();
}

function enabled(value) {
  return value === true || value === 1 || (typeof value === 'string' && /^(true|1)$/i.test(value.trim()));
}

function checkIn(profile, cookie) {
  const region = profile.tears_of_themis_server ?? 'global';
  const account = String(profile.accountName || 'HoYoLAB').replace(/[\r\n]/g, ' ').slice(0, 100);
  let failed = enabled(profile.tears_of_themis) && !['global', 'tw', 'both'].includes(region);
  const lines = failed ? ['미해결사건부 서버 설정을 확인하세요'] : [];
  for (const [key, name, host, path, id, signgame, server] of games) {
    if (!enabled(profile[key]) || (server && region !== 'both' && region !== server)) continue;
    if (lines.length) Utilities.sleep(1000);
    const url = 'https://' + host + '.hoyolab.com/event/' + path + '/sign?lang=ko-kr';
    const headers = { Cookie: cookie, ...signHeaders };
    if (signgame) headers['x-rpc-signgame'] = signgame;
    const query = key === 'petit_planet' ? '' : '&act_id=' + id;
    const result = classify(...post(url + query, { act_id: id }, headers), messages, cookie);
    if (result.failed) failed = true;
    lines.push(name + ': ' + result.text);
  }
  const title = failed || !lines.length ? account : `${account}님의 자동 출석이 완료되었습니다`;
  return { text: title + '\n' + (lines.join('\n') || '선택한 게임이 없습니다'), failed: failed || !lines.length };
}

function post(url, data, headers = {}) {
  try {
    const res = UrlFetchApp.fetch(url, {
      method: 'post', headers, contentType: 'application/json', payload: JSON.stringify(data),
      muteHttpExceptions: true, followRedirects: false
    });
    return [res.getResponseCode(), res.getContentText()];
  } catch { return [0, '']; }
}

function classify(status, body, messages, cookie) {
  const fail = text => ({ text, failed: true });
  if (!status) return fail(messages.offline);
  if (status !== 200) return fail('HTTP ' + status);
  let reply;
  try { reply = JSON.parse(body); } catch { return fail(messages.invalid); }
  const { retcode, data, message } = reply || {};
  const risk = value => [true, 1, '1', 'true'].includes(value);
  if (risk(data?.is_risk) || risk(data?.gt_result?.is_risk) || Number(data?.risk_code || 0)) return fail(messages.captcha);
  if (retcode === 0) return { text: 'OK', failed: false };
  if (retcode === -5003) return { text: messages.duplicate, failed: false };
  if (!Number.isInteger(retcode)) return fail(messages.invalid);
  const hints = { '-100': messages.login, '-10001': messages.malformed, '-10002': messages.role,
    '10001': messages.cookie, '-1071': messages.cookie, '-500012': messages.ended };
  const hint = hints[retcode];
  const detail = typeof message === 'string' ? message.trim() : '';
  if (retcode === -500012 && /^(?:活[动動]已[结結]束|(?:the )?event (?:has )?ended)[。.!！]?\s*(?:[（(]-500012[)）])?$/i.test(detail))
    return fail('HoYoLAB ' + retcode + ' · ' + hint);
  const secrets = (cookie || '').split(';').map(s => s.slice(s.indexOf('=') + 1).trim());
  const safe = detail.length <= 120 && !/^(ok|success)$/i.test(detail) &&
    !/[\x00-\x1f<>@=]|https?:|bearer|token|cookie|authorization|[a-z0-9_-]{24,}/i.test(detail) &&
    !secrets.some(value => value && (detail === value || (value.length >= 6 && detail.includes(value))));
  return fail([...new Set(['HoYoLAB ' + retcode, hint, safe && detail].filter(Boolean))].join(' · '));
}
