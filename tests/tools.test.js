const test=require("node:test");
const assert=require("node:assert/strict");
const t=require("../assets/tools.js");
test("SEO escapes reserved HTML characters and builds social tags",()=>{
 const m=t.metaTags({title:'A & <script>',description:'Say "hello"',url:"https://example.com/",image:"https://example.com/a.png"});
 assert.match(m.html,/A &amp; &lt;script&gt;/);assert.match(m.html,/Say &quot;hello&quot;/);assert.match(m.html,/summary_large_image/);assert.match(m.html,/canonical/);
});
test("SEO allows optional URLs but rejects missing title and unsafe schemes",()=>{
 assert.match(t.metaTags({title:"Hi",description:"Example"}).html,/summary"/);
 assert.throws(()=>t.metaTags({title:"",description:"x"}));assert.throws(()=>t.metaTags({title:"x",description:"y",url:"javascript:alert(1)"}));
});
test("UTM retains existing query and hash, encodes values and replaces campaign parameters",()=>{
 const u=new URL(t.utmLink({url:"https://example.com/?x=1&utm_source=old&utm_term=old#section",source:"social media",medium:"paid",campaign:"sale & offer"}));
 assert.equal(u.searchParams.get("x"),"1");assert.equal(u.searchParams.get("utm_source"),"social media");assert.equal(u.searchParams.get("utm_campaign"),"sale & offer");assert.equal(u.searchParams.has("utm_term"),false);assert.equal(u.hash,"#section");
});
test("UTM rejects invalid URL, credentials and required fields",()=>{
 for(const url of ["invalid","ftp://example.com","https://u:p@example.com"])assert.throws(()=>t.utmLink({url,source:"x",medium:"y",campaign:"z"}));
 assert.throws(()=>t.utmLink({url:"https://example.com",source:"",medium:"y",campaign:"z"}));
});
test("hashtag ideas are unique, bounded, valid, and include location",()=>{
 const tags=t.hashtagIdeas({keywords:"SEO, SEO, Digital Marketing",location:"Sri Ganganagar",count:15});
 assert.equal(tags.length,15);assert.equal(new Set(tags).size,15);assert(tags.includes("#seosriganganagar"));assert(tags.every(x=>/^#[\p{L}\p{M}\p{N}_]+$/u.test(x)));
});
test("hashtag generation supports Unicode and invalid choices",()=>{
 assert(t.hashtagIdeas({keywords:"मार्केटिंग",count:5}).includes("#मार्केटिंग"));
 assert.throws(()=>t.hashtagIdeas({keywords:"...",count:5}));assert.throws(()=>t.hashtagIdeas({keywords:"seo",count:100}));
});
test("ROI, ROAS, net return and cost per conversion are computed",()=>{
 assert.deepEqual(t.roi({revenue:50000,adSpend:15000,otherCosts:5000,conversions:100}),{totalCost:20000,profit:30000,roiPercent:150,roas:50000/15000,cpa:200});
});
test("ROI handles losses, missing conversions and no ad spend",()=>{
 const r=t.roi({revenue:0,adSpend:0,otherCosts:500,conversions:0});assert.equal(r.roiPercent,-100);assert.equal(r.roas,null);assert.equal(r.cpa,null);
});
test("ROI rejects zero costs, negatives, non-finite values and fractional conversions",()=>{
 for(const values of [{revenue:1},{revenue:-2,adSpend:1},{revenue:1,adSpend:Infinity},{revenue:1,adSpend:1,conversions:0.5},{revenue:"",adSpend:1}]) assert.throws(()=>t.roi(values));
});
