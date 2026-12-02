const {latestRelease}=require('../lib/releases');
module.exports=async function(req,res){
 if(req.method!=='GET'&&req.method!=='HEAD')return res.status(405).end();
 try{const release=await latestRelease();res.setHeader('Cache-Control','public, s-maxage=60, stale-while-revalidate=300');res.status(200).json(release);}
 catch{res.status(503).json({error:'Релиз временно недоступен. Попробуйте позже.'});}
};
