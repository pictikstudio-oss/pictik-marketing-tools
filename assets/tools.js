/* Pure functions, usable in browsers and Node.js. */
(function(root,factory){
  const tools=factory();
  if(typeof module==="object"&&module.exports) module.exports=tools;
  else root.PictikTools=tools;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const clean=v=>String(v??"").trim();
  const escapeHTML=v=>clean(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function httpURL(value,label="Website URL"){
    let url;
    try{url=new URL(clean(value));}catch{throw new Error(label+" must be a complete URL, starting with https:// or http://.");}
    if(!["http:","https:"].includes(url.protocol)||!url.hostname||url.username||url.password) throw new Error(label+" must be a valid HTTP or HTTPS URL without credentials.");
    return url;
  }
  function metaTags({title,description,url,siteName,image}){
    title=clean(title); description=clean(description); siteName=clean(siteName);
    if(!title||!description) throw new Error("Enter a page title and description.");
    url=clean(url)?httpURL(url,"Page URL").href:"";
    image=clean(image)?httpURL(image,"Image URL").href:"";
    const a=escapeHTML;
    const lines=[`<title>${a(title)}</title>`,`<meta name="description" content="${a(description)}">`,`<meta property="og:type" content="website">`,`<meta property="og:title" content="${a(title)}">`,`<meta property="og:description" content="${a(description)}">`];
    if(url) lines.push(`<link rel="canonical" href="${a(url)}">`,`<meta property="og:url" content="${a(url)}">`);
    if(siteName) lines.push(`<meta property="og:site_name" content="${a(siteName)}">`);
    if(image) lines.push(`<meta property="og:image" content="${a(image)}">`);
    lines.push(`<meta name="twitter:card" content="${image?"summary_large_image":"summary"}">`,`<meta name="twitter:title" content="${a(title)}">`,`<meta name="twitter:description" content="${a(description)}">`);
    if(image) lines.push(`<meta name="twitter:image" content="${a(image)}">`);
    return {title,description,url,html:lines.join("\n")};
  }
  function utmLink({url,source,medium,campaign,term,content}){
    const result=httpURL(url,"Destination URL");
    if(!clean(source)||!clean(medium)||!clean(campaign)) throw new Error("Enter source, medium and campaign.");
    for(const [key,value] of Object.entries({source,medium,campaign,term,content})){
      if(clean(value)) result.searchParams.set("utm_"+key,clean(value)); else result.searchParams.delete("utm_"+key);
    }
    return result.href;
  }
  function hashtagIdeas({keywords,industry="",location="",count=15,style="mixed"}){
    const tokenize=v=>clean(v).normalize("NFKC").split(/[,;\n]+/).map(s=>s.trim().replace(/^#+/,"")).filter(Boolean);
    const slug=v=>v.normalize("NFKC").toLocaleLowerCase().replace(/[^\p{L}\p{M}\p{N}_]/gu,"");
    const topics=tokenize(keywords); if(!topics.some(t=>slug(t))) throw new Error("Enter at least one topic or keyword.");
    const limit=Number(count); if(![5,10,15,20,25,30].includes(limit)) throw new Error("Choose a supported hashtag count.");
    const tags=new Set(); const add=v=>{const s=slug(v); if(s&&/[\p{L}]/u.test(s)&&Array.from(s).length<=50) tags.add("#"+s)};
    const subjects=[...topics,...tokenize(industry),...tokenize(location)]; subjects.forEach(add);
    const suffixes=style==="niche"?["tips","guide","ideas","strategy","community","business","expert","services","education","resources","insights","solutions","marketing","online","local","studio","creative","content","trends","inspiration","tutorial","howto","learning","daily","discovery","growth","network","projects","basics","tools"]:["tips","ideas","community","inspiration","daily","guide","content","creative","business","strategy","growth","online","services","trends","insights","education","marketing","resources","solutions","local","studio","tutorial","learning","network","projects","howto","discovery","basics","tools","expert"];
    if(clean(location)) topics.forEach(t=>add(t+" "+location));
    for(const suffix of suffixes) for(const subject of topics) add(subject+" "+suffix);
    return [...tags].slice(0,limit);
  }
  function amount(value,label,{positive=false,optional=false}={}){
    if(!clean(value)&&optional) return 0;
    const n=Number(value);
    if(!clean(value)||!Number.isFinite(n)||n<0||(positive&&n===0)) throw new Error(label+" must be "+(positive?"greater than zero":"zero or more")+".");
    return n;
  }
  function roi({revenue,adSpend,otherCosts=0,conversions}){
    revenue=amount(revenue,"Revenue"); adSpend=amount(adSpend,"Ad spend",{optional:true}); otherCosts=amount(otherCosts,"Other costs",{optional:true});
    const totalCost=adSpend+otherCosts;
    if(!Number.isFinite(totalCost)||totalCost<=0) throw new Error("Enter total campaign costs greater than zero.");
    const profit=revenue-totalCost, roiPercent=profit/totalCost*100,roas=adSpend>0?revenue/adSpend:null;
    let cpa=null;
    if(clean(conversions)){const n=amount(conversions,"Conversions");if(!Number.isInteger(n)) throw new Error("Conversions must be a whole number.");if(n>0)cpa=totalCost/n;}
    if([profit,roiPercent,roas,cpa].some(v=>v!==null&&!Number.isFinite(v))) throw new Error("Values are too large to calculate.");
    return {totalCost,profit,roiPercent,roas,cpa};
  }
  return {escapeHTML,httpURL,metaTags,utmLink,hashtagIdeas,roi};
});
