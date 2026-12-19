// HoYoLAB daily check-in for Node.js 22+. No packages needed. Each run checks once: node main.js
import { setTimeout as sleep } from 'node:timers/promises';
import locales from './locales.js';

// key, host, path, act_id, x-rpc-signgame, Tears of Themis server
const games = [
  ['genshin', 'sg-hk4e-api', 'sol', 'e202102251931481', 'hk4e'],
  ['honkai_star_rail', 'sg-public-api', 'luna/os', 'e202303301540311', 'hkrpg'],
  ['honkai_3', 'sg-public-api', 'mani', 'e202110291205111', 'bh3'],
  ['tears_of_themis', 'sg-public-api', 'luna/nxx/os', 'e202202281857121', 'nxx', 'global'],
  ['tears_of_themis', 'sg-public-api', 'luna/os', 'e202308141137581', '', 'tw'],
  ['zenless_zone_zero', 'sg-public-api', 'luna/zzz/os', 'e202406031448091', 'zzz'],
  ['petit_planet', 'sg-act-public-api', 'luna/hyg/os', 'e202611201450041', 'hyg']
];
const signHeaders = {
  Accept: 'application/json, text/plain, */*',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36',
  Origin: 'https://act.hoyolab.com',
  Referer: 'https://act.hoyolab.com/',
  'x-rpc-client_type': '4',
  'x-rpc-app_version': '2.34.1'
};

// Load .env from this folder when present. Variables already set in the system take precedence.
try { process.loadEnvFile(new URL('.env', import.meta.url)); } catch (e) { if (e.code !== 'ENOENT') throw e; }

const env = process.env;
const lang = env.HOYOLAB_LANG || 'en-us';
const t = locales[lang];
let profiles;
try { profiles = JSON.parse(env.HOYOLAB_PROFILES); } catch {}
if (!Object.hasOwn(locales, lang) || !Array.isArray(profiles) || !profiles.length ||
    !profiles.every(profile => profile && typeof profile === 'object' && !Array.isArray(profile))) {
  console.error('Check HOYOLAB_LANG and HOYOLAB_PROFILES.');
  process.exit(1);
}

const reports = [];
for (const profile of profiles) {
  const cookie = cookieValue(profile.token);
  const account = String(profile.accountName || 'HoYoLAB').replace(/[\r\n]/g, ' ').slice(0, 100);
  const { lines, failed } = cookie ? await checkIn(profile, cookie) : { lines: [t.auth], failed: true };
  const title = failed ? account : t.completed(account);
  const text = [title, ...lines].join('\n');
  console[failed ? 'error' : 'log'](text);
  reports.push({ text, failed });
}

// Each account stays in one message. Discord mentions DISCORD_ID only for failed accounts.
const discordID = /^\d{1,20}$/.test(env.DISCORD_ID) ? env.DISCORD_ID : '';
const batches = (limit, mention) => reports.reduce((list, { text, failed }) => {
  const entry = (failed && mention ? mention + ' ' : '') + text;
  if (list.length && list.at(-1).length + entry.length + 2 <= limit) list[list.length - 1] += '\n\n' + entry;
  else list.push(entry);
  return list;
}, []);
const messages = [];
if (env.DISCORD_WEBHOOK) for (const content of batches(2000, discordID && `<@${discordID}>`))
  messages.push([env.DISCORD_WEBHOOK, { username: t.discordName, avatar_url: 'https://i.imgur.com/LI1D4hP.png',
    content, allowed_mentions: { parse: [], users: discordID ? [discordID] : [] } }]);
if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) for (const text of batches(4096))
  messages.push([`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { chat_id: env.TELEGRAM_CHAT_ID, text }]);

let failed = reports.some(report => report.failed);
for (const [url, data] of messages) {
  const [status] = await post(url, data);
  if (status < 200 || status >= 300) {
    console.error(`${t.notify} (HTTP ${status})`);
    failed = true;
  }
}
process.exitCode = failed ? 1 : 0;

async function checkIn(profile, cookie) {
  const region = profile.tears_of_themis_server ?? (lang === 'zh-tw' ? 'tw' : 'global');
  let failed = enabled(profile.tears_of_themis) && !['global', 'tw', 'both'].includes(region);
  const lines = failed ? [t.region] : [];
  for (const [key, host, path, id, signgame, server] of games) {
    if (!enabled(profile[key]) || (server && region !== 'both' && region !== server)) continue;
    if (lines.length) await sleep(1000);
    const headers = { ...signHeaders, Cookie: cookie };
    if (signgame) headers['x-rpc-signgame'] = signgame;
    // Petit Planet reads the activity ID from the JSON body.
    const query = key === 'petit_planet' ? '' : `&act_id=${id}`;
    const url = `https://${host}.hoyolab.com/event/${path}/sign?lang=${lang}${query}`;
    const result = classify(...await post(url, { act_id: id }, headers), t.messages, cookie);
    failed ||= result.failed;
    lines.push(`${t.names[key]}${server === 'tw' ? ' (TW)' : server ? ' (Global)' : ''}: ${result.text}`);
  }
  return { lines: lines.length ? lines : [t.none], failed: failed || !lines.length };
}

async function post(url, data, headers = {}) {
  try {
    const res = await fetch(url, {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      redirect: 'error', signal: AbortSignal.timeout(15000)
    });
    return [res.status, await res.text()];
  } catch { return [0, '']; }
}

// The functions below match the Apps Script version.
function enabled(value) {
  return value === true || value === 1 || (typeof value === 'string' && /^(true|1)$/i.test(value.trim()));
}

function cookieValue(value) {
  if (typeof value !== 'string' || /[\r\n]/.test(value)) return '';
  // Ignore masked credentials from older examples, including full browser cookies.
  const sample = /(?:^|;)\s*(?:ltoken|ltuid|account_id)(?:_v2)?\s*=\s*(?:gBx{8,}CY|v2_(?:CANARIA|GENSHIN)x{8,}\d+|\d*x{5,}\d*|YOUR_VALUE|YOUR_ID|你的值)\s*(?:;|$)/i;
  return sample.test(value) ? '' : value.trim();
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
