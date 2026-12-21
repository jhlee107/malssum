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
require('node:vm').runInNewContext(fs.readFileSync('./dist/korean-otb.js','utf8'),{window:w});
const otb=w.MALSSUM_OTB_KO, otbBooks=otb.verses;
a.equal(Object.keys(otbBooks).length,66);
a.equal(Object.values(otbBooks).reduce((s,b)=>s+Object.keys(b).length,0),1189);
a.equal(Object.values(otbBooks).flatMap(b=>Object.values(b)).reduce((s,ch)=>s+Object.keys(ch).length,0),31103);
for(const [b,chs] of Object.entries(d)){
 for(const [c,vs] of Object.entries(chs)){
  a.ok(otbBooks[b][c],b+' '+c);
  for(const v of Object.keys(vs)){
   if(b==='ROM'&&c==='16'&&v==='25')continue;
   a.ok(getKoreanVerse(otb,b,c,v).text, b+' '+c+':'+v);
  }
 }
}
a.match(getKoreanVerse(otb,'JHN',3,16).text,/하나님.*사랑/u);
a.match(getKoreanVerse(otb,'HAG',2,1).text,/학개/u);
a.match(otb.headings.PSA[23][1],/다윗/u);
a.equal(getKoreanVerse(otb,'ROM',14,24).text,otbBooks.ROM[16][25]);
a.equal(getKoreanVerse(otb,'ROM',14,26).reference,'한글 로마서 16:27');
a.match(getKoreanVerse(otb,'ROM',16,25).reference,/14:24–26/);
a.equal(getKoreanVerse(otb,'3JN',1,14).text,otbBooks['3JN'][1][14]+'\n'+otbBooks['3JN'][1][15]);
console.log('PASS: bilingual texts across 66 books, mapped Romans and 3 John verse numbering');
const {officialLinks}=require('./dist/app.js');
let compare=new URL(officialLinks('JHN',3,16,3,18,'compare').english);
a.equal(compare.hostname,'www.biblegateway.com');
a.equal(compare.searchParams.get('search'),'John 3:16-18');
a.equal(compare.searchParams.get('version'),'NIV;NASB;MSG');
let reading=officialLinks('JHN',3,16,3,18,'bilingual');
a.equal(reading.korean[0].url,'https://bible.bskorea.or.kr/bible/NKRV/JHN.3.16');
a.equal(new URL(reading.english).searchParams.get('version'),'NIV');
a.equal(officialLinks('JHN',14,31,15,9,'compare').ref,'John 14:31-15:9');
a.equal(officialLinks('ROM',14,24,14,26,'bilingual').ref,'Romans 16:25-27');
a.equal(officialLinks('GEN',1,1,1,1,'other'),null);
console.log('PASS: Korean publisher link and three-version Bible Gateway links');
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
