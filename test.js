"use strict";
const a=require("node:assert/strict"), fs=require("node:fs");
const {meta,notes,commentary,sermons,matchRef,overlap,orderRange,rank}=require("./dist/app.js");
const d=JSON.parse(fs.readFileSync("./dist/index.html","utf8").split('id="bible-data">')[1].split("</script>")[0]);
a.deepEqual(new Set(Object.keys(d)),new Set(meta.map(m=>m[0])));
a.deepEqual(matchRef("시편 23:1–6",meta),["PSA",23,1,23,6]);
a.deepEqual(matchRef("요한복음 14:31~15:9",meta),["JHN",14,31,15,9]);
a.deepEqual(matchRef("요한복음15장5절",meta),["JHN",15,5]);
a.deepEqual(matchRef("1 John 4:8",meta),["1JN",4,8]);
a.deepEqual(matchRef("시편 23장",meta),["PSA",23,null]);
a.equal(matchRef("shepherd",meta),null);
const {parseLocalRef}=require("./dist/app.js");
a.deepEqual(parseLocalRef("1"),{chapter:null,from:1,to:1});
a.deepEqual(parseLocalRef("1절"),{chapter:null,from:1,to:1});
a.deepEqual(parseLocalRef("3절"),{chapter:null,from:3,to:3});
a.deepEqual(parseLocalRef("3-10"),{chapter:null,from:3,to:10});
a.deepEqual(parseLocalRef("3–10"),{chapter:null,from:3,to:10});
a.deepEqual(parseLocalRef("3~10"),{chapter:null,from:3,to:10});
a.deepEqual(parseLocalRef("3절-10절"),{chapter:null,from:3,to:10});
a.deepEqual(parseLocalRef("23장"),{chapter:23,from:null,to:null});
a.deepEqual(parseLocalRef("23:4"),{chapter:23,from:4,to:4});
a.deepEqual(parseLocalRef("23:1-6"),{chapter:23,from:1,to:6});
a.deepEqual(parseLocalRef("23장 1-6절"),{chapter:23,from:1,to:6});
a.equal(parseLocalRef("목자"),null);
a.equal(parseLocalRef("shepherd"),null);
a.equal(parseLocalRef("1 John 4:8"),null);
a.equal(matchRef("1",meta),null);
a.equal(matchRef("3-10",meta),null);
a.deepEqual(orderRange(15,9,14,31),[14,31,15,9]);
a.ok(overlap(["JHN",15,7,8],"JHN",14,31,15,7));
a.ok(!overlap(["JHN",15,8,10],"JHN",14,31,15,7));
a.ok(!overlap(["PSA",15,1,6],"JHN",14,31,15,7));
a.equal(rank(["PSA",23,1,6],23,1,23,6),0);
a.equal(rank(["PSA",23,1,6],23,4,23,5),1);
a.equal(rank(["PSA",23,4,4],23,4,23,5),2);
for(const [b,c,start,end] of [...notes,...commentary,...sermons]){
 for(let v=start;v<=end;v++)a.ok(Object.hasOwn(d[b][c],v),b+" "+c+":"+v);
}
const count=(rows)=>rows.filter(x=>overlap(x,"PSA",23,1,23,6)).length;
a.equal(count(notes)+count(commentary),4);
a.equal(count(sermons),6);
console.log("OK: 66권, 구간 검색, 같은 책의 장간 선택, 자료 범위·우선순위", {notes:notes.length,commentary:commentary.length,sermons:sermons.length});
const w={};require('node:vm').runInNewContext(fs.readFileSync('./dist/study-data.js','utf8'),{window:w});
const {footnotes:f,henry:h}=w.MALSSUM_STUDY;
a.ok(f.GEN.some(([c,v,k,x])=>c===1&&v===1&&k==='f'&&x.includes('Elohim')));
a.ok(f.PSA.some(([c,v,k])=>c===46&&v===0&&k==='f'));
a.ok(f.JHN.some(([c,v,k])=>c===1&&v===23&&k==='x'));
for(const [b,chapters] of Object.entries(d)) for(const [c,vs] of Object.entries(chapters))
 a.ok(h[b][c]?.length||commentary.some(x=>x[0]===b&&x[1]===+c&&x[2]===1&&x[3]===Math.max(...Object.keys(vs).map(Number))));
