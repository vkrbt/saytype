const {latestRelease}=require('../lib/releases');
module.exports=async function(req,res){
 if(req.method!=='GET'&&req.method!=='HEAD')return res.status(405).end();
 try{const release=await latestRelease();res.setHeader('Cache-Control','public, s-maxage=60');res.redirect(302,release.url);}
 catch{res.setHeader('Content-Type','text/html; charset=utf-8');res.status(503).send('<!doctype html><html lang="ru"><meta charset="utf-8"><title>Скачивание SayType</title><p>Сборка пока недоступна. Попробуйте чуть позже.</p><a href="/">Вернуться на сайт SayType</a></html>');}
};
