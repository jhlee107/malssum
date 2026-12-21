"use strict";
const $=id=>document.getElementById(id);
const meta=[
["GEN","창세기","창","Genesis"],["EXO","출애굽기","출","Exodus"],["LEV","레위기","레","Leviticus"],["NUM","민수기","민","Numbers"],["DEU","신명기","신","Deuteronomy"],["JOS","여호수아","수","Joshua"],["JDG","사사기","삿","Judges"],["RUT","룻기","룻","Ruth"],["1SA","사무엘상","삼상","1 Samuel"],["2SA","사무엘하","삼하","2 Samuel"],["1KI","열왕기상","왕상","1 Kings"],["2KI","열왕기하","왕하","2 Kings"],["1CH","역대상","대상","1 Chronicles"],["2CH","역대하","대하","2 Chronicles"],["EZR","에스라","스","Ezra"],["NEH","느헤미야","느","Nehemiah"],["EST","에스더","에","Esther"],["JOB","욥기","욥","Job"],["PSA","시편","시","Psalms","Psalm"],["PRO","잠언","잠","Proverbs"],["ECC","전도서","전","Ecclesiastes"],["SNG","아가","아","Song of Solomon"],["ISA","이사야","사","Isaiah"],["JER","예레미야","렘","Jeremiah"],["LAM","예레미야애가","애","Lamentations"],["EZK","에스겔","겔","Ezekiel"],["DAN","다니엘","단","Daniel"],["HOS","호세아","호","Hosea"],["JOL","요엘","욜","Joel"],["AMO","아모스","암","Amos"],["OBA","오바댜","옵","Obadiah"],["JON","요나","욘","Jonah"],["MIC","미가","미","Micah"],["NAM","나훔","나","Nahum"],["HAB","하박국","합","Habakkuk"],["ZEP","스바냐","습","Zephaniah"],["HAG","학개","학","Haggai"],["ZEC","스가랴","슥","Zechariah"],["MAL","말라기","말","Malachi"],["MAT","마태복음","마","Matthew"],["MRK","마가복음","막","Mark"],["LUK","누가복음","눅","Luke"],["JHN","요한복음","요","John"],["ACT","사도행전","행","Acts"],["ROM","로마서","롬","Romans"],["1CO","고린도전서","고전","1 Corinthians"],["2CO","고린도후서","고후","2 Corinthians"],["GAL","갈라디아서","갈","Galatians"],["EPH","에베소서","엡","Ephesians"],["PHP","빌립보서","빌","Philippians"],["COL","골로새서","골","Colossians"],["1TH","데살로니가전서","살전","1 Thessalonians"],["2TH","데살로니가후서","살후","2 Thessalonians"],["1TI","디모데전서","딤전","1 Timothy"],["2TI","디모데후서","딤후","2 Timothy"],["TIT","디도서","딛","Titus"],["PHM","빌레몬서","몬","Philemon"],["HEB","히브리서","히","Hebrews"],["JAS","야고보서","약","James"],["1PE","베드로전서","벧전","1 Peter"],["2PE","베드로후서","벧후","2 Peter"],["1JN","요한일서","요일","1 John"],["2JN","요한이서","요이","2 John"],["3JN","요한삼서","요삼","3 John"],["JUD","유다서","유","Jude"],["REV","요한계시록","계","Revelation"]];
const notes=[
["PSA",23,1,6,"목자와 손님","1–4절에는 양을 인도하고 지키는 목자, 5–6절에는 손님을 맞아 대접하는 주인이 나옵니다. 두 장면은 위협이 없다는 말보다 위협 속에서도 시인을 돌보는 분이 있다는 데 초점이 있습니다.","https://ebible.org/engwebp/PSA023.htm"],
["PSA",23,4,4,"‘그분’에서 ‘당신’으로","앞 절들에서 하나님을 가리켜 말하던 시인은 4절에서 하나님께 직접 말을 건넵니다. 골짜기를 피하게 된 것이 아니라, 그곳을 지날 때도 하나님이 함께하신다는 것이 두려움을 이기는 이유입니다.","https://ebible.org/engwebp/PSA023.htm"],
["JHN",15,1,8,"포도나무와 가지","예수는 자신을 포도나무로, 제자들을 가지로 비유합니다. 열매를 맺으라는 권면은 혼자 결실을 만들어내라는 요구가 아니라, 먼저 예수 안에 머무르라는 말씀과 연결됩니다. 9–12절의 사랑과 계명도 함께 읽으면 ‘머무름’의 의미가 구체적입니다.","https://ebible.org/engwebp/JHN15.htm"],
["JHN",15,5,5,"가지가 열매 맺는 조건","5절은 포도나무와 가지의 관계를 다시 말하면서 열매의 근원을 분명히 합니다. 이 구절의 ‘아무것도’는 제자들이 예수에게서 떨어져서는 이 비유가 말하는 열매를 맺을 수 없다는 문맥에서 읽을 수 있습니다.","https://ebible.org/engwebp/JHN15.htm"]
];
const sermons=[
["PSA",23,1,6,true,"The Shepherd, the Host, and the Highway Patrol","존 파이퍼 · Desiring God · 1980.09.08","시편 23편의 목자와 주인 이미지를 따라, 위험과 결핍 앞에서 하나님의 돌보심을 어떻게 신뢰할 수 있을지 풀어냅니다.","https://www.desiringgod.org/messages/the-shepherd-the-host-and-the-highway-patrol"],
["JHN",15,1,7,true,"If My Words Abide in You","존 파이퍼 · Desiring God · 2009.01.04","예수의 말씀이 제자 안에 머무는 것과 기도, 열매 맺기의 관계를 살핍니다.","https://www.desiringgod.org/messages/if-my-words-abide-in-you"],
["JHN",15,1,11,true,"Glorifying God by Bearing Fruit in Union with Christ","존 파이퍼 · Desiring God · 2014.02.03","가지가 포도나무에 붙어 열매 맺는 비유를 그리스도와의 연합, 하나님의 영광과 연결합니다.","https://www.desiringgod.org/messages/glorifying-god-by-bearing-fruit-in-union-with-christ"]];
notes.push(...[["JHN", 3, 14, 21, "들어 올린 표징과 믿음", "광야에서 들어 올린 뱀이 먼저 등장하고, 이어서 하나님이 아들을 보내신 목적을 설명합니다. 16절만 떼기보다 바로 앞의 표징과 뒤의 빛과 어둠의 대비를 같이 읽어보세요.", "https://ebible.org/engwebp/JHN03.htm"], ["ROM", 8, 18, 25, "고난을 부정하지 않는 소망", "바울은 피조물과 신자가 함께 탄식한다고 말합니다. 바로 그 탄식 속에서 눈에 보이지 않는 것을 기다린다는 점이 이 구간의 소망을 이해하는 열쇠입니다.", "https://ebible.org/engwebp/ROM08.htm"], ["LUK", 15, 11, 32, "두 아들과 문밖의 아버지", "아버지는 돌아오는 작은아들에게 달려가고, 잔치에 들어오지 않는 큰아들에게도 나갑니다. 이야기의 끝은 큰아들의 대답을 보여주지 않아, 처음 이 비유를 들은 사람들에게 질문을 남깁니다.", "https://ebible.org/engwebp/LUK15.htm"], ["MAT", 6, 9, 13, "기도의 순서", "주기도문은 하나님을 아버지로 부르고 그 이름과 나라, 뜻을 먼저 구합니다. 뒤이어 양식과 용서, 시험에서의 보호를 구하는 청원이 나옵니다.", "https://ebible.org/engwebp/MAT06.htm"]]);
const commentary=[["PSA", 23, 1, 6, "매튜 헨리 주석", "매튜 헨리 · Bible Gateway", "목자와 손님을 맞이하는 주인의 두 이미지를 따라, 시편 전체에서 드러나는 돌봄을 해설합니다.", "https://www.biblegateway.com/resources/matthew-henry/Ps.23.1-Ps.23.6-2093"], ["PSA", 23, 1, 6, "시편의 보고 · 시편 23편", "찰스 스펄전 · Spurgeon Archive", "절별 해설, 여러 저자의 인용과 설교 준비를 위한 참고를 함께 제공합니다.", "https://archive.spurgeon.org/treasury/ps023.php"], ["JHN", 15, 1, 8, "포도나무와 가지", "매튜 헨리 · Bible Gateway", "참포도나무 비유를 통해 그리스도와의 연합, 가지를 돌보는 일, 열매의 관계를 설명합니다.", "https://www.biblegateway.com/resources/matthew-henry/John.15.1-John.15.8"], ["JHN", 15, 9, 17, "사랑 안에 머무르기", "매튜 헨리 · Bible Gateway", "사랑 안에 거하라는 말씀을 계명을 지키는 일과 서로를 사랑하는 일에 연결합니다.", "https://www.biblegateway.com/resources/matthew-henry/John.15.9-John.15.17"], ["JHN", 3, 1, 36, "니고데모와의 대화", "매튜 헨리 · Bible Gateway", "거듭남과 믿음에 관한 니고데모와의 대화, 이어지는 세례 요한의 증언을 다룹니다.", "https://www.biblegateway.com/resources/matthew-henry/John.3.1-John.3.36"], ["ROM", 8, 1, 9, "정죄 없음과 성령", "매튜 헨리 · Bible Gateway", "정죄 없음이 성령의 새 삶과 어떻게 이어지는지 설명합니다.", "https://www.biblegateway.com/resources/matthew-henry/Rom.8.1-Rom.8.9"], ["ROM", 8, 1, 39, "로마서 8장 전체 주석", "매튜 헨리 · Bible Gateway", "성령 안에서의 삶, 고난 속 소망, 하나님의 사랑을 다루는 구간별 주석으로 연결합니다.", "https://www.biblegateway.com/resources/matthew-henry/Rom.8.1-Rom.8.39"], ["LUK", 15, 1, 10, "잃은 양과 잃은 동전", "매튜 헨리 · Bible Gateway", "예수가 죄인들과 함께한다는 비판에 답하는 두 비유를 나란히 읽습니다.", "https://www.biblegateway.com/resources/matthew-henry/Luke.15.1-Luke.15.10"], ["LUK", 15, 11, 32, "돌아온 아들과 큰아들", "매튜 헨리 · Bible Gateway", "작은아들의 귀향, 아버지의 환대, 큰아들의 반응을 따라가는 주석입니다.", "https://www.biblegateway.com/resources/matthew-henry/Luke.15.11-Luke.15.32"], ["MAT", 6, 9, 15, "주기도문 해설", "매튜 헨리 · Bible Gateway", "하나님의 이름과 나라를 구하는 청원에서 일용할 양식과 용서를 구하는 청원으로 이어집니다.", "https://www.biblegateway.com/resources/matthew-henry/Matt.6.9-Matt.6.15"], ["1CO", 13, 1, 13, "고린도전서 13장 전체 주석", "매튜 헨리 · Bible Gateway", "사랑이 없을 때의 은사, 사랑의 성품, 사랑이 지속된다는 결론을 다룹니다.", "https://www.biblegateway.com/resources/matthew-henry/1Cor.13.1-1Cor.13.13"]];
sermons.push(...[["PSA", 23, 4, 4, true, "The Valley of the Shadow of Death", "찰스 스펄전 · Spurgeon Library", "위험한 골짜기에서 두려움을 이기는 근거를 목자의 임재에서 찾습니다.", "https://www.spurgeon.org/sermons/the-valley-of-the-shadow-of-death"], ["PSA", 23, 1, 1, true, "The Lord is My Shepherd", "찰스 스펄전 · Spurgeon Library", "‘나의 목자’라는 개인적인 고백과 그리스도를 신뢰하는 삶에 초점을 둡니다.", "https://www.spurgeon.org/sermons/the-lord-is-my-shepherd"], ["PSA", 23, 5, 5, true, "The Overflowing Cup", "찰스 스펄전 · Spurgeon Library", "넘치는 잔의 이미지에서 단순한 결핍 해소를 넘어서는 은혜를 읽습니다.", "https://www.spurgeon.org/sermons/the-overflowing-cup"], ["PSA", 23, 1, 6, true, "시편 23편", "김지철 · 소망교회 · 한국어", "목자와 함께하는 삶을 다루는 한국어 설교입니다.", "https://somang.net/worships/%EC%8B%9C%ED%8E%B8-23%ED%8E%B8/"], ["PSA", 23, 1, 6, true, "좋으신 나의 하나님", "최종혁 · 유평교회 · 한국어", "시편 전체를 따라 하나님이 인도하고 돌보시는 분이라는 고백을 풀어냅니다.", "https://achurch.or.kr/sermons/8190"], ["JHN", 15, 7, 7, true, "The Secret of Power in Prayer", "찰스 스펄전 · Spurgeon Library", "그리스도 안에 거하고 그 말씀이 안에 거한다는 조건과 기도의 관계를 다룹니다.", "https://www.spurgeon.org/sermons/the-secret-of-power-in-prayer"], ["JHN", 15, 9, 9, true, "Love at Its Utmost", "찰스 스펄전 · Spurgeon Library", "예수가 제자에게 베푸신 사랑의 근원을 아버지와 아들의 관계에서 설명합니다.", "https://www.spurgeon.org/sermons/love-at-its-utmost"], ["JHN", 3, 9, 18, true, "God So Loved the World, Part 1", "존 파이퍼 · Desiring God", "니고데모와의 대화에서 아들을 내어주신 사랑과 믿음의 의미를 살핍니다.", "https://www.desiringgod.org/messages/god-so-loved-the-world-part-1"], ["ROM", 8, 18, 25, true, "The Pain of the World and the Purposes of God", "존 파이퍼 · Desiring God", "피조물의 탄식과 고난 속에서도 기다리는 소망을 다룹니다.", "https://www.desiringgod.org/messages/the-pain-of-the-world-and-the-purposes-of-god"], ["LUK", 15, 4, 7, true, "The Parable of the Lost Sheep", "찰스 스펄전 · Spurgeon Library", "잃은 양을 찾아 나서는 목자와 되찾았을 때의 기쁨에 초점을 둡니다.", "https://www.spurgeon.org/sermons/the-parable-of-the-lost-sheep"], ["LUK", 15, 11, 32, true, "The Prodigal Sons", "팀 켈러 · Gospel in Life", "작은아들과 큰아들을 함께 보며 아버지, 죄, 구원을 바라보는 관점을 설명합니다.", "https://gospelinlife.com/sermon/the-prodigal-sons/"], ["MAT", 6, 5, 15, true, "Our Deepest Prayer: Hallowed Be Your Name", "존 파이퍼 · Desiring God", "주기도문의 첫 청원인 하나님의 이름이 거룩히 여김을 받는다는 말에 초점을 둡니다.", "https://www.desiringgod.org/messages/our-deepest-prayer-hallowed-be-your-name"], ["JHN", 15, 1, 8, true, "Praying from the Fullness of the Word", "존 파이퍼 · Desiring God", "포도나무 비유에 나타난 말씀과 기도, 열매의 관계를 살핍니다.", "https://www.desiringgod.org/messages/praying-from-the-fullness-of-the-word"]]);
commentary.push(["LEV",19,1,37,"레위기 19장 주석","매튜 헨리 · Bible Gateway","거룩함에 관한 명령과 이웃을 대하는 규정을 다루는 장 주석입니다.","https://www.biblegateway.com/resources/matthew-henry/Lev.19.1-Lev.19.37"],["PSA",108,1,13,"시편 108편 주석","찰스 스펄전 · Spurgeon Archive","찬양과 간구가 이어지는 시편 108편의 절별 주석입니다.","https://archive.spurgeon.org/treasury/ps108.php"]);
const normalize=s=>s.normalize("NFKC").toLowerCase().replace(/\s/g,"").replace(/[–—~〜～−]/g,"-");
const matchRef=(query,books)=>{
 const m=normalize(query).match(/^(.+?)(\d+)(?:(?:[:장])(\d+)절?(?:-(?:(\d+)[:장])?(\d+)절?)?)?장?$/);
 if(!m)return null;
 const b=books.find(x=>x.some(n=>normalize(n)===m[1]));
 if(!b)return null;
 const c=+m[2],v=m[3]?+m[3]:null;
 return m[5]?[b[0],c,v,m[4]?+m[4]:c,+m[5]]:[b[0],c,v];
};
const key=(c,v)=>c*1000+v;
const orderRange=(c,v,d,w)=>key(c,v)<=key(d,w)?[c,v,d,w]:[d,w,c,v];
const overlap=(x,b,c,v,d,w)=>x[0]===b&&key(x[1],x[2])<=key(d,w)&&key(x[1],x[3])>=key(c,v);
const rank=(x,c,v,d,w)=>{const a=key(x[1],x[2]),z=key(x[1],x[3]),s=key(c,v),e=key(d,w); return a===s&&z===e?0:a<=s&&z>=e?1:2;};
const localizeReference=(source,books=meta)=>{
 const names=books.flatMap(x=>x.slice(3).map(en=>[en,x[1]])).sort((a,b)=>b[0].length-a[0].length);
 let t=source;
 for(const [en,ko] of names)t=t.replaceAll(en+" ",ko+" ");
 return t.replace(/^See\s+/,"참조: ").replace(/(\d)-(\d)/g,"$1–$2");
};
const footTranslation=(kind,source,translations)=>{
 if(kind==="x")return localizeReference(source);
 return Object.hasOwn(translations,source)?translations[source]:null;
};
const getKoreanVerse=(edition,b,c,v)=>{
 const verses=edition?.verses??{};
 if(b==="ROM"&&+c===14&&+v>=24&&+v<=26){
  const original=+v+1;
  return {text:verses.ROM?.[16]?.[original]??"", reference:"한글 로마서 16:"+original};
 }
 if(b==="ROM"&&+c===16&&+v===25)return {text:"", reference:"이 대목은 WEB 14:24–26에서 한영으로 읽을 수 있습니다."};
 if(b==="3JN"&&+c===1&&+v===14){
  const ch=verses["3JN"]?.[1];
  return {text:[ch?.[14],ch?.[15]].filter(Boolean).join("\n"), reference:"한글 요한삼서 1:14–15"};
 }
 return {text:verses[b]?.[c]?.[v]??"",reference:""};
};
// Korean reading guides paraphrase the public-domain English concise commentary.
const henryKo=[
 ["PSA",23,0,0,"하나님의 보살핌을 신뢰함","헨리는 여호와를 ‘나의 목자’라 부르는 것이 하나님의 돌보심을 자기 몫으로 받아들이는 고백이라고 해설합니다. 푸른 풀밭과 잔잔한 물가는 생명을 먹이고 쉬게 하는 은혜를, 어두운 골짜기와 지팡이는 위험 속에서도 떠나지 않는 보호를 보여 줍니다. 원수 앞에서 차려진 상과 넘치는 잔은 형편이 평탄해서가 아니라 하나님이 함께 계시기에 누리는 은혜를 뜻합니다."],
 ["JHN",15,1,8,"가지가 사는 근원","헨리는 나무의 뿌리가 눈에 보이지 않지만 가지를 먹이고 지탱하듯, 신자의 생명과 힘도 그리스도에게서 온다고 풀이합니다. 가지는 여럿이어도 한 뿌리에서 삶을 얻습니다. 농부가 열매 맺는 가지를 손질하는 것은 벌하기 위해서가 아니라 더 열매 맺게 하려는 돌봄으로 읽습니다."],
 ["JHN",15,9,17,"사랑 안에 머문다는 것","헨리는 예수께서 제자에게 베푸신 사랑이 먼저이고 제자들의 순종은 그 사랑에 대한 응답이라고 읽습니다. 사랑은 마음에 품는 데 그치지 않고 예수의 계명을 지키는 데서 드러납니다. 그 사랑에 머무르는 기쁨은 잠시 누리는 바깥의 기쁨과 구별됩니다."],
 ["LUK",15,11,16,"멀리 떠난 아들","헨리는 이 비유가 회개를 가르칠 뿐 아니라 하나님께 돌아오는 사람을 맞으실 준비가 되어 있음을 보여 준다고 읽습니다. 작은아들은 아버지의 선물을 당연한 권리로 여기고, 그 선물을 아버지와 관계를 끊는 데 씁니다. 결국 풍요를 찾아 나선 길에서 가장 기본적인 필요도 충족하지 못합니다."],
 ["LUK",15,17,24,"돌아오는 길과 아버지의 환대","작은아들이 ‘제정신이 들어’ 아버지를 떠올리는 지점을 헨리는 회개의 전환점으로 봅니다. 자기 처지를 새롭게 보는 데서 끝나지 않고 잘못을 인정하며 실제로 돌아섭니다. 아버지는 그가 도착하기도 전에 달려 나가 맞고, 잃었던 아들을 다시 얻은 기쁨을 잔치로 드러냅니다."],
 ["LUK",15,25,32,"은혜를 못마땅해하는 큰아들","헨리는 큰아들의 분노에서 회개한 이가 환대받는 일을 못마땅해하는 태도를 봅니다. 아버지는 큰아들에게도 직접 나가 말을 건네며 잔치에 들어오라고 권합니다. 비유는 돌아온 사람을 맞는 기쁨에 우리가 동참할 수 있는지를 묻습니다."],
 ["ROM",8,18,25,"피조물의 탄식과 기다림","헨리는 현재의 고난을 지워버리지 않고, 하나님께서 준비하시는 영광과 나란히 놓고 읽습니다. 피조물의 탄식은 인간의 좌절만을 가리키지 않습니다. 아직 드러나지 않은 회복을 온 피조물이 함께 기다린다는 뜻입니다. 보이지 않는 것을 소망하기에 기다림에는 인내가 필요합니다."],
 ["MAT",6,9,15,"기도가 향하는 순서","헨리는 주기도문을 반드시 그대로만 되풀이해야 하는 정해진 문구라기보다, 무엇을 어떤 순서로 구할지 가르치는 기도의 본으로 봅니다. 하나님의 이름과 나라와 뜻을 먼저 구하고, 그다음에 일용할 양식과 용서, 시험에서의 보호를 구합니다. 자신이 용서를 구하는 것과 다른 이를 용서하는 태도도 함께 놓습니다."],
 ["1CO",13,1,3,"은사와 사랑의 차이","헨리는 여기서 사랑이 단순한 자선 행위보다 넓은 뜻이라고 설명합니다. 하나님과 이웃을 향한 참된 사랑이 없다면 뛰어난 말솜씨, 지식, 믿음, 심지어 큰 희생도 그 자체로 하나님 앞에서 가치를 보장하지 않습니다."],
 ["1CO",13,4,7,"사랑을 행동으로 알아보기","헨리는 오래 참고 친절하며 자기 유익이나 명예만 찾지 않는 행동에서 사랑을 알아볼 수 있다고 봅니다. 바울은 사랑이라는 말로 고린도 교회의 경쟁심을 비추어, 그들이 은사를 비교하기보다 서로를 대하는 방식을 돌아보게 합니다."],
 ["1CO",13,8,13,"부분적인 것은 지나가고 사랑은 남음","헨리는 지금의 지식과 은사가 어린아이의 이해처럼 부분적이라는 데 주목합니다. 더 온전한 앎이 올 때 그 역할은 달라지지만 사랑은 사라지지 않습니다. 그래서 사랑은 교회가 자랑하던 은사보다 오래가고 더 중요합니다."],
 ["GEN",1,1,2,"만물의 시작과 창조주","헨리는 창세기의 이름이 생겨남이나 기원을 뜻한다고 설명합니다. 첫 절은 세상이 스스로 존재한 것이 아니라 하나님에게서 시작되었다는 신앙의 선언이라고 읽습니다. 2절의 무질서한 상태는 창조 이야기가 질서 있는 세계의 형성을 어떻게 보여 주는지 이해하는 출발점입니다."],
 ["GEN",1,3,5,"빛을 있게 하시는 말씀","헨리는 하나님께서 빛을 원하시고 말씀하시자 곧 빛이 생겼다는 데 주목합니다. 그는 이 장면을 영적 삶에 비유해, 하나님의 은혜가 먼저 깨달음을 비춰 어둠에서 빛으로 이끈다고 읽습니다."]
];
function koreanCommentaryLinks(b,c,d,books=meta){
 const rec=books.find(x=>x[0]===b);
 if(!rec||!Number.isInteger(c)||!Number.isInteger(d)||c<1||d<c||d>150)return [];
 const links=[];
 for(let k=c;k<=d;k++){
  const url=new URL("https://scripture.how/ko/bible/commentaries");
  url.search=new URLSearchParams({book:b,chapter:String(k),source:"mhc",tl:"ko",view:"translation"}).toString();
  links.push([rec[1]+" "+k+"장 한국어 주석",url.href]);
 }
 return links;
}
const officialVersions={
 bilingual:["NIV"],compare:["NIV","NASB","MSG"]
};
function officialLinks(book,c,v,d,w,mode,books=meta){
 const row=books.find(x=>x[0]===book);
 if(!row||!officialVersions[mode])return null;
 [c,v,d,w]=orderRange(+c,+v,+d,+w);
 const refs=[];
 // WEB places the closing doxology in Romans 14; these editions put it in chapter 16.
 for(let a=c;a<=d;a++){
  const start=a===c?v:null,end=a===d?w:null;
  if(book==="ROM"&&a===14&&((end??26)>23)){
   if((start??1)<=23)refs.push([14,start,23]);
   refs.push([16,Math.max(start??24,24)+1,(end??26)+1]);
  }else if(book==="ROM"&&a===16&&start===25&&end===25){
   refs.push([16,25,27]);
  }else{
   refs.push([a,start,end]);
  }
 }
 const ref=refs.some(([ch])=>ch<c||ch>d)?refs.map(([ch,from,to])=>row[3]+" "+ch+(from?":"+from:to?":1":"")+(to&&to!==(from??1)?"-"+to:"")).join(";"):row[3]+" "+c+":"+v+(c!==d?"-"+d+":"+w:w!==v?"-"+w:"");
 const english=new URL("https://www.biblegateway.com/passage/");
 english.searchParams.set("search",ref);
 english.searchParams.set("version",officialVersions[mode].join(";"));
 const korean=refs.map(([ch,from,to])=>({
  label:row[1]+" "+ch+(from?":"+from:to?":1":"장"),
  url:"https://bible.bskorea.or.kr/bible/NKRV/"+book+"."+ch+(from?"."+from:to?".1":"")
 }));
 return {english:english.href,korean,ref};
}
if(typeof module!=="undefined")module.exports={meta,notes,commentary,sermons,matchRef,overlap,orderRange,rank,localizeReference,footTranslation,getKoreanVerse,officialLinks,koreanCommentaryLinks,henryKo};
if(typeof document!=="undefined")main();
function main(){
const data=JSON.parse($("bible-data").textContent);
const korean=window.MALSSUM_OTB_KO;
const ids=meta.filter(x=>data[x[0]]);
const indexes=Object.fromEntries(ids.map(x=>[x[0],x]));
const all=ids.flatMap(([b])=>Object.keys(data[b]).map(c=>[b,+c]));
let book=data.PSA?"PSA":ids[0][0], chapter=data.PSA?.[23]?23:all[0][1], tab="note", mode="bilingual", selection=null, picking=false, anchor=null;
const node=(tag,s,cls)=>{const x=document.createElement(tag);if(s!==null)x.textContent=s;if(cls)x.className=cls;return x;};
const option=(label,value)=>{const o=node("option",label);o.value=value;return o;};
const label=(b,c,v)=>indexes[b][1]+" "+c+(v?":"+v:"장");
const rangeLabel=(b,c,v,d,w)=>label(b,c,v)+(c===d&&v===w?"":"–"+(c===d?w:d+":"+w));
const isMobile=()=>window.matchMedia("(max-width: 740px)").matches;
function link(t,url){const a=node("a",t);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function goStudy(){ $("study").focus({preventScroll:true}); $("study").scrollIntoView({block:"start"}); }
const footIndex=window.MALSSUM_STUDY?.footnotes??{};
const footKo=window.MALSSUM_FOOTNOTE_KO??{};
const classicIndex=window.MALSSUM_STUDY?.henry??{};
const bookFoot=(b,c,v)=> (footIndex[b]??[]).filter(x=>x[0]===c&&x[1]===v);
function currentStudy(){
 const [c,v,d,w]=selection;
 const canonFoot=(footIndex[book]??[]).filter(([k,j])=>j===0?(k>=c&&k<=d):(key(k,j)>=key(c,v)&&key(k,j)<=key(d,w)));
 let matched=[];
 for(let k=c;k<=d;k++){
  const rows=classicIndex[book]?.[k]??[];
  const min=k===c?v:1,max=k===d?w:999;
  const verses=rows.filter(([a,b])=>a>0&&a<=max&&b>=min);
  if(verses.length)matched.push(...verses.map(([a,b,t])=>[k,a,b,t,false]));
  else if(rows.length)matched.push(...rows.map(([a,b,t])=>[k,a,b,t,true]));
 }
 return [canonFoot,matched];
}
function paintNotes(p,foot,classic){
 const [c]=selection;
 if(tab==="foot"){
  if(!foot.length){
   p.append(node("p","선택 구간에는 WEB 번역본 원각주나 교차참조가 없습니다. ‘주석’ 탭에서 이 본문의 해설을 볼 수 있어요.","muted"));
   return;
  }
  for(const kind of ["f","x"]){
   const part=foot.filter(x=>x[2]===kind);
   if(!part.length)continue;
   p.append(node("h3",kind==="f"?"WEB 번역 각주 · 한국어":"WEB 교차참조","listhead"));
   if(kind==="f")p.append(node("p","영어 WEB 원각주의 비공식 한국어 번역입니다. 뜻이 모호하면 영어 원문을 함께 확인하세요.","muted small"));
   for(const [k,j,_,t] of part){
    const e=node("article",null,"card");
    const ko=footTranslation(kind,t,footKo);
    const para=node("p",ko??t);para.lang=ko?"ko":"en";
    e.append(node("span",j?label(book,k,j):label(book,k)+" 표제","badge"),para);
    if(ko&&ko!==t){
     const original=node("details",null,"classic footoriginal");
     const english=node("p",t);english.lang="en";
     original.append(node("summary","영어 원문 보기"),english);e.append(original);
    }else if(kind==="f"&&!ko)e.append(node("small","한국어 번역 없음 · 영어 원문 표시","muted"));
    p.append(e);
   }
  }
  p.append(link("WEB 번역본 원출처", "https://ebible.org/engwebp/"));
  return;
 }
 if(tab!=="note"||!classic.length)return;
 p.append(node("h3","매튜 헨리 간추린 성경 주석 · 영어","listhead"),
  node("p","선택 절을 다루는 구간을 우선 표시합니다. 절을 바로 연결할 수 없으면 장 주석을 보여줍니다.","muted small"));
 const list=node("div",null,"classiclist");p.append(list);let offset=0;
 function append(){
  const old=list.querySelector("button");if(old)old.remove();
  for(const [k,a,b,t,isFallback] of classic.slice(offset,offset+12)){
   const details=node("details",null,"classic");
   const name=a>0?rangeLabel(book,k,a,k,b):label(book,k);
   const summ=node("summary",name+(isFallback?" · 장 단위 참고":" · 절 구간 해설"));
   details.append(summ);
   for(const para of t.split("\n\n")){const el=node("p",para);el.lang="en";details.append(el);}
   list.append(details);
  }
  offset+=12;
  if(classic.length>offset){const more=node("button","주석 더 보기","pill");more.onclick=append;list.append(more);}
 }
 append();p.append(link("Matthew Henry 원자료와 판본 정보","https://crosswire.org/sword/modules/ModInfo.jsp?modName=MHCC"));
}


function renderKoreanStudy(p){
 const [c,v,d,w]=selection;
 const links=koreanCommentaryLinks(book,c,d,ids);
 const section=node("section",null,"korean-study");
 section.append(node("h3","한국어 주석","listhead"));
 const summaries=henryKo.filter(x=>x[0]===book&&(x[2]===0?x[1]>=c&&x[1]<=d:overlap(x,book,c,v,d,w)));
 for(const [_,ch,from,to,title,body] of summaries){
  const article=node("article",null,"card");
  article.append(node("span",(from?rangeLabel(book,ch,from,ch,to):label(book,ch))+" · 매튜 헨리 요지","badge"),node("h4",title),node("p",body));
  section.append(article);
 }
 if(links.length){
  section.append(node("p",summaries.length?"위 글은 간추린 주석의 한국어 요지입니다. 한국어 전문은 아래 성서하우의 전권 주석에서 열립니다.":"이 구간의 한국어 전문은 성서하우의 매튜 헨리 전권 주석에서 장별로 열 수 있어요.","muted small"));
  const row=node("div",null,"official-links");
  const more=node("details",null,"classic");
  more.append(node("summary","나머지 장의 한국어 주석 ("+Math.max(0,links.length-5)+")"));
  links.forEach(([t,url],i)=>{
   const a=link(t,url);a.className="official-button"+(i===0?" primary":"");
   if(i<5)row.append(a);else more.append(a,document.createElement("br"));
  });
  section.append(row);if(links.length>5)section.append(more);
 }
 p.append(section);
}
function renderStudy(){
 const [c,v,d,w]=selection;
 $("ref").textContent=rangeLabel(book,c,v,d,w);
 const relevant=(arr)=>arr.filter(x=>overlap(x,book,c,v,d,w)).sort((a,b)=>rank(a,c,v,d,w)-rank(b,c,v,d,w)||a[1]-b[1]||(a[3]-a[2])-(b[3]-b[2]));
 const nr=relevant(notes), cr=relevant(commentary), sr=relevant(sermons), [foot,classic]=currentStudy();
 function distinct(rows){const seen=new Set();return rows.filter(x=>seen.has(x[8])?false:(seen.add(x[8]),true));}
 const sortedS=distinct(sr.sort((a,b)=>Number(b[4])-Number(a[4])||rank(a,c,v,d,w)-rank(b,c,v,d,w)));
 $("noteTab").textContent="주석 "+(nr.length+cr.length+classic.length);
 $("footTab").textContent="각주·참조 "+foot.length;
 $("footTab").setAttribute("aria-selected",tab==="foot");
 $("sermonTab").textContent="관련 설교 "+sortedS.length;
 $("noteTab").setAttribute("aria-selected",tab==="note");$("sermonTab").setAttribute("aria-selected",tab==="sermon");
 const p=$("panel");p.setAttribute("aria-labelledby",tab+"Tab");p.replaceChildren();
 function showRows(rows,kind){
  if(!rows.length)return;
  p.append(node("h3",kind==="note"?"한국어 편집 해설":kind==="commentary"?"참고 주석":"설교 원문·영상","listhead"));
  for(const x of rows){
   const e=node("article",null,"card"),range=rangeLabel(x[0],x[1],x[2],x[1],x[3]),relation=["정확히 일치","선택 범위 전체 포함","일부 겹침"][rank(x,c,v,d,w)];
   e.append(node("span",(kind==="sermon"?(x[4]?"설교 본문 · ":"인용 구절 · "):"")+range+" · "+relation,"badge"));
   if(kind==="note")e.append(node("h3",x[4]),node("p",x[5]),link("근거 본문 보기",x[6]));
   else if(kind==="commentary")e.append(node("h3",x[4]),node("div",x[5],"muted small"),node("p",x[6]),link("주석 원문 보기",x[7]));
   else e.append(node("h3",x[5]),node("div",x[6],"muted small"),node("p",x[7]),link("설교 원출처 보기",x[8]));
   p.append(e);
  }
 }
 if(tab==="foot"){paintNotes(p,foot,classic);}
 else if(tab==="note"){renderKoreanStudy(p);showRows(nr,"note");showRows(cr,"commentary");paintNotes(p,foot,classic);}
 else if(tab==="sermon"&&sortedS.length)showRows(sortedS,"sermon");
 else p.append(node("p",tab==="note"?"선택 구간에 연결된 주석이 아직 없습니다.":"선택 구간에 연결된 설교가 아직 없습니다.","muted"));
}
function renderOfficial(){
 const [c,v,d,w]=selection;
 $("officialRef").textContent=rangeLabel(book,c,v,d,w);
 const name=mode==="compare"?"영문 성경 비교":"개역개정 · NIV";
 $("officialTitle").textContent=name;
 $("officialGuide").textContent=mode==="compare"
  ?"선택한 구절의 NIV·NASB 2020·메시지성경(The Message)을 Bible Gateway의 한 페이지에서 비교할 수 있습니다."
  :"대한성서공회에서 개역개정의 시작 절을, Bible Gateway에서 NIV의 선택 구간을 각각 엽니다.";
 const calls=$("officialLinks");
 calls.replaceChildren();
 const dest=officialLinks(book,c,v,d,w,mode,ids);if(!dest)return;
 if(mode==="bilingual"){
  dest.korean.forEach(({label,url})=>{
   const a=link("개역개정 · "+label,url);a.className="official-button";calls.append(a);
  });
 }
 const a=link(mode==="compare"?"NIV · NASB · 메시지 함께 열기":"NIV 본문 열기",dest.english);
 a.className="official-button primary";calls.append(a);
}
function setMode(next){
 if(!["bilingual","compare","study"].includes(next))return;
 mode=next;
 for(const b of document.querySelectorAll("[data-mode]"))b.setAttribute("aria-pressed",b.dataset.mode===mode);
 $("official").hidden=mode==="study";
 $("studyLayout").hidden=mode!=="study";
 $("versePick").hidden=mode==="study";
 $("query").placeholder=mode==="study"?"시편 23:1–6 또는 목자":"예: 요한복음 3:16–18";
 if(mode!=="study")renderOfficial();
}
function paintPick(){
 const [c,v,d,w]=selection;
 const numbers=Object.keys(data[book][chapter]);
 const ending=Object.keys(data[book][d]);
 const start=$("verseStart"),end=$("verseEnd");
 start.replaceChildren(...numbers.map(n=>option(n+"절",n)));
 end.replaceChildren(...ending.map(n=>option(n+"절",n)));
 start.value=String(c===chapter?v:numbers[0]);
 end.value=String(w);
 start.onchange=()=>{const n=+start.value;show(book,chapter,n,chapter,n);};
 end.onchange=()=>{let n=+end.value;show(book,c,v,d,n);};
}
function paint(){
 const [c,v,d,w]=selection;
 for(const x of $("verses").children){const k=key(chapter,+x.dataset.verse);x.setAttribute("aria-pressed",k>=key(c,v)&&k<=key(d,w));}
 $("rangeButton").setAttribute("aria-pressed",picking);
 $("rangeButton").textContent=picking?"구간 선택 취소":"구간 선택";
 $("rangeHelp").textContent=picking?(anchor?"이제 마지막 절을 누르세요. 다음 장으로 이동해도 시작 절이 유지됩니다.":"시작 절을 먼저 누르세요."):"구간 선택을 누른 뒤 시작 절과 끝 절을 차례로 누르세요.";
 $("rangeView").textContent=rangeLabel(book,c,v,d,w)+" 자료 보기";
 renderStudy();
 paintPick();
 if(mode!=="study")renderOfficial();
}
function select(v){
 if(picking&&!anchor){anchor=[chapter,v];selection=[chapter,v,chapter,v];paint();return;}
 if(picking&&anchor){selection=orderRange(...anchor,chapter,v);picking=false;anchor=null;}
 else selection=[chapter,v,chapter,v];
 paint();if(isMobile())goStudy();
}
function show(b,c,v=null,endC=null,endV=null,stay=false){
 if(b!==book){picking=false;anchor=null;selection=null;}
 book=b;chapter=c;$("book").value=b;$("chapter").replaceChildren(...Object.keys(data[b]).map(k=>option(k+"장",k)));$("chapter").value=c;
 $("title").textContent=label(b,c);
 const container=$("verses");container.replaceChildren();
 const chapterData=data[b][c];
 for(const [k,t] of Object.entries(chapterData)){
  const line=node("button",null,"verse");line.type="button";line.dataset.verse=k;
  const pair=node("span",null,"verse-pair");
  const local=getKoreanVerse(korean,b,c,k);
  const en=node("span",t||"이 절에 해당하는 WEB 영어 본문이 없습니다.","parallel-en"+(t?"":" missing-verse"));en.lang=t?"en":"ko";
  const ko=node("span",local.text||(!korean?"한글 본문을 불러오지 못했습니다.":local.reference||"이 판본에는 해당 절의 한글 본문이 없습니다."),"parallel-ko"+(local.text?"":" missing-verse"));ko.lang="ko";
  const title=korean?.headings?.[b]?.[c]?.[k];if(title)ko.prepend(node("span",title,"verse-caption"));
  if(local.text&&local.reference)ko.append(node("span",local.reference,"verse-caption edition-reference"));
  pair.append(ko,en);
  const foot=bookFoot(b,c,+k);if(foot.length)pair.append(node("small","각주·참조 "+foot.length,"verseinfo"));
  line.append(node("span",k,"num"),pair);line.addEventListener("click",()=>select(+k));container.append(line);
 }
 const i=all.findIndex(([bb,cc])=>bb===b&&cc===c);
 $("prev").disabled=i<1;$("next").disabled=i>=all.length-1;
 if(!(stay&&selection)){
  picking=false;anchor=null;
  const s=v&&Object.hasOwn(chapterData,v)?v:+Object.keys(chapterData)[0];
  selection=orderRange(c,s,endC??c,endV??s);
 }
 paint();
}
ids.forEach(([b,k])=>$("book").add(option(k,b)));
$("edition").textContent="한글 OTB · 영어 WEB";
$("book").addEventListener("change",()=>show($("book").value,+Object.keys(data[$("book").value])[0]));
$("chapter").addEventListener("change",()=>show(book,+$("chapter").value,null,null,null,picking||selection[0]!==selection[2]));
const step=n=>{const i=all.findIndex(([b,c])=>book===b&&chapter===c);if(all[i+n])show(...all[i+n],null,null,null,picking||selection[0]!==selection[2]);};
$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);
$("rangeButton").onclick=()=>{picking=!picking;anchor=null;paint();};
$("rangeView").onclick=()=>goStudy();
$("noteTab").onclick=()=>{tab="note";renderStudy();};$("sermonTab").onclick=()=>{tab="sermon";renderStudy();};
$("footTab").onclick=()=>{tab="foot";renderStudy();};
const studyTabs=["noteTab","footTab","sermonTab"];
for(const [i,id] of studyTabs.entries())$(id).addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault();const t=$(studyTabs[(i+(e.key==="ArrowLeft"?-1:1)+studyTabs.length)%studyTabs.length]);t.click();t.focus();});
const showTarget=([b,c,v,d,w])=>{
 if(!data[b]?.[c]||(v!==null&&!Object.hasOwn(data[b][c],v))||(d!==undefined&&(!data[b]?.[d]||!Object.hasOwn(data[b][d],w))))return false;
 const a=v!==null&&d!==undefined?orderRange(c,v,d,w):[c,v,c,v];
 show(b,...a);return true;
};
for(const el of document.querySelectorAll("[data-jump]"))el.onclick=()=>{$("results").hidden=true;showTarget(matchRef(el.dataset.jump,ids));};
$("search").onsubmit=e=>{
 e.preventDefault();const raw=$("query").value.trim();if(!raw)return;const target=matchRef(raw,ids), panel=$("results");panel.replaceChildren();panel.hidden=false;
 if(target){if(showTarget(target))panel.hidden=true;else panel.append(node("p","해당 구간을 찾지 못했습니다. 장·절 번호를 확인해 주세요."));return;}
 const chapterOnly=ids.find(x=>x.some(y=>normalize(y)===normalize(raw)));if(chapterOnly){panel.hidden=true;show(chapterOnly[0],+Object.keys(data[chapterOnly[0]])[0]);return;}
 if(mode!=="study")setMode("study");
 const q=raw.normalize("NFC").toLowerCase(),rows=[];for(const [b,c] of all){for(const [v,t] of Object.entries(data[b][c])){
  const k=getKoreanVerse(korean,b,c,v).text;
  if(k.normalize("NFC").toLowerCase().replace(/\s+/g," ").includes(q))rows.push([b,c,+v,k]);
  else if(t.toLowerCase().includes(q))rows.push([b,c,+v,t]);
  if(rows.length>=41)break;
 }if(rows.length>=41)break;}
 panel.append(node("h2",rows.length?"검색 결과"+(rows.length>40?" · 처음 40건":" · "+rows.length+"건"):"검색 결과 없음"));
 if(!rows.length)panel.append(node("p","한글·영어 본문 단어나 책 이름과 장·절로 검색할 수 있어요."));
 rows.slice(0,40).forEach(([b,c,v,t])=>{const x=node("button",label(b,c,v)+" · "+t.slice(0,140));x.type="button";x.onclick=()=>{panel.hidden=true;show(b,c,v);$("verses").querySelector('[data-verse="'+v+'"]')?.scrollIntoView({block:"nearest"});};panel.append(x);});
};
show(book,chapter,4);
for(const b of document.querySelectorAll("[data-mode]"))b.onclick=()=>setMode(b.dataset.mode);
$("studyOfficial").onclick=()=>{tab="note";setMode("study");renderStudy();goStudy();};
setMode("bilingual");
}
