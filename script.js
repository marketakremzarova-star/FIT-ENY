const $=s=>document.querySelector(s);
const CZK=n=>n.toLocaleString('cs-CZ')+' Kč';

// ---------- LEKCE ----------
const CLASSES=[
{k:"mind",e:"🧘",n:"Jóga",len:60,lvl:"všechny úrovně",d:"Jemný tok pozic, dech a uvolnění zad, krku a boků."},
{k:"mind",e:"🤸",n:"Pilates",len:55,lvl:"začátečnice až mírně pokročilé",d:"Posílení středu těla, správné držení těla a stabilita."},
{k:"mind",e:"🌿",n:"Strečink a mobilita",len:45,lvl:"všechny úrovně",d:"Protažení celého těla a práce s pohyblivostí kloubů."},
{k:"mind",e:"🤰",n:"Těhotenská jóga",len:60,lvl:"od 2. trimestru",d:"Bezpečné cviky pro těhotné, dech a příprava na porod."},
{k:"kond",e:"💃",n:"Zumba",len:55,lvl:"všechny úrovně",d:"Taneční lekce s latinskoamerickou hudbou, spálíte až 500 kcal."},
{k:"kond",e:"🔥",n:"HIIT",len:40,lvl:"mírně pokročilé",d:"Krátké intervalové tréninky pro spalování tuku a kondici."},
{k:"sila",e:"🏋️",n:"Posilování s trenérkou",len:60,lvl:"všechny úrovně",d:"Cvičení s činkami a vlastní vahou pod vedením trenérky."},
{k:"sila",e:"🍑",n:"Bodyforming",len:50,lvl:"začátečnice",d:"Formování zadečku, stehen a břicha s malými činkami."}
];
function drawClasses(f){
$('#classes').innerHTML=CLASSES.filter(c=>f==='all'||c.k===f).map(c=>
'<article class="card"><div class="emoji" aria-hidden="true">'+c.e+'</div><h3>'+c.n+'</h3>'+
'<div><span class="tag">'+c.len+' min</span><span class="tag">'+c.lvl+'</span></div><p>'+c.d+'</p></article>').join('');
}
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
document.querySelectorAll('[data-f]').forEach(o=>o.setAttribute('aria-pressed',o===b));drawClasses(b.dataset.f)});

// ---------- ROZVRH ----------
const DAYS=["Pondělí","Úterý","Středa","Čtvrtek","Pátek","Sobota","Neděle"];
const SCHED={
0:[["7:00","HIIT","Tereza",40,3],["9:30","Pilates","Lucie",55,6],["18:00","Zumba","Natálie",55,0],["19:15","Jóga","Lucie",60,5]],
1:[["8:00","Těhotenská jóga","Lucie",60,4],["17:30","Bodyforming","Tereza",50,7],["18:45","Posilování s trenérkou","Tereza",60,2]],
2:[["7:00","Strečink a mobilita","Natálie",45,8],["9:30","Jóga","Lucie",60,6],["18:00","HIIT","Tereza",40,1],["19:00","Zumba","Natálie",55,5]],
3:[["9:30","Pilates","Lucie",55,4],["17:30","Posilování s trenérkou","Tereza",60,3],["19:00","Jóga","Lucie",60,7]],
4:[["7:00","HIIT","Tereza",40,5],["17:00","Zumba","Natálie",55,0],["18:15","Strečink a mobilita","Natálie",45,9]],
5:[["9:00","Bodyforming","Tereza",50,6],["10:15","Jóga","Lucie",60,4],["11:30","Zumba","Natálie",55,2]],
6:[["10:00","Pilates","Lucie",55,8],["11:15","Strečink a mobilita","Natálie",45,10]]
};
let day=(new Date().getDay()+6)%7;
function drawDays(){
$('#days').innerHTML=DAYS.map((d,i)=>'<button role="tab" aria-selected="'+(i===day)+'" data-d="'+i+'">'+d+'</button>').join('');
$('#sched').innerHTML=SCHED[day].map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+' min</td><td>'+(r[4]?r[4]+' z 12':'<span class="full">obsazeno</span>')+'</td></tr>').join('');
}
$('#days').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b){day=+b.dataset.d;drawDays()}});

