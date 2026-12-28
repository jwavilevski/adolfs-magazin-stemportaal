'use strict';
window.MagazinAwardOnline=(()=>{
 const cfg=window.MAGAZIN_AWARD_CONFIG||{};
 const live=cfg.mode==='supabase';
 const configured=live&&/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.supabaseUrl||'')&&/^(sb_publishable_|eyJ)/.test(cfg.publishableKey||'');
 const tokenOk=s=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s||'');
 async function rpc(name,args){
  if(!configured)throw Error('Live-modus nog niet ingesteld. Controleer awards-config.js.');
  const key=cfg.publishableKey;
  const headers={'Content-Type':'application/json',apikey:key};if(key.startsWith('eyJ'))headers.Authorization='Bearer '+key;
  const r=await fetch(cfg.supabaseUrl.replace(/\/$/,'')+'/rest/v1/rpc/'+name,{method:'POST',headers,body:JSON.stringify(args),cache:'no-store',signal:AbortSignal.timeout(10000)});
  let body;try{body=await r.json();}catch(e){throw Error('Geen geldig antwoord van Supabase ('+r.status+').');}
  if(!r.ok)throw Error(body.message||'Verbindingsfout ('+r.status+').');return body;
 }
 const state=(token,month=null)=>rpc('mag_award_status',{p_token:token,p_month:month});
 const control=(token,month,action)=>rpc('mag_award_control',{p_token:token,p_month:month,p_action:action});
 const vote=(token,month,first,second)=>rpc('mag_award_vote',{p_token:token,p_month:month,p_first:first,p_second:second});
 function get(k){try{return sessionStorage.getItem('mag-award-'+k)||'';}catch(e){return '';}}
 function set(k,v){try{if(v)sessionStorage.setItem('mag-award-'+k,v);else sessionStorage.removeItem('mag-award-'+k);}catch(e){}}
 return {live,configured,tokenOk,state,control,vote,get,set,pollMs:Math.max(1000,Math.min(5000,Number(cfg.pollMs)||1800))};
})();
