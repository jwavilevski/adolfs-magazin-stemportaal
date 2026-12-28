'use strict';

window.MagazinAwardOnline = (() => {
  function config() {
    const c = window.MAGAZIN_AWARD_CONFIG || {};
    return {
      mode: String(c.mode || '').trim(),
      url: String(c.supabaseUrl || '').trim().replace(/\/+$/, ''),
      key: String(c.publishableKey || '').trim(),
      pollMs: Math.max(1000, Math.min(5000, Number(c.pollMs) || 1800))
    };
  }

  function isLive() {
    return config().mode === 'supabase';
  }

  function isConfigured() {
    const c = config();

    return c.mode === 'supabase'
      && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(c.url)
      && (c.key.startsWith('sb_publishable_') || c.key.startsWith('eyJ'));
  }

  const tokenOk = s =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s || '');

  async function rpc(name, args) {
    if (!isConfigured()) {
      throw Error('Controleer de live-modus, Project URL en publishable key.');
    }

    const {url, key} = config();

    const headers = {
      'Content-Type': 'application/json',
      apikey: key
    };

    if (key.startsWith('eyJ')) {
      headers.Authorization = 'Bearer ' + key;
    }

    const r = await fetch(url + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers,
      body: JSON.stringify(args),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000)
    });

    let body;
    try {
      body = await r.json();
    } catch (e) {
      throw Error('Ongeldig antwoord van Supabase (' + r.status + ').');
    }

    if (!r.ok) {
      throw Error(body.message || 'Verbindingsfout (' + r.status + ').');
    }

    return body;
  }

  const state = (token, month = null) =>
    rpc('mag_award_status', {
      p_token: token,
      p_month: month
    });

  const control = (token, month, action) =>
    rpc('mag_award_control', {
      p_token: token,
      p_month: month,
      p_action: action
    });

  const vote = (token, month, first, second) =>
    rpc('mag_award_vote', {
      p_token: token,
      p_month: month,
      p_first: first,
      p_second: second
    });

  function get(k) {
    try {
      return sessionStorage.getItem('mag-award-' + k) || '';
    } catch(e) {
      return '';
    }
  }

  function set(k, v) {
    try {
      if (v) sessionStorage.setItem('mag-award-' + k, v);
      else sessionStorage.removeItem('mag-award-' + k);
    } catch(e) {}
  }

  return {
    version: 3,
    get live() { return isLive(); },
    get configured() { return isConfigured(); },
    get pollMs() { return config().pollMs; },
    tokenOk, state, control, vote, get, set
  };
})();
