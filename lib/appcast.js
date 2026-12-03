const {repository}=require('../release.json');
function selectAppcast(releases){
 if(!Array.isArray(releases))return null;
 const prefix=`https://github.com/${repository}/releases/download/`;
 for(const r of [...releases].filter(r=>!r.draft&&r.published_at).sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at))){
  const assets=(r.assets||[]).filter(a=>a.state==='uploaded'&&a.browser_download_url?.startsWith(prefix+encodeURIComponent(r.tag_name)+'/'));
  if(!assets.some(a=>/^SayType.*arm64\.dmg$/i.test(a.name)))continue;
  const feed=assets.find(a=>a.name==='appcast.xml');if(feed)return feed.browser_download_url;
 }
 return null;
}
module.exports={selectAppcast};
