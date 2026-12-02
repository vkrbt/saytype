'use strict';
const text=document.querySelector('#demo-text');
const phrase=text.textContent;
const play=document.querySelector('#demo-play');
const notch=document.querySelector('#demo-notch');
const label=document.querySelector('#notch-label');
const state=document.querySelector('#demo-state');
let running=false;
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
play.addEventListener('click',async()=>{
 if(running)return;running=true;play.disabled=true;
 notch.classList.add('listening');label.textContent='Слушаю…';state.textContent='Распознаётся на Mac';text.textContent='';
 const words=phrase.split(' ');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)text.textContent=phrase;
 else for(let i=0;i<words.length;i++){text.textContent=words.slice(0,i+1).join(' ');await pause(150);}
 await pause(450);notch.classList.remove('listening');label.textContent='Текст готов';state.textContent='Демонстрация завершена';play.disabled=false;running=false;
});
document.querySelector('#copy-demo').addEventListener('click',async event=>{try{await navigator.clipboard.writeText(text.textContent);event.target.textContent='Скопировано';}catch{event.target.textContent='Выделите текст вручную';}});
fetch('/api/release').then(response=>{if(!response.ok)throw Error();return response.json();}).then(release=>{document.querySelector('#release-meta').textContent=`${release.version} · ${Math.round(release.bytes/1048576)} МБ · Apple Silicon`;document.querySelector('#release-notes').href=release.notes;}).catch(()=>{document.querySelector('#release-meta').textContent='Релиз готовится к публикации';});
