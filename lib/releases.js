const configuration=require('../release.json');
let cache;
function selectRelease(releases){
 if(!Array.isArray(releases))return null;
 const prefix=`https://github.com/${configuration.repository}/releases/`;
 for(const release of [...releases].filter(r=>!r.draft&&r.published_at).sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at))){
  const asset=(release.assets||[]).find(a=>a.state==='uploaded'&&/^SayType.*arm64\.dmg$/i.test(a.name)&&a.browser_download_url?.startsWith(prefix+'download/'));
  if(asset)return {version:release.tag_name.replace(/^v/,''),url:asset.browser_download_url,notes:release.html_url?.startsWith(prefix)?release.html_url:`https://github.com/${configuration.repository}/releases`,bytes:asset.size,publishedAt:release.published_at,beta:release.prerelease};
 }
 return null;
}
async function latestRelease(){
 if(cache&&Date.now()-cache.time<60000)return cache.value;
 try{
  const response=await fetch(`https://api.github.com/repos/${configuration.repository}/releases?per_page=20`,{headers:{Accept:'application/vnd.github+json','User-Agent':'SayType-website'},signal:AbortSignal.timeout(6000)});
  if(!response.ok)throw Error('Release unavailable');
  const value=selectRelease(await response.json());
  if(!value)throw Error('No downloadable release');
  cache={time:Date.now(),value};return value;
 }catch(error){if(cache)return cache.value;if(configuration.fallback)return configuration.fallback;throw error;}
}
module.exports={selectRelease,latestRelease};
