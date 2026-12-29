// Ortak: Supabase baglantisi (acik istemci anahtari; yetkiler sunucuda satir guvenligiyle korunur)
const SB_URL = 'https://vvjgzzkhwlevyqawzqkx.supabase.co', SB_KEY = 'sb_publishable_n8LSGI6gGD-1DOaph0y_Ww_D86-6dTF';
const sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const el = (t, o = {}, ...c) => { const e = document.createElement(t); for (const [a, v] of Object.entries(o)) a === 'cls' ? e.className = v : a.startsWith('on') ? e.addEventListener(a.slice(2), v) : v === true ? e.setAttribute(a, '') : v !== false && v != null && e.setAttribute(a, v); e.append(...c.flat(Infinity).filter(x => x != null)); return e; };
const sayi = n => Number(n || 0).toLocaleString('tr-TR'), tarih = t => t ? new Date(t).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) : '-';
const once = t => { if (!t) return '-'; const d = Math.max(0, (Date.now() - new Date(t)) / 60000); return d < 3 ? 'şimdi' : d < 60 ? `${d | 0} dk önce` : d < 1440 ? `${d / 60 | 0} sa önce` : `${d / 1440 | 0} gün önce`; };
let bilTimer; function bil(m, kotu) { const b = $('#bildirim') || el('div', { id: 'bildirim', role: 'status' }); ($('dialog[open]') || document.body).append(b); // acik pencerenin ustunde gorunsun
  b.textContent = m; b.className = 'acik' + (kotu ? ' kotu' : ''); clearTimeout(bilTimer); bilTimer = setTimeout(() => b.className = '', 4200); }
function hataMetni(e) {
  const k = e?.code || '', m = e?.message || '';
  return ({ invalid_credentials: 'E-posta ya da şifre yanlış.', user_already_exists: 'Bu e-posta zaten kayıtlı. Giriş yap ya da şifreni yenile.', email_exists: 'Bu e-posta zaten kayıtlı.', weak_password: 'Şifre çok kolay. En az 8 karakter, harf ve rakam kullan.', otp_expired: 'Kod yanlış ya da süresi dolmuş. Yeni kod iste.', over_email_send_rate_limit: 'Çok sık denedin. Birkaç dakika sonra tekrar dene.', over_request_rate_limit: 'Çok sık denedin, biraz bekle.', email_address_invalid: 'E-posta adresi geçerli görünmüyor.', validation_failed: 'Bilgileri kontrol et.', email_address_not_authorized: 'Posta sunucusu henüz ayarlanmadı, kod gönderilemiyor.', same_password: 'Yeni şifre eskisinden farklı olmalı.' })[k]
    || (/YETKI_YOK/.test(m) ? 'Bu işlem için yönetici yetkin yok.' : /YASAKLI/.test(m) ? 'Bu hesap engellendi: ' + m.split('YASAKLI: ')[1] : /provider is not enabled/i.test(m) ? 'Google girişi henüz açılmadı.' : /fetch/i.test(m) ? 'Sunucuya ulaşılamadı.' : 'Olmadı: ' + m);
}
async function rpc(ad, p) { const { data, error } = await sb.rpc(ad, p); if (error) { bil(hataMetni(error), true); throw error; } return data; }
