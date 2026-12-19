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
    accountName: "Ваш ник"
  }
];

const discord_notify = true
const myDiscordID = ""
const discordWebhook = ""

/** Выше приведены настройки. Инструкции по настройке см. на https://github.com/canaria3406/hoyolab-auto-sign **/
/** Ниже приведён код скрипта. Пожалуйста, не изменяйте его. **/

// key, name, host, path, act_id, signgame, server
const games = [
  ["genshin", "Genshin Impact", "sg-hk4e-api", "sol", "e202102251931481", "hk4e"],
  ["honkai_star_rail", "Honkai: Star Rail", "sg-public-api", "luna/os", "e202303301540311", "hkrpg"],
  ["honkai_3", "Honkai Impact 3rd", "sg-public-api", "mani", "e202110291205111", "bh3"],
  ["tears_of_themis", "Tears of Themis (Global)", "sg-public-api", "luna/nxx/os", "e202202281857121", "nxx", "global"],
  ["tears_of_themis", "Tears of Themis (TW)", "sg-public-api", "luna/os", "e202308141137581", "", "tw"],
  ["zenless_zone_zero", "Zenless Zone Zero", "sg-public-api", "luna/zzz/os", "e202406031448091", "zzz"],
  ["petit_planet", "Petit Planet", "sg-act-public-api", "luna/hyg/os", "e202611201450041", "hyg"]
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
  offline: "Ошибка подключения", invalid: "Неожиданный ответ", duplicate: "Награда за сегодня уже получена",
  captcha: "Пройдите CAPTCHA вручную", login: "Проверьте вход, ID события и заголовки запроса.", role: "Персонаж не найден. Проверьте сервер.",
  malformed: "Неверный запрос. Проверьте параметры и заголовки.", cookie: "Недействительные куки. Войдите снова.", ended: "Событие завершено."
};

function main() {
  const props = PropertiesService.getScriptProperties().getProperties();
  const batches = [];
  const errors = new Set();
  for (const profile of profiles) {
    const token = (profiles.length === 1 && cookieValue(props.token)) || cookieValue(profile.token);
    if (!token) {
      errors.add((profile.accountName || 'HoYoLAB') + ': Проверьте настройки куки');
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
    const payload = { username: 'Автоотметка', avatar_url: 'https://i.imgur.com/LI1D4hP.png',
      content: batch.text, allowed_mentions: { parse: [], users: batch.users } };
    const [status] = post(url, payload);
    if (status < 200 || status >= 300) errors.add('Не удалось отправить уведомление. Проверьте настройки.');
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
  const lines = failed ? ['Неверный сервер Tears of Themis'] : [];
  for (const [key, name, host, path, id, signgame, server] of games) {
    if (!enabled(profile[key]) || (server && region !== 'both' && region !== server)) continue;
    if (lines.length) Utilities.sleep(1000);
    const url = 'https://' + host + '.hoyolab.com/event/' + path + '/sign?lang=ru-ru';
    const headers = { Cookie: cookie, ...signHeaders };
    if (signgame) headers['x-rpc-signgame'] = signgame;
    const query = key === 'petit_planet' ? '' : '&act_id=' + id;
    const result = classify(...post(url + query, { act_id: id }, headers), messages, cookie);
    if (result.failed) failed = true;
    lines.push(name + ': ' + result.text);
  }
  const title = failed || !lines.length ? account : `Автоматический сбор наград завершён для ${account}`;
  return { text: title + '\n' + (lines.join('\n') || 'Не выбрано ни одной игры'), failed: failed || !lines.length };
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
