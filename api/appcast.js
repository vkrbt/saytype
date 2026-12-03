const {repository}=require('../release.json');
const {selectAppcast}=require('../lib/appcast');
module.exports=async function(req,res){
 if(!['GET','HEAD'].includes(req.method))return res.status(405).end();
 try{
  const response=await fetch(`https://api.github.com/repos/${repository}/releases?per_page=20`,{headers:{Accept:'application/vnd.github+json','User-Agent':'SayType-updates'},signal:AbortSignal.timeout(6000)});
  if(!response.ok)throw Error('Release unavailable');
  const url=selectAppcast(await response.json());if(!url)throw Error('No signed update');
  res.setHeader('Cache-Control','public, s-maxage=60, stale-while-revalidate=300');res.setHeader('Location',url);res.status(302).end();
 }catch{res.setHeader('Cache-Control','no-store');res.status(503).end('Update feed temporarily unavailable');}
};
