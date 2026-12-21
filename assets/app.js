"use strict";
const T=window.PictikTools;
const $=id=>document.getElementById(id);
const configs={
 seo:{title:"SEO Meta Tag Generator",description:"Create metadata for search engines and social sharing.",action:"Generate meta tags",result:"Meta tags & preview",icon:"⌕",notice:"Search previews are illustrative. Search engines may rewrite snippets; title and description lengths are guidelines, not ranking guarantees.",fields:[
 {name:"title",label:"Page title",placeholder:"e.g. Pictik Digital Marketing | SEO Services",required:true,max:200,counter:60},
 {name:"description",label:"Meta description",type:"textarea",placeholder:"Describe your page in one or two sentences.",required:true,max:500,counter:160},
 {name:"url",label:"Canonical page URL",type:"url",placeholder:"https://example.com/services"},
 {name:"siteName",label:"Website name",placeholder:"Pictik Digital Marketing"},
 {name:"image",label:"Social sharing image URL",type:"url",placeholder:"https://example.com/cover.jpg"}]},
 utm:{title:"UTM Campaign URL Builder",description:"Add tracking parameters to a destination link.",action:"Build tracking URL",result:"Campaign URL",icon:"↗",notice:"Use consistent campaign names and avoid personal or confidential information in tracking parameters. Existing non-UTM parameters are preserved.",fields:[
 {name:"url",label:"Destination URL",type:"url",required:true,placeholder:"https://example.com/landing-page"},
 {name:"source",label:"Campaign source",required:true,placeholder:"instagram"},
 {name:"medium",label:"Campaign medium",required:true,placeholder:"paid_social"},
 {name:"campaign",label:"Campaign name",required:true,placeholder:"winter_sale"},
 {name:"term",label:"Campaign term",placeholder:"optional"},
 {name:"content",label:"Campaign content",placeholder:"e.g. reel_variant_a"}]},
 hashtag:{title:"Hashtag Generator",description:"Turn topics and locations into relevant hashtag ideas.",action:"Generate hashtags",result:"Hashtag suggestions",icon:"#",notice:"These are rule-based suggestions, not live trend or search-volume data. Review relevance and each platform’s current hashtag limits before posting.",fields:[
 {name:"keywords",label:"Topics or keywords",type:"textarea",required:true,placeholder:"digital marketing, SEO, video editing",help:"Separate topics with commas or new lines."},
 {name:"industry",label:"Industry or niche",placeholder:"Marketing agency"},
 {name:"location",label:"Location",placeholder:"Sri Ganganagar"},
 {name:"style",label:"Suggestion style",type:"select",options:[["mixed","Balanced"],["niche","Topic-focused"]]},
 {name:"count",label:"Number of hashtags",type:"select",options:[["5","5"],["10","10"],["15","15"],["20","20"],["25","25"],["30","30"]],value:"15"}]},
 roi:{title:"Marketing ROI Calculator",description:"Compare campaign revenue against total marketing costs.",action:"Calculate ROI",result:"Campaign performance",icon:"%",notice:"ROI = (revenue − total campaign costs) ÷ total campaign costs × 100. ROAS = revenue ÷ ad spend. Cost per conversion uses total campaign costs. Include relevant costs for a meaningful estimate.",fields:[
 {name:"currency",label:"Currency",type:"select",options:[["INR","INR — Indian rupee"],["USD","USD — US dollar"],["GBP","GBP — British pound"],["EUR","EUR — Euro"],["AED","AED — UAE dirham"],["CAD","CAD — Canadian dollar"]]},
 {name:"revenue",label:"Campaign revenue",type:"number",required:true,placeholder:"50000"},
 {name:"adSpend",label:"Advertising spend",type:"number",placeholder:"15000"},
 {name:"otherCosts",label:"Other campaign costs",type:"number",placeholder:"5000",help:"Production, agency fees and any other relevant costs."},
 {name:"conversions",label:"Number of conversions",type:"number",placeholder:"100",step:"1"}]}
};
let active="", copyText="", toastTimer;
const states={};
function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function empty(){const wrapper=el("div","empty");wrapper.append(el("span","",configs[active].icon),el("strong","","Ready when you are"),el("div","","Fill in the fields and generate your result."));$("output").replaceChildren(wrapper);$("copy").disabled=true;copyText="";}
function clearError(){$("error").hidden=true;$("error").textContent="";}
function readFields(){return Object.fromEntries(new FormData($("tool-form")).entries());}
function makeField(f,existing={}){
 const wrap=el("div","field"),label=el("label","",f.label+(f.required?" *":""));
 label.htmlFor="field-"+f.name;
 let control=el(f.type==="textarea"?"textarea":f.type==="select"?"select":"input");
 control.id=label.htmlFor;control.name=f.name;control.required=!!f.required;
 if(control.tagName==="INPUT")control.type=f.type||"text";
 if(f.type==="number"){control.min="0";control.step=f.step||"any";control.inputMode="decimal";}
 if(f.placeholder)control.placeholder=f.placeholder;
 if(f.max)control.maxLength=f.max;
 if(f.options)for(const [value,text] of f.options){const option=el("option","",text);option.value=value;control.append(option);}
 if(existing[f.name]!==undefined)control.value=existing[f.name];else if(f.value!==undefined)control.value=f.value;
 if(f.counter){const c=el("span","count");const update=()=>{c.textContent=Array.from(control.value).length+" / "+f.counter+" suggested";};control.addEventListener("input",update);update();label.append(c);}
 wrap.append(label,control);
 if(f.help){const help=el("small","",f.help);help.id=control.id+"-help";control.setAttribute("aria-describedby",help.id);wrap.append(help);}
 return wrap;
}
function selectTool(){
 let next=location.hash.slice(1);if(!Object.hasOwn(configs,next))next="seo";
 if(active===next)return;
 if(active)states[active]=readFields();
 active=next; const c=configs[active];
 document.querySelectorAll("[data-tool]").forEach(a=>{const on=a.dataset.tool===active;a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 $("tool-title").textContent=c.title;$("tool-description").textContent=c.description;$("generate").textContent=c.action;$("result-title").textContent=c.result;$("notice").textContent=c.notice;
 $("fields").replaceChildren(...c.fields.map(f=>makeField(f,states[active]||{})));
 clearError();empty();
}
function resultCode(label,value){$("output").append(el("p","result-label",label),el("pre","code-output",value));}
function metric(label,value){const m=el("div","metric");m.append(el("small","",label),el("strong","",value));return m;}
function generate(e){
 e.preventDefault();clearError();empty();const input=readFields();
 try{
  for(const f of configs[active].fields){if(f.required&&!String(input[f.name]??"").trim())throw new Error("Enter "+f.label.toLowerCase()+".");}
  $("output").replaceChildren();
  if(active==="seo"){
   const r=T.metaTags(input);const preview=el("div","snippet");preview.append(el("small","",r.url||"example.com › page"),el("h4","",r.title),el("p","",r.description));$("output").append(el("p","result-label","Search preview"),preview);resultCode("Copy into your HTML <head>",r.html);copyText=r.html;
  }else if(active==="utm"){
   const r=T.utmLink(input);resultCode("Your trackable link",r);copyText=r;
  }else if(active==="hashtag"){
   const tags=T.hashtagIdeas(input);if(!tags.length)throw new Error("No usable hashtags could be generated. Try shorter words containing letters.");const wrap=el("div","tags");for(const tag of tags)wrap.append(el("span","tag",tag));$("output").append(el("p","result-label",tags.length+" suggestions"),wrap);copyText=tags.join(" ");
  }else{
   const r=T.roi(input);const fmt=new Intl.NumberFormat("en-IN",{style:"currency",currency:input.currency,maximumFractionDigits:2});const num=new Intl.NumberFormat("en-IN",{maximumFractionDigits:2});const money=v=>v===null?"N/A":fmt.format(v);const roas=r.roas===null?"N/A":num.format(r.roas)+"×";const percent=num.format(r.roiPercent)+"%";
   const main=el("div","metric-main"+(r.roiPercent<0?" negative":""));main.append(el("small","","Return on investment"),el("strong","",percent));
   const grid=el("div","metrics");grid.append(metric("Net campaign return",money(r.profit)),metric("Total campaign costs",money(r.totalCost)),metric("Return on ad spend",roas),metric("Cost per conversion",money(r.cpa)));$("output").append(main,grid);
   copyText=["Marketing ROI: "+percent,"Net campaign return: "+money(r.profit),"Total campaign costs: "+money(r.totalCost),"ROAS: "+roas,"Cost per conversion: "+money(r.cpa)].join("\n");
  }
  $("copy").disabled=false;
 }catch(error){empty();$("error").textContent=error.message;$("error").hidden=false;}
}
function toast(message){clearTimeout(toastTimer);$("toast").textContent=message;$("toast").hidden=false;toastTimer=setTimeout(()=>$("toast").hidden=true,2800);}
async function copy(){
 if(!copyText)return;
 try{
  if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(copyText);}else{
    const field=el("textarea");field.value=copyText;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();const success=document.execCommand("copy");field.remove();if(!success)throw new Error("Copy unavailable");
  }
  toast("Copied to clipboard.");
 }catch{toast("Clipboard unavailable. Select the result and copy manually.");}
}
$("tool-form").addEventListener("submit",generate);
$("tool-form").addEventListener("input",()=>{clearError();if(copyText)empty();});
$("copy").addEventListener("click",copy);
$("reset").addEventListener("click",()=>{states[active]={};$("fields").replaceChildren(...configs[active].fields.map(f=>makeField(f)));clearError();empty();});
window.addEventListener("hashchange",selectTool);selectTool();
