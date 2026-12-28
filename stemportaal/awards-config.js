// Laat mode op 'local' staan voor een volledig offline juryavond.
// Voor live stemmen: voer eerst supabase-awards.sql uit in je eigen project.
// Vul enkel je Project URL en publishable (of legacy anon) key in.
// Nooit een secret key / service_role key of de host- en stemcodes hier plakken!
window.MAGAZIN_AWARD_CONFIG = {
  mode: 'supebase', // 'local' of 'supabase'
  supabaseUrl: 'https://mzdpxobmojkmfqfvzlgy.supabase.co', // https://xxxxxxxx.supabase.co
  publishableKey: 'sb_publishable_12OPtU9_eq9Vp2zsHtfQYA_ZvleH8_D', // sb_publishable_... of legacy anon JWT
  pollMs: 1800,
  votePageUrl: '', // optioneel: HTTPS-URL van apart gehost stemportaal/index.html
  // Eigen foto's (optioneel): plaats in assets/awards/ en vul hier het pad in.
  // Bestaande stripportretten worden automatisch gebruikt voor de hoofdcast.
  portraits: { robin: 'assets/awards/robin.webp' /* , buiksy: 'assets/awards/buiksy.webp' */ }
};
