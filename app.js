/* MAIN APP: units, notes list, deadlines, resources, Home tab, tabs. Data comes from notes-data.js and official.js. */
var REMOTE={"deadlines":[],"resources":[],"notes":[],"announcements":[]};
(function(){
  var KEY="cdev24yr3s1";
  var S={d:{units:[],deadlines:[],resources:[]},cur:0,edit:null};
  function blank(){return["ANSC 359","CDEV 318","HORT 311","AGHE 336","CDEV 314","SOCI 302","CDEV 351","AGED 331"].map(function(x){return{name:x,notes:[]}})}
  function seed(){S.d.seeded=S.d.seeded||[];if(S.d.seeded.indexOf("mv351")<0){var fi=-1,ti=-1;S.d.units.forEach(function(u,i){var n=u.name.replace(/\s+/g,"").toUpperCase();if(n.indexOf("AGHE336")>-1)fi=i;if(n.indexOf("CDEV351")>-1)ti=i});if(fi>-1&&ti>-1){var isA=function(n){return n.sid&&n.sid.indexOf("aghe-")===0};var mv=S.d.units[fi].notes.filter(isA);S.d.units[fi].notes=S.d.units[fi].notes.filter(function(n){return !isA(n)});S.d.units[ti].notes=mv.concat(S.d.units[ti].notes)}S.d.seeded.push("mv351");save()}S.d.units.forEach(function(u){if(u.name==="Unit 8")u.name="AGED 331"});if(S.d.seeded.indexOf("retire1")<0){var RT=["Revision Book: Formula Sheet and Theory (Topics 2-5)","Revision Book: Worked Examples, Common Mistakes and Practice"];S.d.units.forEach(function(u){u.notes=u.notes.filter(function(n){return RT.indexOf(n.title)<0})});S.d.seeded.push("retire1");save()}var add={};SEED.concat(SEED2,SEED3,SEED4,SEED5).forEach(function(x){if(S.d.seeded.indexOf(x.sid)>-1)return;var p=(x.u||"ANSC").replace(/\s+/g,"").toUpperCase(),ui=-1;S.d.units.forEach(function(u,i){if(ui<0&&u.name.replace(/\s+/g,"").toUpperCase().indexOf(p)>-1)ui=i});if(ui<0)return;(add[ui]=add[ui]||[]).push({sid:x.sid,title:x.title,body:x.body,html:x.html,tag:x.tag,date:x.date});S.d.seeded.push(x.sid)});var ch=false;for(var k in add){S.d.units[+k].notes=add[k].concat(S.d.units[+k].notes);ch=true}if(ch)save()}
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function load(){try{var r=localStorage.getItem(KEY);if(r){var d=JSON.parse(r);if(d&&d.units&&d.units.length===8){S.d={units:d.units,deadlines:d.deadlines||[],resources:d.resources||[],seeded:d.seeded||[]};return}}}catch(e){}S.d.units=blank()}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S.d))}catch(e){var w=$("warn");if(w)w.hidden=false}}
  function unitOpts(){return S.d.units.map(function(u,i){return'<option value="'+i+'">'+esc(u.name)+'</option>'}).join("")}
  function fillSelects(){var v1=$("du").value,v2=$("ru").value,v3=$("dfu").value,v4=$("rfu").value;$("du").innerHTML=unitOpts();$("ru").innerHTML=unitOpts();$("dfu").innerHTML='<option value="">All units</option>'+unitOpts();$("rfu").innerHTML='<option value="">All units</option>'+unitOpts();if(v1)$("du").value=v1;if(v2)$("ru").value=v2;$("dfu").value=v3;$("rfu").value=v4}
  function grp(n){var m=/^[A-Za-z]+/.exec(n.trim());var p=m?m[0].toUpperCase():"";return(!p||p==="UNIT")?"Other":p}
  function renderUnits(){var order=[],map={};S.d.units.forEach(function(u,i){var g=grp(u.name);if(!map[g]){map[g]=[];order.push(g)}map[g].push(i)});
    $("units").innerHTML=order.map(function(g){return'<li class="g">'+esc(g)+' ('+map[g].length+')</li>'+map[g].map(function(i){var u=S.d.units[i];return'<li class="k'+(i===S.cur?" on":"")+'" data-i="'+i+'">&#128193; '+esc(u.name)+'<span class="n">'+u.notes.length+'</span></li>'}).join("")}).join("")}
  function renderNotes(){
    var q=$("q").value.trim().toLowerCase(),u=S.d.units[S.cur],items=[];
    if(q){S.d.units.forEach(function(un,ui){un.notes.forEach(function(n,ni){if((n.title+" "+n.body+" "+(n.tag||"")).toLowerCase().indexOf(q)>-1)items.push({n:n,ui:ui,ni:ni})})});$("utitle").textContent="Search results ("+items.length+")"}
    else{u.notes.forEach(function(n,ni){items.push({n:n,ui:S.cur,ni:ni})});$("utitle").textContent="\uD83D\uDCC2 "+u.name}
    $("list").innerHTML=items.map(function(it){return'<div class="item"><h3>'+esc(it.n.title||"Untitled")+(it.n.tag?'<span class="tag">'+esc(it.n.tag)+'</span>':"")+'</h3>'+(it.n.html?'<div class="rich">'+it.n.html+'</div>':'<pre>'+esc(it.n.body)+'</pre>')+'<div class="meta">'+esc(S.d.units[it.ui].name)+' · '+esc(it.n.date)+'</div><div class="row" style="margin-top:8px">'+(it.n.html?'':'<button data-a="e" data-u="'+it.ui+'" data-n="'+it.ni+'">Edit</button>')+'<button class="danger" data-a="d" data-u="'+it.ui+'" data-n="'+it.ni+'">Delete</button></div></div>'}).join("")||'<div class="empty">No notes here yet. Add your first one above.</div>';
  }
  function days(ds){var t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(ds+"T00:00:00")-t)/86400000)}
  function renderDead(){
    var dq=$("dq").value.trim().toLowerCase(),du2=$("dfu").value,dp=$("dfp").value;var a=S.d.deadlines.map(function(x,i){return{x:x,i:i}}).filter(function(o){var x=o.x;if(du2!==""&&String(x.unit)!==du2)return false;if(dq&&(x.title+" "+x.type).toLowerCase().indexOf(dq)<0)return false;var n=days(x.date);if(dp==="up"&&n<0)return false;if(dp==="past"&&n>=0)return false;return true}).sort(function(p,q){return p.x.date<q.x.date?-1:1});$("dcount").textContent=a.length+" of "+S.d.deadlines.length+" deadlines";var dn=doneSet();
    $("dlist").innerHTML=a.map(function(o){var n=days(o.x.date),lab=n<0?"Overdue by "+(-n)+" day"+(n===-1?"":"s"):n===0?"Today":n+" day"+(n===1?"":"s")+" left";
      return'<div class="item'+(dn[dkey(o.x)]?' done':'')+'"><h3><input type="checkbox" class="dchk" data-k="'+esc(dkey(o.x))+'"'+(dn[dkey(o.x)]?' checked':'')+' style="width:auto;margin-right:8px">'+esc(o.x.title)+'<span class="tag">'+esc(o.x.type)+'</span></h3><div class="meta">'+esc((S.d.units[o.x.unit]||{}).name||"")+' · '+esc(o.x.date)+'</div><div class="due '+(n<=7?"soon":"")+'">'+lab+'</div><div class="row" style="margin-top:8px"><button class="danger" data-a="dd" data-i="'+o.i+'">Delete</button></div></div>'}).join("")||'<div class="empty">No deadlines yet.</div>';
  }
  var RKF="";
  function rkey(){return"cdev-done-"+(localStorage.getItem("cdev-session")||"x")}
  function doneSet(){try{return JSON.parse(localStorage.getItem(rkey()))||{}}catch(e){return{}}}
  function dkey(x){return x.title+"|"+x.unit+"|"+x.date}
  function setDone(k,v){var d=doneSet();if(v)d[k]=1;else delete d[k];try{localStorage.setItem(rkey(),JSON.stringify(d))}catch(e){}}
  function onDone(e){var c=e.target.closest(".dchk");if(!c)return;setDone(c.dataset.k,c.checked);renderDead();renderHome()}
  function renderRes(){
    var rq=$("rq").value.trim().toLowerCase(),ru2=$("rfu").value,rs=S.d.resources.map(function(r,i){return{r:r,i:i}}).filter(function(o){if(ru2!==""&&String(o.r.unit)!==ru2)return false;if(RKF&&(o.r.kind||"Reading")!==RKF)return false;return !rq||(o.r.title+" "+o.r.url).toLowerCase().indexOf(rq)>-1});$("rcount").textContent=rs.length+" of "+S.d.resources.length+" items";$("rchips").innerHTML=["All","Past paper","Assignment","Video","Reading"].map(function(k){return'<button class="chip'+((k==="All"?!RKF:RKF===k)?" on":"")+'" data-k="'+k+'">'+(k==="All"?"All":k+"s")+"</button>"}).join("");$("rlist").innerHTML=rs.map(function(o){var r=o.r,i=o.i;return'<div class="item"><h3><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a><span class="tag">'+esc(r.kind||"Reading")+'</span></h3><div class="meta">'+esc((S.d.units[r.unit]||{}).name||"")+'</div><div class="row" style="margin-top:8px"><button class="danger" data-a="rd" data-i="'+i+'">Delete</button></div></div>'}).join("")||'<div class="empty">No resources yet. Add links to readings, videos or past papers.</div>';
  }
  function render(){renderUnits();renderNotes();fillSelects();renderDead();renderRes()}
  document.querySelector(".tabs").onclick=function(e){var b=e.target.closest("button");if(!b)return;
    Array.prototype.forEach.call(document.querySelectorAll(".tabs button"),function(x){x.classList.toggle("on",x===b)});
    ["home","notes","dead","res","rev","quiz","tt","ask","adm"].forEach(function(t){$("p-"+t).hidden=(t!==b.dataset.t)});var tt=b.dataset.t;if(tt==="home")renderHome();if(tt==="rev")renRev();if(tt==="tt")renTT();if(tt==="ask")renAsk();if(tt==="quiz")renQuiz();if(tt==="adm")renAdm()};
  $("units").onclick=function(e){var li=e.target.closest("li");if(!li||li.dataset.i===undefined)return;S.cur=+li.dataset.i;$("q").value="";cancelEdit();render()};
  $("q").oninput=renderNotes;
  $("ren").onclick=function(){var u=S.d.units[S.cur],box=$("utitle"),inp=document.createElement("input");inp.value=u.name;box.textContent="";box.appendChild(inp);inp.focus();inp.select();
    inp.onblur=function(){var v=inp.value.trim();if(v)u.name=v;save();render()};inp.onkeydown=function(e){if(e.key==="Enter")inp.blur()}};
  function cancelEdit(){S.edit=null;$("nt").value="";$("nb").value="";$("save").textContent="Save note";$("cancel").hidden=true}
  $("cancel").onclick=cancelEdit;
  $("save").onclick=function(){var t=$("nt").value.trim(),b=$("nb").value,tag=$("ntag").value;if(!t&&!b.trim())return;
    if(S.edit){var n=S.d.units[S.edit.u].notes[S.edit.n];n.title=t;n.body=b;n.tag=tag}
    else S.d.units[S.cur].notes.unshift({title:t,body:b,tag:tag,date:new Date().toLocaleDateString()});
    save();cancelEdit();render()};
  $("list").onclick=function(e){var b=e.target.closest("button");if(!b)return;var ui=+b.dataset.u,ni=+b.dataset.n;
    if(b.dataset.a==="e"){var n=S.d.units[ui].notes[ni];S.cur=ui;S.edit={u:ui,n:ni};$("q").value="";render();$("nt").value=n.title;$("nb").value=n.body;if(n.tag)$("ntag").value=n.tag;$("save").textContent="Update note";$("cancel").hidden=false;$("nt").focus()}
    else if(b.dataset.a==="d"){if(b.dataset.sure){S.d.units[ui].notes.splice(ni,1);save();cancelEdit();render()}else{b.dataset.sure="1";b.textContent="Tap again to delete"}}};
  $("dadd").onclick=function(){var t=$("dt").value.trim(),d=$("dd").value;if(!t||!d)return;S.d.deadlines.push({title:t,unit:+$("du").value,type:$("dty").value,date:d});$("dt").value="";$("dd").value="";save();renderDead()};
  $("dlist").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.sure){S.d.deadlines.splice(+b.dataset.i,1);save();renderDead()}else{b.dataset.sure="1";b.textContent="Tap again to delete"}};
  $("radd").onclick=function(){var t=$("rt").value.trim(),l=$("rl").value.trim();if(!t||!l)return;if(!/^https?:\/\//i.test(l))l="https://"+l;S.d.resources.push({title:t,url:l,unit:+$("ru").value,kind:$("rk").value});$("rt").value="";$("rl").value="";save();renderRes()};
  $("dlist").addEventListener("change",onDone);$("p-home").addEventListener("change",onDone);
  $("rchips").onclick=function(e){var b=e.target.closest("button");if(!b)return;RKF=b.dataset.k==="All"?"":b.dataset.k;renderRes()};
  $("rlist").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.sure){S.d.resources.splice(+b.dataset.i,1);save();renderRes()}else{b.dataset.sure="1";b.textContent="Tap again to delete"}};
  ["dq","dfu","dfp"].forEach(function(id){$(id).oninput=renderDead;$(id).onchange=renderDead});["rq","rfu"].forEach(function(id){$(id).oninput=renderRes;$(id).onchange=renderRes});
  var T={left:1500,run:null,brk:false},ICONS={ANSC359:'🐄',CDEV318:'🤝',HORT311:'🌱',AGHE336:'🏠',CDEV314:'🧭',SOCI302:'📊',CDEV351:'🔬',AGED331:'🏘️'};
  function icon(n){return ICONS[n.replace(/\s+/g,'').toUpperCase()]||'📘'}
  function tmShow(){var e=$('tm');if(e){var m=Math.floor(T.left/60),s=T.left%60;e.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s}var g=$('tgo');if(g)g.textContent=T.run?'Pause':'Start'}
  function tmTick(){T.left--;if(T.left<=0){T.brk=!T.brk;T.left=T.brk?300:1500}tmShow()}
  function stat(i,n,l){return '<div class="stat"><span>'+i+'</span><b>'+n+'</b><small>'+l+'</small></div>'}
  function renderHome(){var nn=0;S.d.units.forEach(function(u){nn+=u.notes.length});
    var dn=doneSet(),up=S.d.deadlines.map(function(x){return{x:x,n:days(x.date)}}).filter(function(o){return o.n>=0}).sort(function(a,b){return a.n-b.n});
    var h=(window.annHTML?annHTML():'')+(window.galHTML?galHTML():'')+(window.aboutHTML?aboutHTML():'')+'<div class="stats">'+stat('📚',nn,'Notes')+stat('🗂️',S.d.units.length,'Units')+stat('⏰',S.d.deadlines.length,'Deadlines')+stat('🔗',S.d.resources.length,'Resources')+'</div>';
    h+=(window.todayHTML?todayHTML():'')+(window.examHTML?examHTML():'')+'<div class="hgrid"><div class="card"><h2>Next deadlines <small class="hint">'+up.filter(function(o){return dn[dkey(o.x)]}).length+' of '+up.length+' done</small></h2>'+(up.filter(function(o){return !dn[dkey(o.x)]}).slice(0,5).map(function(o){return'<div class="dl"><span><input type="checkbox" class="dchk" data-k="'+esc(dkey(o.x))+'" style="width:auto;margin-right:8px">'+esc(o.x.title)+'<small>'+esc((S.d.units[o.x.unit]||{}).name||'')+' · '+esc(o.x.type)+'</small></span><b class="'+(o.n<=7?'soon':'')+'">'+(o.n===0?'Today':o.n+' day'+(o.n===1?'':'s'))+'</b></div>'}).join('')||'<div class="empty">No upcoming deadlines. Add one in the Deadlines tab.</div>')+'</div><div class="card"><h2>Study timer</h2><div id="tm" class="tm">25:00</div><div class="row"><button class="pri" id="tgo">Start</button><button id="trs">Reset</button></div><div class="hint">25 min focus, then a 5 min break.</div></div></div>';
    h+='<h2 class="sec">Your units</h2><div class="ug">'+S.d.units.map(function(u,i){return'<button class="uc" data-i="'+i+'" style="--h:'+(i*47)+'"><span class="ic">'+icon(u.name)+'</span><b>'+esc(u.name)+'</b><small>'+u.notes.length+' note'+(u.notes.length===1?'':'s')+'</small></button>'}).join('')+'</div>';
    $('p-home').innerHTML=h;tmShow()}
  $('p-home').onclick=function(e){var u=e.target.closest('.uc'),g=e.target.closest('#tgo'),r=e.target.closest('#trs');
    if(u){S.cur=+u.dataset.i;$('q').value='';render();document.querySelector('.tabs button[data-t="notes"]').click()}
    else if(g){if(T.run){clearInterval(T.run);T.run=null}else T.run=setInterval(tmTick,1000);tmShow()}
    else if(r){clearInterval(T.run);T.run=null;T.brk=false;T.left=1500;tmShow()}};
  try{var th=localStorage.getItem('cdev-theme');if(th)document.documentElement.setAttribute('data-theme',th)}catch(e){}
  $('theme').onclick=function(){var r=document.documentElement,dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':window.matchMedia('(prefers-color-scheme:dark)').matches,n=dark?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('cdev-theme',n)}catch(e){}};
  function mergeOff(){var k=function(x){return x.title+"|"+x.unit+"|"+(x.date||x.url)};["deadlines","resources"].forEach(function(t){S.d[t]=S.d[t].filter(function(x){return !x.off});var have={};S.d[t].forEach(function(x){have[k(x)]=1});(OFFICIAL[t]||[]).concat(REMOTE[t]||[]).forEach(function(x){if(!have[k(x)]){have[k(x)]=1;var c={};for(var q in x)c[q]=x[q];c.off=1;S.d[t].push(c)}})});S.d.units.forEach(function(u){u.notes=u.notes.filter(function(n){return !n.off})});(OFFICIAL.notes||[]).concat(REMOTE.notes||[]).forEach(function(n){var u=S.d.units.filter(function(x){return x.name===n.unit})[0];if(u&&!u.notes.some(function(m){return m.title===n.title}))u.notes.unshift({title:n.title,body:n.body,html:n.html,tag:n.tag,date:n.date,off:1})});save()}
  load();seed();mergeOff();render();renderHome();window.CDEV={S:S,render:render,renderHome:renderHome,save:save,mergeOff:mergeOff};
  try{fetch("data.json?"+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d&&typeof d==="object"){REMOTE={deadlines:d.deadlines||[],resources:d.resources||[],notes:d.notes||[],announcements:d.announcements||[]};mergeOff();render();renderHome()}}).catch(function(){})}catch(e){}
})();