// ---------- CENÍK ----------
const PLANS=[
{n:"Základ",m:890,y:740,f:["8 vstupů na skupinové lekce měsíčně","vstup do cardio zóny","šatny a sprchy"]},
{n:"Neomezeně",m:1190,y:990,top:true,f:["neomezené lekce a posilovna","rezervace lekcí až 14 dní předem","1× vstupní diagnostika těla zdarma","čaj a voda zdarma"]},
{n:"Premium",m:1690,y:1390,f:["vše z balíčku Neomezeně","1× měsíčně osobní trénink (60 min)","jídelníček na míru od výživové poradkyně","ručník zdarma při každé návštěvě"]}
];
let per='m';
function drawPlans(){
$('#plans').innerHTML=PLANS.map(p=>'<article class="card plan'+(p.top?' top':'')+'">'+(p.top?'<span class="tag">Nejoblíbenější</span>':'')+'<h3>'+p.n+'</h3><div class="price">'+CZK(p[per])+' <small>/ měsíc</small></div>'+
'<ul>'+p.f.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(per==='y'?'<p>Platba za rok: <b>'+CZK(p.y*12)+'</b></p>':'')+'<a class="btn" href="#kontakt">Chci tento balíček</a></article>').join('');
}
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{
document.querySelectorAll('[data-p]').forEach(o=>o.setAttribute('aria-pressed',o===b));per=b.dataset.p;drawPlans()});

// ---------- TRENÉRKY ----------
const TEAM=[
{e:"👩‍🦰",n:"Tereza Nováková",r:"Hlavní trenérka, HIIT a síla",d:"Certifikovaná trenérka s 9 lety praxe, specializuje se na formování postavy a práci se začátečnicemi."},
{e:"👩",n:"Lucie Horáková",r:"Jóga a pilates",d:"Instruktorka jógy (RYT 500) a pilates, zaměřená na zdravá záda, dech a těhotenské lekce."},
{e:"👱‍♀️",n:"Natálie Dvořáková",r:"Zumba a mobilita",d:"Licencovaná lektorka Zumby, která zvládne rozhýbat i největší nadšence pro nehybnost."}
];
$('#team').innerHTML=TEAM.map(t=>'<article class="card team"><div class="avatar" aria-hidden="true">'+t.e+'</div><h3>'+t.n+'</h3><span class="tag">'+t.r+'</span><p>'+t.d+'</p></article>').join('');

// ---------- FAQ ----------
const FAQ=[
["Je fitko opravdu jen pro ženy?","Ano, vstup mají pouze ženy a děvčata od 15 let. Cvičíme v klidném prostředí bez zbytečného tlaku."],
["Co si vzít na první lekci?","Pohodlné sportovní oblečení, čisté boty do sálu a láhev s vodou. Podložky i ručník si můžete půjčit."],
["Musím mít zkušenosti?","Ne, všechny lekce jsou vhodné pro začátečnice. Trenérka vždy ukáže jednodušší i náročnější variantu cviku."],
["Jak zrušit rezervaci?","Zrušit lze nejpozději 6 hodin před začátkem lekce. Pozdější zrušení se počítá jako využitý vstup."],
["Můžu členství pozastavit?","Ano, při nemoci, těhotenství nebo dovolené až na 3 měsíce, po předložení potvrzení zdarma."],
["Jak mohu platit?","Kartou nebo hotově na recepci, bankovním převodem nebo trvalým příkazem. Platíme i Multisport kartou."],
["Je tu hlídání dětí?","Ve vybraných časech (Po–Pá 9:00–12:00) nabízíme dětský koutek s dohledem za 60 Kč za hodinu."]
];
$('#faqList').innerHTML=FAQ.map(q=>'<details><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>').join('');

// ---------- FORMULÁŘ ----------
$('#clsSelect').innerHTML='<option>Nevím, poradíte mi</option>'+CLASSES.map(c=>'<option>'+c.n+'</option>').join('');
// Adresa pro příjem rezervací (např. Formspree). Prázdná = ukázkový režim bez odeslání.
const FORM_ENDPOINT="";
$('#trialForm').addEventListener('submit',async e=>{
e.preventDefault();
const data=Object.fromEntries(new FormData(e.target));
const msg=$('#msg');
try{
if(FORM_ENDPOINT){
const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
if(!r.ok)throw new Error(r.status);
}
msg.textContent='Děkujeme, '+(data.name.split(' ')[0])+'! Ozveme se vám s potvrzením termínu.'+(FORM_ENDPOINT?'':' (Ukázkový režim: nic se neodeslalo.)');
e.target.reset();
}catch(err){msg.textContent='Rezervaci se nepodařilo odeslat. Zkuste to prosím znovu nebo nám zavolejte.'}
});

drawClasses('all');drawDays();drawPlans();
