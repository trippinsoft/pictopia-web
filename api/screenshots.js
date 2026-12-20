// Retrieve only this app's public Apple listing artwork; no user data or credentials.
module.exports=async function handler(req,res){
if(req.method!=="GET"){res.setHeader("Allow","GET");return res.status(405).json({error:"Method not allowed"});}
try{
const response=await fetch("https://itunes.apple.com/lookup?id=6826672202&country=us",{signal:AbortSignal.timeout(8000)});
if(!response.ok)throw Error("Apple lookup unavailable");
const data=await response.json();
const app=data.results?.find(item=>Number(item.trackId)===6826672202);
if(!app)throw Error("Pictopia not found");
const screenshots=(app.screenshotUrls||[]).filter(url=>{try{const parsed=new URL(url);return parsed.protocol==="https:"&&parsed.hostname.endsWith(".mzstatic.com");}catch{return false;}}).slice(0,10);
if(!screenshots.length)throw Error("No published screenshots");
res.setHeader("Cache-Control","public, s-maxage=86400, stale-while-revalidate=604800");
return res.status(200).json({screenshots});
}catch(error){res.setHeader("Cache-Control","no-store");return res.status(503).json({screenshots:[]});}
};