console.log('PASS: WEB verse and heading notes, cross references, all 1189 chapters covered');
const {localizeReference,footTranslation}=require('./dist/app.js');
require('node:vm').runInNewContext(fs.readFileSync('./dist/footnotes-ko.js','utf8'),{window:w});
const ko=w.MALSSUM_FOOTNOTE_KO, rows=Object.values(f).flat();
const native=rows.filter(x=>x[2]==='f'), refs=rows.filter(x=>x[2]==='x');
a.equal(native.length,1221); a.equal(refs.length,340);
a.equal(Object.keys(ko).length,613);
a.deepEqual(new Set(Object.keys(ko)),new Set(native.map(x=>x[3])));
for(const [,,kind,en] of native) a.match(footTranslation(kind,en,ko),/[가-힣]/u);
for(const [,,kind,en] of refs){
 a.match(footTranslation(kind,en,ko),/[가-힣]/u);
 a.deepEqual(footTranslation(kind,en,ko).match(/\d+/g),en.replace(/\b[1-3] (?=[A-Z])/g,"").match(/\d+/g));
}
a.equal(localizeReference('See Psalms 91:11-12'), '참조: 시편 91:11–12');
a.equal(footTranslation('f','unmapped',ko),null);
const origin=native.find(x=>x[3].includes('Elohim'))[3];
a.match(ko[origin],/אֱלֹהִ֑ים.*엘로힘/);
a.match(ko[native.find(x=>x[3].includes('ἄνωθεν'))[3]],/ἄνωθεν.*다시.*위로부터/);
console.log('PASS: full native-footnote Korean coverage and unchanged cross-reference numbers');
const {getKoreanVerse}=require('./dist/app.js');
require('node:vm').runInNewContext(fs.readFileSync('./dist/korean-krv.js','utf8'),{window:w});
const krv=w.MALSSUM_KRV_KO, krvBooks=krv.verses;
a.equal(Object.keys(krvBooks).length,66);
a.equal(Object.values(krvBooks).reduce((s,b)=>s+Object.keys(b).length,0),1189);
a.equal(Object.values(krvBooks).flatMap(b=>Object.values(b)).reduce((s,ch)=>s+Object.keys(ch).length,0),31102);
a.equal(krvBooks.GEN[1][1],'태초에 하나님이 천지를 창조하시니라');
a.match(krvBooks.PSA[23][1],/여호와는 나의 목자시니 내가 부족함이 없으리로다/);
a.match(krvBooks.JHN[3][16],/하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니/);
a.match(krvBooks.JHN[3][16],/멸망치 않고 영생을 얻게 하려 하심이니라/);
const krvMissing=[];
for(const [b,chs] of Object.entries(d)){
 for(const [c,vs] of Object.entries(chs)){
  a.ok(krvBooks[b][c],b+' '+c);
  for(const v of Object.keys(vs)){
   const got=getKoreanVerse(krv,b,c,v);
   a.ok(got.text||got.reference,b+' '+c+':'+v+' has no Korean text or note');
   if(!got.text)krvMissing.push(b+' '+c+':'+v);
  }
 }
}
a.equal(krvMissing.length,15,krvMissing.join(', '));
for(const expected of ['MAT 17:21','MRK 9:44','LUK 17:36','ACT 8:37','ROM 16:24'])a.ok(krvMissing.includes(expected),expected+' marked missing in KRV');
a.ok(!krvMissing.includes('3JN 1:14')&&!krvMissing.includes('SNG 6:13')&&!krvMissing.includes('2CO 13:14'));
a.ok(krvMissing.includes('1SA 30:31')&&krvMissing.includes('ROM 16:25')&&krvMissing.includes('ACT 8:37')&&krvMissing.includes('MAT 17:21'));
a.equal(getKoreanVerse(krv,'GEN',1,1).text,'태초에 하나님이 천지를 창조하시니라');
a.match(getKoreanVerse(krv,'PSA',23,1).text,/여호와는 나의 목자시니 내가 부족함이 없으리로다/u);
a.match(getKoreanVerse(krv,'JHN',3,16).text,/하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니/u);
a.equal(getKoreanVerse(krv,'ROM',14,24).text,krvBooks.ROM[16][25]);
a.equal(getKoreanVerse(krv,'ROM',14,26).reference,'한글 개역한글판 로마서 16:27');
a.match(getKoreanVerse(krv,'ROM',16,25).reference,/14:24–26/);
a.equal(getKoreanVerse(krv,'3JN',1,14).text,krvBooks['3JN'][1][14]+'\n'+krvBooks['3JN'][1][15]);
a.match(getKoreanVerse(krv,'3JN',1,14).reference,/요한삼서 1:14–15/);
a.equal(getKoreanVerse(krv,'SNG',6,13).text,krvBooks.SNG[6][13]+'\n'+krvBooks.SNG[6][14]);
a.match(getKoreanVerse(krv,'SNG',6,13).reference,/아가 6:13–14/);
a.equal(getKoreanVerse(krv,'2CO',13,14).text,krvBooks['2CO'][13][13]);
a.match(getKoreanVerse(krv,'2CO',13,14).reference,/고린도후서 13:13/);
a.equal(getKoreanVerse(krv,'ACT',8,37).text,'');
a.match(getKoreanVerse(krv,'ACT',8,37).reference,/없습니다/);
a.match(getKoreanVerse(krv,'1SA',30,31).reference,/30:30/);
console.log('PASS: 개역한글판 66 books / 1189 chapters / 31102 verses with key verses and verse-number mappings');
// ---- 단일 통합 화면: 영문 성경 비교 탭 제거, 영어 역본 체크박스(WEB·BSB·KJV·FBV) ----
const app=require('./dist/app.js'), appSource=fs.readFileSync('./dist/app.js','utf8');
a.equal(app.officialLinks,undefined);
for(const token of ['renderOfficial','officialVersions','officialLinks','studyOfficial','paintPick','bilingual','renderEnglishCompare','setMode','englishCompareBody','compareChapter'])a.ok(!appSource.includes(token),'removed UI code still present: '+token);
const template=fs.readFileSync('./index.template.html','utf8');
for(const html of [template,fs.readFileSync('./dist/index.html','utf8')]){
 a.ok(!html.includes('reading-modes')&&!html.includes('data-mode='));
 a.ok(!html.includes('영문 성경 비교')&&!html.includes('id="englishCompare"')&&!html.includes('id="compareChapter"'));
 a.ok(!html.includes('korean-otb'));
 a.match(html,/<div class="layout" id="studyLayout">/);
 a.match(html,/<input id="query" placeholder="시편 23:1–6, 3-10 또는 목자" type="search" required>/);
 a.match(html,/<fieldset class="en-picks" id="enPicks" aria-label="함께 볼 영어 성경">/);
 a.match(html,/<input type="checkbox" id="enPickWeb" data-edition="web" checked>/);
 a.match(html,/<input type="checkbox" id="enPickBsb" data-edition="bsb">/);
 a.match(html,/<input type="checkbox" id="enPickKjv" data-edition="kjv">/);
 a.match(html,/<input type="checkbox" id="enPickFbv" data-edition="fbv">/);
 a.ok(html.indexOf('id="enPickWeb"')<html.indexOf('id="enPickBsb"')&&html.indexOf('id="enPickBsb"')<html.indexOf('id="enPickKjv"')&&html.indexOf('id="enPickKjv"')<html.indexOf('id="enPickFbv"'),'FBV checkbox is 4th after WEB, BSB, KJV');
 a.match(html,/<script src="korean-krv\.js\?v=01"><\/script>/);
 a.match(html,/<script src="english-compare\.js\?v=02"><\/script>/);
 a.match(html,/<script src="app\.js\?v=14"><\/script>/);
 a.match(html,/<a href="https:\/\/ebible\.org\/details\.php\?id=engfbv"[^>]*>Free Bible Version · CC BY-SA 4\.0<\/a>/);
 a.match(html,/한글 본문: 성경전서 개역한글판 \(대한성서공회, 1961 · 저작재산권 만료/);
 for(const gone of ['id="official"','개역개정 · NIV','data-mode="bilingual"','id="studyOfficial"','id="versePick"','id="officialLinks"','renderOfficial'])a.ok(!html.includes(gone),'removed UI still in HTML: '+gone);
}
console.log('PASS: single-screen UI drops the English compare tab and adds WEB/BSB/KJV/FBV checkboxes with app.js?v=14 and english-compare.js?v=02');
const {koreanCommentaryLinks,henryKo}=require('./dist/app.js');
const kh=koreanCommentaryLinks('JHN',14,15);
a.deepEqual(kh.map(x=>x[0]),['요한복음 14장 한국어 주석','요한복음 15장 한국어 주석']);
for(const [b,chs] of Object.entries(d)){
 for(const c of Object.keys(chs)){
  const [link]=koreanCommentaryLinks(b,+c,+c);
  const u=new URL(link[1]);
  a.equal(u.hostname,'scripture.how');
  a.equal(u.searchParams.get('book'),b);
  a.equal(u.searchParams.get('chapter'),c);
  a.equal(u.searchParams.get('source'),'mhc');
  a.equal(u.searchParams.get('view'),'translation');
 }
}
for(const [b,c,v,z,title,body] of henryKo){
 a.ok(h[b][c].some(([start,end])=>start===v&&end===z));
 a.match(title+body,/[가-힣]/u);
}
console.log('PASS: Korean commentary source links use the selected chapters; Korean guides match concise commentary ranges');
const {commentaryLinks,sermonLinks}=require('./dist/app.js');
let dynCommentary=0,dynSermons=0;
for(const [b,chs] of Object.entries(d)) for(const c of Object.keys(chs)){
 const cl=commentaryLinks(b,+c,+c);
 a.ok(cl.length>=3,b+' '+c+' dynamic commentary');
 for(const [title,url] of cl){a.match(title,/[가-힣]/u);a.equal(new URL(url).protocol,'https:');}
 const sl=sermonLinks(b,+c,+c);
 a.ok(sl.length>=2,b+' '+c+' dynamic sermons');
 for(const [title,url] of sl){a.match(title,/[가-힣]/u);a.equal(new URL(url).protocol,'https:');}
 dynCommentary+=cl.length;dynSermons+=sl.length;
}
a.ok(commentaryLinks('PSA',23,23).some(([,u])=>u==='https://archive.spurgeon.org/treasury/ps023.php'));
a.ok(commentaryLinks('PSA',119,119).some(([,u])=>u==='https://www.treasuryofdavid.com/en/psalm119'));
a.ok(commentaryLinks('ROM',14,14).some(([,u])=>u.endsWith('/Rom.14.1-Rom.14.23')));
a.ok(commentaryLinks('ROM',16,16).some(([,u])=>u.endsWith('/Rom.16.1-Rom.16.27')));
a.ok(commentaryLinks('3JN',1,1).some(([,u])=>u.endsWith('/3John.1.1-3John.1.15')));
a.ok(commentaryLinks('JHN',14,15).length>=6);
a.ok(sermonLinks('JHN',14,15).some(([,u])=>u==='https://www.desiringgod.org/scripture/john/14/messages'));
a.ok(sermonLinks('PSA',23,23).some(([,u])=>u.startsWith('https://www.spurgeon.org/search?scripture_chapter=Psalms')));
a.ok(sermonLinks('PSA',23,23).some(([,u])=>u==='https://learn.ligonier.org/scripture/psalms-23'));
const keyChapters={GEN:[1,3,12,22],EXO:[3,20],JOS:[1],PSA:[1,8,19,27,46,51,90,91,103,121,139],PRO:[3],ECC:[3],ISA:[6,40,53,55],JER:[29],MIC:[6],MAT:[5,7,11,28],MRK:[10],LUK:[10],JHN:[1,10,14],ACT:[1,2],ROM:[1,5,12],'1CO':[15],GAL:[2,5],EPH:[2,6],PHP:[2,4],COL:[1,3],HEB:[11,12],JAS:[1,2],'1PE':[2],'1JN':[4],REV:[21]};
for(const [b,cs] of Object.entries(keyChapters)) for(const c of cs){
 a.ok(notes.some(x=>x[0]===b&&x[1]===c),'key note '+b+' '+c);
 a.ok(commentary.some(x=>x[0]===b&&x[1]===c),'key commentary '+b+' '+c);
 a.ok(sermons.some(x=>x[0]===b&&x[1]===c),'key sermon '+b+' '+c);
 a.ok(henryKo.some(x=>x[0]===b&&x[1]===c),'key henryKo '+b+' '+c);
}
console.log('PASS: dynamic commentary/sermon archive links cover all 1189 chapters and 56 key chapters have notes, commentary, sermons, henryKo', {commentaryLinks:dynCommentary,sermonLinks:dynSermons,keyChapters:Object.values(keyChapters).reduce((n,x)=>n+x.length,0)});
// ---- english-compare.js (BSB·KJV·FBV) 데이터 검증 ----
const ecw={};require('node:vm').runInNewContext(fs.readFileSync('./dist/english-compare.js','utf8'),{window:ecw});
const en=ecw.MALSSUM_EN_COMPARE;
a.ok(en&&en.bsb&&en.kjv&&en.fbv,'english-compare.js loads window.MALSSUM_EN_COMPARE.bsb/kjv/fbv');
for(const [ed,expectedVerses] of [['bsb',31086],['kjv',31102],['fbv',31087]]){
 const edData=en[ed];
 a.equal(Object.keys(edData).length,66,ed+' books');
 a.deepEqual(new Set(Object.keys(edData)),new Set(meta.map(m=>m[0])),ed+' book codes match bible-data');
 let chapters=0,verses=0;
 for(const [b,chs] of Object.entries(d)){
  a.deepEqual(new Set(Object.keys(edData[b])),new Set(Object.keys(chs)),ed+' chapters '+b);
  for(const [c,vs] of Object.entries(chs)){
   chapters++;
   for(const [v,text] of Object.entries(edData[b][c])){
    verses++;
    a.equal(typeof text,'string');
    a.ok(text.trim().length>0,ed+' '+b+' '+c+':'+v+' non-empty');
   }
  }
 }
 a.equal(chapters,1189); a.equal(verses,expectedVerses);
}
a.match(en.bsb.GEN[1][1],/In the beginning God created the heavens and the earth/);
a.match(en.kjv.GEN[1][1],/In the beginning God created the heaven and the earth/);
a.match(en.bsb.PSA[23][1],/shepherd/); a.match(en.kjv.PSA[23][1],/shepherd/);
a.match(en.bsb.PSA[23][4],/You are with me/); a.match(en.kjv.PSA[23][4],/thou \[art\] with me/);
a.match(en.bsb.JHN[3][16],/God so loved the world/); a.match(en.bsb.JHN[3][16],/eternal life/);
a.match(en.kjv.JHN[3][16],/everlasting life/);
a.equal(en.bsb.JHN[5][4],undefined); a.match(en.kjv.JHN[5][4],/angel/);
a.match(en.bsb.ROM[16][27],/Amen/); a.match(en.kjv.ROM[16][27],/Amen/);
a.match(en.fbv.GEN[1][1],/In the beginning God created the heavens and the earth/);
a.match(en.fbv.PSA[23][1],/shepherd/);
a.match(en.fbv.PSA[23][4],/you are right there with me/i);
a.match(en.fbv.JHN[3][16],/God loved the world/); a.match(en.fbv.JHN[3][16],/eternal life/);
a.equal(en.fbv.JHN[5][4],undefined); a.equal(en.fbv.ACT[8][37],undefined);
a.match(en.fbv.ROM[16][27],/Amen/);
a.match(en.fbv['3JN'][1][15],/peace be with you/i);
a.ok(!JSON.stringify(en.kjv).includes('¶'),'KJV VPL pilcrow marks removed');
console.log('PASS: english-compare.js has 66 books / 1189 chapters for BSB, KJV and FBV with key verses');
const {englishCompareRows}=require('./dist/app.js');
let enRows=englishCompareRows('PSA',23,4,23,4,d,en);
a.equal(enRows.length,1); a.equal(enRows[0].verse,4);
a.equal(enRows[0].web,d.PSA[23][4]); a.equal(enRows[0].bsb,en.bsb.PSA[23][4]); a.equal(enRows[0].kjv,en.kjv.PSA[23][4]); a.equal(enRows[0].fbv,en.fbv.PSA[23][4]);
enRows=englishCompareRows('JHN',14,31,15,2,d,en);
a.deepEqual(enRows.map(x=>[x.chapter,x.verse]),[[14,31],[15,1],[15,2]]);
a.ok(enRows.every(x=>x.web&&x.bsb&&x.kjv&&x.fbv));
enRows=englishCompareRows('JHN',5,4,5,4,d,en);
a.equal(enRows[0].bsb,''); a.equal(enRows[0].fbv,''); a.ok(enRows[0].web&&enRows[0].kjv);
console.log('PASS: englishCompareRows covers verse ranges, cross-chapter ranges, and BSB/FBV omissions');
// ---- 경량 DOM 하네스로 통합 화면 렌더링 검증 ----
class FakeClassList{
 constructor(el){this.el=el;}
 _set(){return new Set((this.el.className||'').split(/\s+/).filter(Boolean));}
 _save(s){this.el.className=[...s].join(' ');}
 add(...c){const s=this._set();c.forEach(x=>s.add(x));this._save(s);}
 remove(...c){const s=this._set();c.forEach(x=>s.delete(x));this._save(s);}
 toggle(c,force){const s=this._set();const on=force===undefined?!s.has(c):!!force;if(on)s.add(c);else s.delete(c);this._save(s);return on;}
 contains(c){return this._set().has(c);}
}
const fakeMatches=(el,sel)=>{
 sel=sel.trim();
 if(sel.startsWith('.'))return el.classList.contains(sel.slice(1));
 const m=sel.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/);
 if(m){const k=m[1];const dk=k.startsWith('data-')?k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase()):null;const v=dk?(el.dataset[dk]??el.attrs[k]):el.attrs[k];return m[2]===undefined?v!==undefined:v===m[2];}
 return el.tagName===sel.toUpperCase();
};
class FakeEl{
 constructor(tag,doc){this.tagName=String(tag).toUpperCase();this.doc=doc;this.children=[];this.parentNode=null;this.attrs={};this.dataset={};this.className='';this._text='';this.value='';this.hidden=false;this.disabled=false;this.checked=false;this.ev={};this.classList=new FakeClassList(this);}
 get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 set textContent(v){this._text=v==null?'':String(v);this.children=[];}
 append(...items){for(const it of items){if(it==null||it===false)continue;const n=typeof it==='string'?{textContent:it,children:[]}:it;n.parentNode=this;this.children.push(n);}}
 prepend(...items){const nodes=items.filter(x=>x!=null&&x!==false).map(it=>typeof it==='string'?{textContent:it,children:[]}:it);nodes.forEach(n=>n.parentNode=this);this.children.unshift(...nodes);}
 replaceChildren(...items){for(const c of this.children)c.parentNode=null;this.children=[];this._text='';this.append(...items);}
 remove(){const p=this.parentNode;if(!p)return;p.children=p.children.filter(c=>c!==this);this.parentNode=null;}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=String(v);if(k==='class')this.className=String(v);if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=String(v);}
 getAttribute(k){return this.attrs[k]??null;}
 addEventListener(t,fn){(this.ev[t]??=[]).push(fn);}
 dispatch(t,e={}){const ev={preventDefault(){},...e};if(typeof this['on'+t]==='function')this['on'+t](ev);for(const fn of this.ev[t]??[])fn(ev);}
 click(){this.dispatch('click');}
 focus(){} scrollIntoView(){}
 add(...items){this.append(...items);}
 querySelectorAll(sel){const out=[];const walk=n=>{for(const c of n.children){if(c.tagName){if(fakeMatches(c,sel))out.push(c);walk(c);}}};walk(this);return out;}
 querySelector(sel){return this.querySelectorAll(sel)[0]??null;}
}
const html=fs.readFileSync('./dist/index.html','utf8');const blob=html.split('id="bible-data">')[1].split('</script>')[0];
a.match(html,/<input type="checkbox" id="enPickWeb" data-edition="web" checked>/);
a.match(html,/<input type="checkbox" id="enPickBsb" data-edition="bsb">/);
a.match(html,/<input type="checkbox" id="enPickKjv" data-edition="kjv">/);
a.match(html,/<input type="checkbox" id="enPickFbv" data-edition="fbv">/);
a.match(html,/<script src="korean-krv\.js\?v=01"><\/script>/);
a.match(html,/<script src="english-compare\.js\?v=02"><\/script>/);
a.match(html,/<script src="app\.js\?v=14"><\/script>/);
const fakeDoc={_ids:{}};
fakeDoc.createElement=tag=>new FakeEl(tag,fakeDoc);
fakeDoc.getElementById=id=>fakeDoc._ids[id]??null;
fakeDoc.querySelectorAll=()=>[];
for(const id of ['bible-data','book','chapter','edition','enPickWeb','enPickBsb','enPickKjv','enPickFbv','footTab','next','noteTab','panel','prev','query','rangeButton','rangeHelp','rangeView','ref','results','search','sermonTab','study','studyLayout','title','verses'])fakeDoc._ids[id]=new FakeEl('input',fakeDoc);
fakeDoc._ids['bible-data'].textContent=blob;
fakeDoc._ids.results.hidden=true;
const fctx={console,URL,URLSearchParams,matchMedia:()=>({matches:false}),document:fakeDoc};fctx.window=fctx;
require('node:vm').createContext(fctx);
for(const f of ['./dist/study-data.js','./dist/footnotes-ko.js','./dist/korean-krv.js','./dist/english-compare.js','./dist/app.js'])require('node:vm').runInContext(fs.readFileSync(f,'utf8'),fctx,{filename:f});
const ids=fakeDoc._ids;
const pressed=()=>ids.verses.children.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>+x.dataset.verse);
const toggle=(id,on)=>{ids[id].checked=on;ids[id].dispatch('change');};
const editionsOf=verse=>verse.querySelectorAll('.en-version').map(x=>x.dataset.edition);
const tagsOf=verse=>verse.querySelectorAll('.en-version-tag').map(x=>x.textContent);
const versionText=(verse,key)=>{const v=verse.querySelectorAll('.en-version').find(x=>x.dataset.edition===key);return v&&v.querySelectorAll('.en-version-text')[0].textContent;};
// 초기: 개역한글판 + WEB(기본 체크)만 표시, 나머지 영어 역본 체크박스는 해제 상태
a.equal(ids.title.textContent,'시편 23장');
a.equal(ids.edition.textContent,'개역한글판 · WEB');
a.equal(ids.ref.textContent,'시편 23:4');
a.equal(ids.verses.children.length,6);
a.deepEqual(pressed(),[4]);
a.equal(ids.enPickWeb.checked,true); a.equal(ids.enPickBsb.checked,false); a.equal(ids.enPickKjv.checked,false); a.equal(ids.enPickFbv.checked,false);
let v4=ids.verses.querySelector('[data-verse="4"]');
a.equal(v4.querySelectorAll('.parallel-ko').length,1);
a.ok(v4.querySelectorAll('.parallel-ko')[0].classList.contains('parallel-ko'));
a.match(v4.querySelectorAll('.parallel-ko')[0].textContent,/내가 사망의 음침한 골짜기로 다닐지라도/);
a.match(v4.querySelectorAll('.parallel-ko')[0].textContent,/주께서 나와 함께 하심이라/);
a.deepEqual(editionsOf(v4),['web']); a.deepEqual(tagsOf(v4),['WEB']);
a.equal(versionText(v4,'web'),d.PSA[23][4]);
a.match(versionText(v4,'web'),/you are with me/);
// BSB 체크 → 개역한글판 + WEB + BSB, 선택 구간 유지
toggle('enPickBsb',true);
a.equal(ids.edition.textContent,'개역한글판 · WEB · BSB');
v4=ids.verses.querySelector('[data-verse="4"]');
a.deepEqual(editionsOf(v4),['web','bsb']); a.deepEqual(tagsOf(v4),['WEB','BSB']);
a.match(versionText(v4,'bsb'),/You are with me/);
a.deepEqual(pressed(),[4]);
// KJV 체크 → 3개 역본 표시
toggle('enPickKjv',true);
a.equal(ids.edition.textContent,'개역한글판 · WEB · BSB · KJV');
v4=ids.verses.querySelector('[data-verse="4"]');
a.deepEqual(editionsOf(v4),['web','bsb','kjv']); a.deepEqual(tagsOf(v4),['WEB','BSB','KJV']);
a.match(versionText(v4,'kjv'),/thou \[art\] with me/);
a.equal(v4.querySelectorAll('.parallel-ko').length,1);
// FBV 체크 → 4개 역본 표시
toggle('enPickFbv',true);
a.equal(ids.edition.textContent,'개역한글판 · WEB · BSB · KJV · FBV');
v4=ids.verses.querySelector('[data-verse="4"]');
a.deepEqual(editionsOf(v4),['web','bsb','kjv','fbv']); a.deepEqual(tagsOf(v4),['WEB','BSB','KJV','FBV']);
a.match(versionText(v4,'fbv'),/you are right there with me/i);
a.equal(v4.querySelectorAll('.parallel-ko').length,1);
// 모두 해제 → 개역한글판만 표시
toggle('enPickWeb',false); toggle('enPickBsb',false); toggle('enPickKjv',false); toggle('enPickFbv',false);
a.equal(ids.edition.textContent,'개역한글판');
v4=ids.verses.querySelector('[data-verse="4"]');
a.equal(v4.querySelectorAll('.en-versions').length,0);
a.deepEqual(editionsOf(v4),[]); a.equal(tagsOf(v4).length,0);
a.ok(v4.querySelectorAll('.verse-pair')[0].classList.contains('ko-only'));
a.match(v4.textContent,/주께서 나와 함께 하심이라/); a.ok(!/you are with me/i.test(v4.textContent));
// WEB 없이 BSB·KJV만 체크
toggle('enPickBsb',true); toggle('enPickKjv',true);
a.equal(ids.edition.textContent,'개역한글판 · BSB · KJV');
v4=ids.verses.querySelector('[data-verse="4"]');
a.deepEqual(editionsOf(v4),['bsb','kjv']); a.deepEqual(tagsOf(v4),['BSB','KJV']);
// 기본 상태(WEB만)로 복귀
toggle('enPickBsb',false); toggle('enPickKjv',false); toggle('enPickWeb',true);
a.equal(ids.edition.textContent,'개역한글판 · WEB');
// 절 클릭 → 선택 구간 갱신
ids.verses.querySelector('[data-verse="1"]').click();
a.equal(ids.ref.textContent,'시편 23:1'); a.deepEqual(pressed(),[1]);
v4=ids.verses.querySelector('[data-verse="1"]');
a.match(v4.querySelectorAll('.parallel-ko')[0].textContent,/여호와는 나의 목자시니/);
a.match(versionText(v4,'web'),/shepherd/);
// 구간 선택(시작 절 클릭 → 끝 절 클릭)
ids.rangeButton.onclick();
ids.verses.querySelector('[data-verse="2"]').click();
ids.verses.querySelector('[data-verse="5"]').click();
a.equal(ids.ref.textContent,'시편 23:2–5'); a.deepEqual(pressed(),[2,3,4,5]);
a.equal(ids.rangeButton.getAttribute('aria-pressed'),'false');
// 절이 없는 역본은 자리 표시 + 개역한글판 미수록 절 안내
toggle('enPickBsb',true); toggle('enPickKjv',true); toggle('enPickFbv',true);
ids.query.value='요한복음 5:4'; ids.search.onsubmit({preventDefault(){}});
a.match(ids.title.textContent,/요한복음 5장/); a.equal(ids.ref.textContent,'요한복음 5:4');
let c5=ids.verses.querySelector('[data-verse="4"]'); a.ok(c5);
a.deepEqual(editionsOf(c5),['web','bsb','kjv','fbv']);
a.ok(c5.querySelectorAll('.en-version').find(x=>x.dataset.edition==='bsb').querySelectorAll('.en-version-text')[0].classList.contains('missing-verse'));
a.match(versionText(c5,'bsb'),/이 역본에는 이 절의 본문이 없습니다/);
a.ok(c5.querySelectorAll('.en-version').find(x=>x.dataset.edition==='fbv').querySelectorAll('.en-version-text')[0].classList.contains('missing-verse'));
a.match(versionText(c5,'fbv'),/이 역본에는 이 절의 본문이 없습니다/);
a.match(versionText(c5,'web'),/angel/); a.match(versionText(c5,'kjv'),/angel/);
a.match(c5.querySelectorAll('.parallel-ko')[0].textContent,/천사가 가끔 못에 내려와/);
ids.query.value='사도행전 8:37'; ids.search.onsubmit({preventDefault(){}});
let c37=ids.verses.querySelector('[data-verse="37"]'); a.ok(c37);
a.ok(c37.querySelectorAll('.parallel-ko')[0].classList.contains('missing-verse'));
a.match(c37.querySelectorAll('.parallel-ko')[0].textContent,/개역한글판에는 이 절이 없습니다/);
a.ok(c37.querySelectorAll('.en-version').find(x=>x.dataset.edition==='fbv').querySelectorAll('.en-version-text')[0].classList.contains('missing-verse'));
a.match(versionText(c37,'fbv'),/이 역본에는 이 절의 본문이 없습니다/);
ids.query.value='로마서 14:24'; ids.search.onsubmit({preventDefault(){}});
let c1424=ids.verses.querySelector('[data-verse="24"]'); a.ok(c1424);
a.match(c1424.querySelectorAll('.parallel-ko')[0].textContent,/영세 전부터 감취었다가/);
a.match(c1424.querySelectorAll('.parallel-ko')[0].textContent,/한글 개역한글판 로마서 16:25/);
console.log('PASS: first screen shows 개역한글판 + checked English editions (WEB default; BSB/KJV/FBV toggle), keeps selection, range pick, and missing-verse notes');
// ---- 숫자·절·구간 검색(현재 책·장 기준) DOM 검증 ----
const submit=q=>{ids.query.value=q;ids.search.onsubmit({preventDefault(){}});};
// 사용자 신고 재현: 창세기 5:3에서 "1"을 입력하면 130세 같은 본문이 아니라 1절이 선택된다
submit('창세기 5:3');
a.match(ids.title.textContent,/창세기 5장/); a.equal(ids.ref.textContent,'창세기 5:3');
submit('1');
a.equal(ids.ref.textContent,'창세기 5:1'); a.deepEqual(pressed(),[1]);
a.equal(ids.results.hidden,true); a.ok(!ids.results.textContent.includes('130세'));
let g1=ids.verses.querySelector('[data-verse="1"]');
a.match(g1.querySelectorAll('.parallel-ko')[0].textContent,/아담 자손의 계보가 이러하니라/);
a.match(versionText(g1,'web'),/Adam/);
submit('3');
a.equal(ids.ref.textContent,'창세기 5:3'); a.deepEqual(pressed(),[3]);
a.equal(ids.results.hidden,true);
// 책 이름 없이 장·절 형태(현재 책 기준)
submit('시편 23:4');
a.match(ids.title.textContent,/시편 23장/);
submit('1');
a.equal(ids.ref.textContent,'시편 23:1'); a.deepEqual(pressed(),[1]);
a.equal(ids.results.hidden,true); a.ok(!ids.results.textContent.includes('130세'));
submit('119장');
a.match(ids.title.textContent,/시편 119장/); a.equal(ids.ref.textContent,'시편 119:1'); a.deepEqual(pressed(),[1]);
submit('3-10');
a.equal(ids.ref.textContent,'시편 119:3–10');
a.deepEqual(pressed(),[3,4,5,6,7,8,9,10]);
a.equal(ids.results.hidden,true);
submit('3절-10절');
a.equal(ids.ref.textContent,'시편 119:3–10'); a.deepEqual(pressed(),[3,4,5,6,7,8,9,10]);
submit('3~10');
a.equal(ids.ref.textContent,'시편 119:3–10'); a.deepEqual(pressed(),[3,4,5,6,7,8,9,10]);
submit('23:4'); // 시편 119장에 있는 현재 책 기준 장:절 → 23장 4절
a.equal(ids.title.textContent,'시편 23장'); a.equal(ids.ref.textContent,'시편 23:4'); a.deepEqual(pressed(),[4]);
submit('23장 1-6절');
a.equal(ids.ref.textContent,'시편 23:1–6'); a.deepEqual(pressed(),[1,2,3,4,5,6]);
// 없는 절·구간·장은 본문 검색으로 빠지지 않고 안내
submit('999');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/해당 구간을 찾지 못했습니다\. 장·절 번호를 확인해 주세요\./);
a.ok(!ids.results.textContent.includes('검색 결과'));
submit('3-10'); // 시편 23장은 6절까지만 존재
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/해당 구간을 찾지 못했습니다/);
a.ok(!ids.results.textContent.includes('검색 결과'));
submit('999장');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/해당 구간을 찾지 못했습니다/);
submit('23:999');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/해당 구간을 찾지 못했습니다/);
a.equal(ids.ref.textContent,'시편 23:1–6');
// 개역한글판 본문 단어 검색
submit('목자');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/검색 결과/);
a.ok(ids.results.children.some(x=>x.tagName==='BUTTON'&&/시편 23:1/.test(x.textContent)));
submit('가라사대');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/검색 결과/);
a.ok(ids.results.children.some(x=>x.tagName==='BUTTON'&&/창세기 1:3/.test(x.textContent)&&/가라사대/.test(x.textContent)));
submit('shepherd');
a.equal(ids.results.hidden,false); a.match(ids.results.textContent,/검색 결과/);
a.ok(ids.results.children.some(x=>x.tagName==='BUTTON'&&/shepherd/i.test(x.textContent)));
submit('창세기 1:1');
a.equal(ids.title.textContent,'창세기 1장'); a.equal(ids.ref.textContent,'창세기 1:1'); a.equal(ids.results.hidden,true);
a.equal(ids.verses.querySelector('[data-verse="1"]').querySelectorAll('.parallel-ko')[0].textContent,'태초에 하나님이 천지를 창조하시니라');
submit('시편 23:1-6');
a.equal(ids.title.textContent,'시편 23장'); a.equal(ids.ref.textContent,'시편 23:1–6'); a.deepEqual(pressed(),[1,2,3,4,5,6]); a.equal(ids.results.hidden,true);
// 검색 후에도 체크박스로 고른 영어 역본 상태 유지
a.equal(ids.edition.textContent,'개역한글판 · WEB · BSB · KJV · FBV');
a.deepEqual(editionsOf(ids.verses.querySelector('[data-verse="1"]')),['web','bsb','kjv','fbv']);
console.log('PASS: numeric verse/range search resolves within current chapter, rejects out-of-range, keeps word and book+ref searches on 개역한글판');
