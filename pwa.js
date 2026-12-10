/* Install-app button and offline helper registration. */
(function(){var ev=null,b=document.getElementById('inst');window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;b.hidden=false});b.onclick=function(){if(ev){ev.prompt();ev=null;b.hidden=true}};window.addEventListener('appinstalled',function(){b.hidden=true});
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})})();
