/* LOGIN + CREATE ACCOUNT gate. Reads OK and AD from access.js. */
(function(){
var $=function(i){return document.getElementById(i)},mode='in',fails=0,lockUntil=0;
function norm(s){return s.toUpperCase().replace(/\s+/g,'')}
function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(d){return Array.prototype.map.call(new Uint8Array(d),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
function users(){try{return JSON.parse(localStorage.getItem('cdev-users')||'{}')}catch(e){return{}}}
function msg(t,ok){var m=$('gmsg');m.textContent=t;m.className=ok?'ok':'bad'}
function unlock(reg,h){document.body.classList.remove('locked');document.body.classList.toggle('admin',AD.indexOf(h)>-1);window.wm&&wm(reg);window.remind&&remind();$('out').hidden=false;$('who').textContent='Signed in: '+reg;try{localStorage.setItem('cdev-session',reg)}catch(e){}$('gpw').value='';$('gpw2').value=''}
function setMode(m){mode=m;$('tin').classList.toggle('on',m==='in');$('tup').classList.toggle('on',m==='up');$('gpw2').hidden=(m!=='up');$('gsub').textContent=m==='up'?'Create account':'Log in';$('gpw').autocomplete=m==='up'?'new-password':'current-password';msg('')}
function bad(t){fails++;if(fails>=5){lockUntil=Date.now()+30000;fails=0;t+=' Too many tries: wait 30 seconds.'}msg(t)}
function go(){
  if(Date.now()<lockUntil){msg('Please wait a few seconds and try again.');return}
  var reg=norm($('greg').value),pw=$('gpw').value;
  if(!reg||!pw){msg('Enter your registration number and password.');return}
  if(!window.crypto||!crypto.subtle){msg('This browser cannot run secure login. Open the site over https in an up-to-date browser.');return}
  sha('cdev24|'+reg).then(function(h){
    if(OK.indexOf(h)<0){bad('Access denied. This registration number is not on the approved list.');return}
    var u=users();
    if(mode==='up'){
      if(pw.length<6){msg('Use a password of at least 6 characters.');return}
      if(pw!==$('gpw2').value){msg('The two passwords do not match.');return}
      if(u[h]){msg('An account already exists for this number. Please log in.');return}
      sha('cdev24pw|'+reg+'|'+pw).then(function(p){u[h]=p;try{localStorage.setItem('cdev-users',JSON.stringify(u))}catch(e){msg('Could not save the account: browser storage is blocked.');return}unlock(reg,h)})
    }else{
      if(!u[h]){msg('No account yet for this number. Tap Create account.');return}
      sha('cdev24pw|'+reg+'|'+pw).then(function(p){if(p===u[h]){fails=0;unlock(reg,h)}else bad('Wrong password.')})
    }
  })
}
$('tin').onclick=function(){setMode('in')};$('tup').onclick=function(){setMode('up')};$('gsub').onclick=go;
['greg','gpw','gpw2'].forEach(function(i){$(i).onkeydown=function(e){if(e.key==='Enter')go()}});
$('out').onclick=function(){try{localStorage.removeItem('cdev-session')}catch(e){}$('out').hidden=true;$('who').textContent='';document.body.classList.add('locked');document.body.classList.remove('admin');window.wm&&wm('');setMode('in');$('greg').value=''};
try{var ss=localStorage.getItem('cdev-session');if(ss&&window.crypto&&crypto.subtle)sha('cdev24|'+ss).then(function(h){if(OK.indexOf(h)>-1&&users()[h])unlock(ss,h)})}catch(e){}
})();
