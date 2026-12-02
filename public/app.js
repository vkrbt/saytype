'use strict';
const text=document.querySelector('#demo-text');
const phrase=text.textContent;
const play=document.querySelector('#demo-play');
const notch=document.querySelector('#demo-notch');
const label=document.querySelector('#notch-label');
const state=document.querySelector('#demo-state');
let running=false, visible=false, timer, runID=0, userPaused=false;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function stopDemo(){
 clearTimeout(timer);runID++;running=false;play.disabled=false;
 notch.classList.remove('listening');label.textContent='Удерживайте ⌥ справа';text.textContent=phrase;state.textContent='Готово к отправке';
}
function schedule(){clearTimeout(timer);if(visible&&!document.hidden&&!reducedMotion.matches&&!userPaused)timer=setTimeout(()=>runDemo(),3200);}
async function runDemo(){
 if(running)return;clearTimeout(timer);running=true;play.disabled=true;const id=++runID;
 notch.classList.add('listening');label.textContent='Слушаю…';state.textContent='Распознаётся на Mac';text.textContent='';
 const words=phrase.split(' ');
 if(reducedMotion.matches)text.textContent=phrase;
 else for(let i=0;i<words.length;i++){if(id!==runID)return;text.textContent=words.slice(0,i+1).join(' ');await pause(150);}
 await pause(450);if(id!==runID)return;
 notch.classList.remove('listening');label.textContent='Текст готов';state.textContent='Демонстрация завершена';play.disabled=false;running=false;schedule();
}
play.addEventListener('click',()=>runDemo());
const pauseButton=document.querySelector('#demo-pause');
pauseButton.addEventListener('click',()=>{userPaused=!userPaused;pauseButton.textContent=userPaused?'Продолжить':'Пауза';pauseButton.setAttribute('aria-pressed',String(userPaused));if(userPaused)stopDemo();else if(visible&&!document.hidden)runDemo();});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!document.hidden&&!reducedMotion.matches&&!userPaused)runDemo();else stopDemo();},{threshold:.35}).observe(document.querySelector('.demo-stage'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopDemo();else if(visible&&!reducedMotion.matches&&!userPaused)runDemo();});
reducedMotion.addEventListener('change',()=>{stopDemo();if(!reducedMotion.matches&&visible&&!document.hidden&&!userPaused)runDemo();});
document.querySelector('#copy-demo').addEventListener('click',async event=>{try{await navigator.clipboard.writeText(text.textContent);event.target.textContent='Скопировано';}catch{event.target.textContent='Выделите текст вручную';}});
fetch('/api/release').then(response=>{if(!response.ok)throw Error();return response.json();}).then(release=>{document.querySelector('#release-meta').textContent=`${release.version} · ${Math.round(release.bytes/1048576)} МБ · Apple Silicon`;document.querySelector('#release-notes').href=release.notes;}).catch(()=>{document.querySelector('#release-meta').textContent='Релиз готовится к публикации';});
