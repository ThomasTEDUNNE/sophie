"use strict";
const $=id=>document.getElementById(id);let installEvent=null,toastTimer;
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function toast(text){$("toast").textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").textContent="",3500)}
function refreshInstall(){const installed=standalone();$("install").hidden=installed;$("help-install").hidden=!installEvent||installed}
function help(){if(!$("help").open)$("help").showModal()}
async function install(){if(!installEvent){help();return}const event=installEvent;installEvent=null;try{await event.prompt();await event.userChoice}catch{help()}refreshInstall()}
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installEvent=event;refreshInstall()});
window.addEventListener("appinstalled",()=>{installEvent=null;refreshInstall();if($("help").open)$("help").close();toast("SOPHIE est installé.")});
$("install").addEventListener("click",install);$("help-install").addEventListener("click",install);$("install-help").addEventListener("click",help);$("close-help").addEventListener("click",()=>$("help").close());
$("share").addEventListener("click",async()=>{const url=new URL("./",location.href).href;try{if(navigator.share){await navigator.share({title:"SOPHIE — Espace enseignants",url});return}}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(url);toast("Lien du portail copié.")}catch{window.prompt("Copiez le lien SOPHIE :",url)}});
function network(){$("offline").hidden=navigator.onLine}window.addEventListener("online",network);window.addEventListener("offline",network);network();refreshInstall();
if("serviceWorker"in navigator){navigator.serviceWorker.register("./sw.js").catch(()=>{});}
