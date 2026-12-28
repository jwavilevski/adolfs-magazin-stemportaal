'use strict';
window.MagazinAwardModel=(()=>{
 const jurors=[{id:'sdaggy',name:'Jonah'},{id:'pika',name:'Jarne'},{id:'niem',name:'Niel'},{id:'deiz',name:'Diede'}];
 const months=['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December'];
 const portraits={niem:['a',302,185],deiz:['a',580,244],brent:['a',887,210],thomab:['b',338,175],sdaggy:['b',594,225],pika:['b',854,222]};
 const data=window.MAGAZIN_WRAPPED;
 const MAX_START=8;
 const awards=data.awards.map(a=>{const max=Math.max(...a.nominations.map(n=>n.score),1);return {...a,nominations:a.nominations.map(n=>({...n,base:a.type==='hybrid'?Math.round(MAX_START*n.score/max):0}))};});
 const titles={hybrid:'Data + jury',subjective:'Jury-award'};
 function rules(a){return (a.type==='hybrid'?'Datavoorsprong: maximaal '+MAX_START+' startpunten (evenredig met de hoogste score).':'Iedereen begint op nul.')+' Ieder jurylid geeft +4 aan zijn favoriet en +2 aan zijn tweede keuze.';}
 const fresh=()=>({phase:'nominees',ballots:[],revealed:0,voted:0});
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=x=>new Intl.NumberFormat('nl-BE').format(x);
 function rank(index,shown){const a=awards[index],scores=a.nominations.map(n=>({...n,total:n.base,jury:0}));for(const ballot of shown||[]){for(const [id,p] of [[ballot.first,4],[ballot.second,2]]){const row=scores.find(n=>n.id===id);if(row){row.total+=p;row.jury+=p;}}}return scores.sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'nl'));}
 function winners(index,shown){const rows=rank(index,shown);return rows.filter(n=>n.total===rows[0].total);}
 function validBallot(index,voter,first,second){const ids=awards[index]?.nominations.map(n=>n.id)||[];return jurors.some(j=>j.id===voter)&&first!==second&&first!==voter&&second!==voter&&ids.includes(first)&&ids.includes(second);}
 function portrait(id,extra=''){const p=portraits[id],person=data.profiles.find(p=>p.id===id),url=window.MAGAZIN_AWARD_CONFIG?.portraits?.[id];if(url&&/^(assets\/|https:\/\/)/.test(url))return '<div class="show-portrait custom '+extra+'" style="--portrait-color:'+esc(person?.color||'#7b6a51')+'"><img src="'+esc(url)+'" alt="'+esc(person?.name||id)+'" loading="eager"></div>';if(p)return '<div class="show-portrait lineup '+extra+'" style="--portrait-color:'+esc(person?.color||'#7b6a51')+'" role="img" aria-label="Stripportret '+esc(person.name)+'"><div class="show-lineup" style="--sheet:url(assets/cast-'+p[0]+'.webp);--px:'+((p[1]-115)/(1200-230)*100)+'%;--py:'+((p[2]-115)/(800-230)*100)+'%"></div></div>';return '<div class="show-portrait placeholder '+extra+'" style="--portrait-color:'+esc(person?.color||'#7b6a51')+'"><span>'+esc(person?.initial||'?')+'</span><small>Portret volgt</small></div>';}
 return {data,awards,jurors,months,titles,MAX_START,rules,fresh,esc,fmt,rank,winners,validBallot,portrait};
})();
