
const recorded=[84,169,248,328,412,496,577,660,752,840,915,995,1078,1162,1244,1327,1411,1498,1584,1663,1751,1832,1919,1994,2077,2165,2249,2329,2416,2491,2576,2656,2744,2826,2909,2992,3073,3153,3239,3321,3408,3498,3582,3667,3753,3836,3925,4009,4095,4180,4264,4350,4441,4524,4602,4685,4773,4857,4943,5027,5114,5198,5274,5352,5437,5520,5601,5679,5757,5840,5929,6006,6092,6176,6264,6348,6435,6521,6607,6693,6769,6848,6937,7022,7112,7191,7267,7352,7431,7516,7595,7676,7757,7837,7923,8009,8096,8179,8261,8349];
'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const range=n=>Array.from({length:n},(_,i)=>i),pad=i=>String(i).padStart(2,'0'),fmt=x=>x.toLocaleString('en-US');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const path={
 shuffle:'M3 6h2.5c4.3 0 8.4 12 13 12H22m-4-4 4 4-4 4M3 18h2.5c1.55 0 3-1.65 4.4-3.42m4.1-5.3C15.5 7.5 16.75 6 18.5 6H22m-4-4 4 4-4 4',
 back:'m15.5 5-7 7 7 7',right:'m8.5 5 7 7-7 7',down:'M12 3v18m-7-7 7 7 7-7',
 prev:'M5 4v16M19 5 8 12l11 7z',next:'M19 4v16M5 5l11 7-11 7z',play:'M6.5 4.5v15L19 12z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',
 full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',exit:'M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5',
 note:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h8M8 12h8M8 16h4',
 list:'M3 5h18M3 12h18M3 19h10M17 16l4 3-4 3z',replay:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zm-13-3a3 3 0 1 1 4.5 2.6c-1 .55-1.5 1.1-1.5 2.4m0 3v.2',
 close:'M5 5l14 14M5 19 19 5',swap:'M3 7h18m-4-4 4 4-4 4M21 17H3m4-4-4 4 4 4',
 separate:'M9 3v18M15 3v18M7 12H2m3-3-3 3 3 3m12-3h5m-3-3 3 3-3 3',
 check:'M4 13l5 5L20 6',stats:'M4 20v-8m5 8V4m6 16V8m5 12V3'
};
function icon(k){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="${['prev','next','play','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="${path[k]}"/></svg>`}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const T=['T1','T2','T3','T4'],O=['J1','B1','W1','J2','B2','J3'],all=[...T,...O],initial='T1 T2 J1 B1 T3 W1 J2 J3 T4 B2'.split(' '),base='T1 J1 B1 T2 W1 J2 T3 B2 J3 T4'.split(' ');
const artist={T:'Taylor Swift',J:'Justin Bieber',B:'Bruno Mars',W:'The Weeknd'};
const {mix, sampleGaps, weave, pairs, count} = window.ShuffleUI;
function fraction(a,b){return `<span class="fraction"><span>${a}</span><span>${b}</span></span>`}
function comb(n,r){return `<span class="comb" role="math" aria-label="${n} choose ${r}">${fraction(n,r)}</span>`}
function legend(){return `<div class="legend">${Object.entries(artist).map(([l,name])=>`<span class="${l}"><b>${l}</b>${name}</span>`).join('')}</div>`}
const who=['Speaker 3','Speaker 1','Speaker 5','Speaker 2','Speaker 4'],jobs=['Mathematician','Storyteller','Creator','Identifier','Researcher'],authors=[1, 1, 1, 3, 3, 0, 0, 4, 4, 2, 2, 2];
const pages=[
 ['The opening vote','Shuffle can feel repetitive.',1,'#175130'],
 ['Shuffle the playlist','Two Taylor songs can play in a row.',1,'#1e6344'],
 ['The playlist','We check nine pairs of songs.',1,'#523b78'],
 ['Five songs for the ride home','The same five songs can play in 120 orders.',1,'#3a3c71'],
 ['Block method','We treat the four songs as one block.',5,'#165539'],
 ['Gap method','Six songs leave seven gaps.',6,'#135343'],
 ['The spacing rule','Each gap can hold one Taylor song.',1,'#165464'],
 ['Complementary probability','Most shuffles include a Taylor pair.',2,'#145b3b'],
 ['A second proof','We can look at where the four Ts land.',3,'#473974'],
 ['Live simulation','We tested this with 10,000 shuffles.',1,'#126058'],
 ['The class vote','The number of Taylor songs matters.',1,'#165c31'],
 ['How we built it','That is all.',1,'#16613b']
];
const current={p:0,s:0};let ticker=null,runId=0,scanner=null,isPrinting=false;
const sections=pages.map(([k,t,n],i)=>{
 let el=document.createElement('section');el.id='slide'+(i+1);el.setAttribute('aria-label',t);
 el.innerHTML=i===0?'':`<div class="top"></div><h1>${t}</h1>`;
 $('#stage').appendChild(el);return el;
});
const one=(p,q)=>sections[p].querySelector(q);
function add(p,html){sections[p].insertAdjacentHTML('beforeend',html)}
function act(p,q,func){one(p,q).onclick=func}
function size(){document.documentElement.style.setProperty('--s',Math.min(innerWidth/1600,innerHeight/900))}
addEventListener('resize',size);size();
const albums={
  "T1": {
    "name": "Track T1",
    "src": "art/T1.svg"
  },
  "T2": {
    "name": "Track T2",
    "src": "art/T2.svg"
  },
  "T3": {
    "name": "Track T3",
    "src": "art/T3.svg"
  },
  "T4": {
    "name": "Track T4",
    "src": "art/T4.svg"
  },
  "B1": {
    "name": "Track B1",
    "src": "art/B1.svg"
  },
  "B2": {
    "name": "Track B2",
    "src": "art/B2.svg"
  },
  "J1": {
    "name": "Track J1",
    "src": "art/J1.svg"
  },
  "J2": {
    "name": "Track J2",
    "src": "art/J2.svg"
  },
  "J3": {
    "name": "Track J3",
    "src": "art/J3.svg"
  },
  "W1": {
    "name": "Track W1",
    "src": "art/W1.svg"
  }
};
function card(id,mini=false,i=0){
 const a=albums[id],name=artist[id[0]]+' — '+a.name;
 return `<figure class="shuffle-card ${mini?'mini':'track'} ${id[0]}" data-song="${id}" style="--i:${i}" title="${name}"><img draggable="false" class="figure-img" alt="${name}" src="${a.src}"><figcaption class="figure-caption">${mini?id[0]:id}</figcaption></figure>`
}
function ballot(l,s){let used={T:0,J:0,B:0,W:0};return `<div class="ballot"><b>${l}</b>${[...s].map((c,i)=>card(c+(++used[c]),true,i)).join('')}</div>`}
add(0,`<div class="hero"><div class="artwrap"><div class="vinyl"></div><div class="cover" role="img" aria-label="Green vinyl record"></div></div>
<div>
<h1>Shuffle can feel<br>repetitive.</h1>
<p>Both lists have the same ten songs. We’ve just changed the order.<br>In A, you hear Taylor Swift twice in a row. In B, you always hear someone else in between.</p>
<div class="votehead">Which order looks more random?</div>${ballot('A','TTJBTWJJTB')}${ballot('B','TJTBJWTBTJ')}</div></div>`);
function lane(p,ids=all){
 let root=one(p,'.lane');root.insertAdjacentHTML('beforeend',ids.map(id=>card(id)).join('')+'<div class="decor"></div>');
}
function pos(x,y,d=100,a=1){return {x,y,d,a}}
function row(a,y,d=116,g=21,c=722){let w=d*a.length+g*(a.length-1);return Object.fromEntries(a.map((id,i)=>[id,pos(c-w/2+i*(d+g),y,d)]))}
function trans(r,arc=0){return `translate3d(${r.x}px,${r.y+arc}px,0) scale(${r.d/100})`}
function move(p,map,mode='flow',animate=true){
 let root=one(p,'.lane');
 root.querySelectorAll('.track').forEach(el=>{
  let id=el.dataset.song,st=el.xy,end=map[id];if(!end)return;
  el.getAnimations().forEach(a=>a.cancel());
  el.style.transform=trans(end);el.style.opacity=end.a;el.xy=end;
  let t=id[0]==='T';el.style.zIndex=t?5:3;
  if(!animate||isPrinting||reduced.matches||!st||!el.animate)return;
  let dx=end.x-st.x,dy=end.y-st.y; if(Math.abs(dx)+Math.abs(dy)<1&&end.d===st.d&&end.a===st.a)return;
  let mid=pos(st.x+dx*.5,st.y+dy*.5,(st.d+end.d)/2);
  if(mode==='inside'&&t){mid.d=75;mid.x+=16;mid.y+=16}
  let arc=mode==='inside'?(dx>0?-34:34):mode==='block'?(t?-58:39):mode==='drop'?0:mode==='roll'?(dx>0?-55:49):Math.abs(dx)>70?(t?-41:35):0;
  let delay=mode==='drop'&&t?T.indexOf(id)*85:mode==='roll'?all.indexOf(id)*14:0;
  el.animate([{transform:trans(st),opacity:st.a},{transform:trans(mid,arc),opacity:(end.a+st.a)*.5},{transform:trans(end),opacity:end.a}],{duration:mode==='drop'?650:790,delay,easing:'cubic-bezier(.4,.02,.17,1)',fill:'backwards'});
 })
}
function label(x,y,w,s,c='',extra=''){return `<div class="label" style="left:${x}px;top:${y}px;width:${w}px;${c?'color:'+c+';':''}${extra}">${s}</div>`}
function deco(p,html){one(p,'.decor').innerHTML=html}
function normalLabels(q,a,offset=13){return a.map((id,i)=>{let r=q[id];return label(r.x,r.y+r.d+offset,r.d,i+1)}).join('')}
function fill(p,str){let el=one(p,'.desc');el.innerHTML=str;intro(el)}
function intro(el){if(!isPrinting&&!reduced.matches&&el.animate)el.animate([{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:370,easing:'ease-out'})}
const anyPair='At least one pair of consecutive Taylor Swift songs';
add(1,`<p class="more">T1 and T2 are two different songs by Taylor Swift. When we hear one right after the other, we call that a Taylor pair.</p><div style="margin-top:22px">${legend()}</div>
<div class="lane" style="top:196px;height:216px" aria-label="Play order"></div>
<div class="spread" style="position:absolute;top:436px;left:0;right:0"><div class="row"><button class="mainbtn shuffle">${icon('shuffle')}Shuffle</button><button class="ghost separate">${icon('separate')}Separate T</button></div><div class="paircheck" aria-live="polite"></div></div>
<div class="caption spread" style="border-top:1px solid #ffffff30;padding-top:34px"><div class="question">Take a guess at how often you’d hear a pair if you shuffled all ten songs.</div><div class="row">${['25%','50%','Over 75%'].map(t=>`<button class="choice" aria-pressed="false">${t}</button>`).join('')}</div></div>`);
lane(1);
function demo(q,animate=true){
 let m=row(q,56,121,23);move(1,m,'roll',animate);
 let hits=pairs(q),tags=q.map((id,j)=>label(m[id].x,7,121,pad(j+1),'#bdbdbd')).join('');
 deco(1,tags+hits.map(j=>`<div class="ttline" style="left:${m[q[j]].x}px;top:193px;width:265px;animation:grow .4s var(--ease) ${animate?.68:0}s both"></div>`).join(''));
 let txt=hits.length? (hits.length>1?'Taylor pairs at ':'Taylor pair at ')+hits.map(j=>[j+1,j+2].join('–')).join(', '):'No adjacent Taylor tracks';
 let target=one(1,'.paircheck');target.textContent=txt;target.style.color=hits.length?'var(--mint)':'white';intro(target);
}
demo(initial,false);
act(1,'.shuffle',()=>demo(mix(all)));
act(1,'.separate',()=>demo(weave(mix(O),sampleGaps(),mix(T))));
$$('#slide2 .choice').forEach(b=>b.onclick=()=>{$$('#slide2 .choice').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'))});
add(2,`<p class="desc">We start by checking songs 1 and 2. Then we move along one place and check songs 2 and 3.</p><p class="more">We keep going until we reach songs 9 and 10. That’s why we only need to check nine pairs, even though we have ten songs.</p>
<div class="columns" style="margin-top:44px"><div><div class="spread" style="margin-bottom:19px"><h2>Our playlist</h2><span class="sub">Tracks</span></div>
${Object.entries(artist).map(([l,n],j)=>`<div class="statsline"><span class="tag ${l}"><b>${l}</b>${n}</span><strong>${4-j}</strong></div>`).join('')}</div>
<div class="pairs"><div class="spread"><h2>Nine neighbouring pairs</h2><button class="ghost scan" style="font-size:20px;height:46px">${icon('play')}Scan pairs</button></div>
<div class="lane" style="top:286px;left:645px"></div>
<div class="output"><div class="checkmsg" style="font-size:29px;color:var(--mint);font-weight:700"></div><p class="sub" style="margin-top:14px">We stop when the last song ends. We don’t go back to the start, so songs 10 and 1 don’t count as a pair.</p></div></div></div>
<div class="caption" style="bottom:26px"><a id="source" target="_blank" rel="noopener noreferrer" href="https://engineering.atspotify.com/2025/11/shuffle-making-random-feel-more-human">Spotify Engineering (2025), Shuffle: Making Random Feel More Human ↗</a> </div>`);
lane(2);
const scanQueue='J1 B1 T1 J2 T2 T3 W1 J3 B2 T4'.split(' '),scanMap=row(scanQueue,27,68,11,400);
move(2,scanMap,'flow',false);
deco(2,normalLabels(scanMap,scanQueue)+`<div class="outline" style="top:19px;width:164px;height:84px;transition:transform .29s var(--ease)"></div>`);
function scanStep(i){let win=one(2,'.outline');win.style.transform='translateX('+(scanMap[scanQueue[i]].x-8.5)+'px)';let hit=i===4;
 win.style.borderColor=hit?'var(--gr)':'#fff';one(2,'.checkmsg').textContent=hit?'Tracks 5 and 6 form a Taylor pair.':'Tracks '+(i+1)+' and '+(i+2)+' are by different artists.'}
scanStep(4);
act(2,'.scan',()=>{clearInterval(scanner);let j=0;scanStep(0);scanner=setInterval(()=>{scanStep(++j);if(j===8){clearInterval(scanner);scanner=setTimeout(()=>scanStep(4),730)}},610)});
add(3,`<p class="desc">Let’s say the bus ride home is just long enough for five of the ten songs on our playlist.</p><p class="more">Try swapping the first two songs. You hear a different song first, but if you write down which five songs you heard, your list is still the same.</p>
<div class="lane" style="top:190px;height:195px"></div>
<button class="ghost swap" style="position:absolute;right:0;top:264px">${icon('swap')}Swap tracks 1 and 2</button>
<div class="ordered" style="position:absolute;top:336px;left:0;right:0">
<div><h2>With permutations, the order matters.</h2><div class="form eq"><span><sup>10</sup>P<sub>5</sub></span> = 10 × 9 × 8 × 7 × 6</div><div class="form green">30,240 orders</div></div>
<div><h2>With combinations, we only choose the songs.</h2><div class="form eq"><span><sup>10</sup>C<sub>5</sub></span> = 30,240 ÷ 5!</div><div class="form green">252 sets</div></div></div>
<div class="sub caption" style="bottom:21px">We’ve counted the same five songs 120 times, once for each order. That’s why we divide by 120.</div>`)
let five=['T1','J1','B1','W1','T2'];lane(3,five);
function fiveView(a){let m=row(five,50,110,35,350);move(3,m,'roll',a);deco(3,five.map((t,i)=>label(m[t].x,3,110,(10-i)+' choices',i<2?'var(--mint)':'','font-size:20px')).join('')+label(750,75,290,'First track: '+five[0],'var(--mint)','font-size:29px'))}
fiveView(false);
act(3,'.swap',()=>{[five[0],five[1]]=[five[1],five[0]];fiveView(true)});


// A track keeps the same DOM node while its position changes across proof steps.
for(let p of [4,5,8])add(p,'<p class="desc"></p><div class="lane proof"></div><div class="calc"></div>');
[4,5].forEach(p=>lane(p));
one(4,'.lane').insertAdjacentHTML('afterbegin','<div id="bracket"></div>');
function calc(p,formula,note){one(p,'.calc').innerHTML=`<div><div class="form">${formula}</div><p class="sub">${note}</p></div>`}
function fadeDecor(p,show,animate,delay=480){deco(p,show);let el=one(p,'.decor');if(animate&&!reduced.matches&&el.animate)el.animate([{opacity:0},{opacity:1}],{duration:310,delay,fill:'backwards'})}
const outside=['B2','W1','J3','J1','J2','B1'],inside=['T3','T1','T4','T2'];
const blockText=[
 ['Each song plays once. We assume that every order has the same chance of coming up.','10! <span>=</span> <em>3,628,800</em>','Any of the ten songs can come first. Once we’ve picked one, we have nine left to choose from. We keep going until there’s only one song left.'],
 ['Let’s start with the case where all four Taylor songs play one after another.','<em>1 block</em> + 6 tracks = 7 units','Imagine joining those four songs into one long track. We can put it anywhere among the other six songs, so we now have seven things to arrange.'],
 ['First, we move the whole block without changing the order of the songs inside it.','<em>7!</em> = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5,040','The block could come first, last or anywhere in between. Wherever we put it, there are still 6! ways to arrange the other six songs.'],
 ['Now we keep the block in place and change the order of the four songs inside it.','7! × <em>4!</em> = 5,040 × 24 = <em>120,960</em>','For each of the 5,040 arrangements, the four songs can play in 24 orders. For example, swapping T1 and T2 changes what we hear even though the block stays in the same place.'],
 ['We’ve found 120,960 orders where all four play in a row. Now we compare that with all 10! orders.',fraction('7! × 4!','10!')+' = '+fraction('120,960','3,628,800')+' = '+fraction('1','30')+' ≈ <em>3.33%</em>','On average, we’d hear all four in a row once in 30 shuffles. But think back to our first vote. We only needed two songs in a row for that to count.']
];
function block(s,animate){
 let [text,formula,note]=blockText[s];fill(4,text);calc(4,formula,note);
 let m={},dec='',frame=$('#bracket'),loc=s===1?33:468;
 if(s===0){m=row(base,90,115,24);dec=normalLabels(m,base,24)}
 else{
  let group=s===1?0:3,others=s===1?O:outside,ts=s<3?T:inside;
  ts.forEach((t,i)=>m[t]=pos(loc+16+i*115,107,108));
  others.forEach((id,j)=>{
   let x=33+145*j+(j<group?0:515);
   m[id]=pos(x,107,108,s===3?.42:1);
   dec+=label(x,246,108,(j<group?j+1:j+2),'#bababa');
  });
  dec+=label(loc,39,486,s===3?'4! orders inside the block':'One block','var(--mint)','font-size:25px');
  dec+=label(loc,246,486,'Unit '+(group+1),'var(--mint)');
 }
 let frameStart=frame.loc;
 frame.style.transform=`translate(${loc}px,90px)`;frame.style.opacity=s?1:0;
 frame.getAnimations().forEach(a=>a.cancel());
 if(s&&animate&&!reduced.matches&&frame.animate){
  if(frameStart==null)frame.animate([{opacity:0},{opacity:1}],{delay:470,duration:310,fill:'backwards'});
  else if(frameStart!==loc)frame.animate([`translate(${frameStart}px,90px)`,`translate(${(loc+frameStart)/2}px,32px)`,`translate(${loc}px,90px)`].map(transform=>({transform})),{duration:790,easing:'cubic-bezier(.4,.02,.17,1)'});
 }
 frame.loc=s?loc:null;
 move(4,m,s===3||s===2&&current.last===3?'inside':'block',animate);fadeDecor(4,dec,animate);
}
const gapText=[
 ['This time, we’ll count the playlists where you never hear two Taylor songs in a row.','<em>4 Taylor tracks</em> + 6 other tracks = 10','If we hear T1, T2 and T3 in a row, we can spot two pairs in the same shuffle. Counting the shuffles with no pairs first helps us avoid counting any shuffle twice.'],
 ['We set the Taylor songs aside and arrange the other six songs first.','<em>6!</em> = 6 × 5 × 4 × 3 × 2 × 1 = 720','We can start with any of the six songs, then choose from the five that are left. Even if two songs are by Justin Bieber, swapping them still changes what we hear.'],
 ['There are five gaps between the songs, plus one before the first song and one after the last.','5 inner gaps + <em>2 ends</em> = 7 gaps','We can use any four gaps as long as we put just one Taylor song in each. Even if we choose two neighbouring gaps, the song between them keeps the two Ts apart.'],
 ['We need four places for the four Taylor songs. For now, we’re just picking the gaps.',comb(7,4)+' = '+fraction('7!','4! × 3!')+' = <em>35</em>','Suppose I pick gaps 1, 3, 5 and 7, and you pick 7, 5, 3 and 1. We’ve picked exactly the same gaps, so we count that choice only once. This is where we use a combination.'],
 ['Once we’ve picked the gaps, we decide which song goes in each one.','6! × '+comb(7,4)+' × <em>4!</em> = 720 × 35 × <em>24</em>','This time, swapping T1 and T2 changes the playlist. We can put any of the four songs in the first gap, then any of the three left in the next one. That gives us 4! orders.'],
 ['At least one other song now separates each Taylor song from the next.','6! × '+comb(7,4)+' × 4! = 720 × 35 × 24 = <em>604,800</em>','For each of the 720 ways to line up the other songs, we can choose the gaps in 35 ways. Each choice gives us another 24 ways to put the Taylor songs in.']
];
let selected=[0,2,4,6],sequence=T.slice();
add(5,`<button class="ghost action2" id="vary" style="top:207px" hidden></button>`);
function gaps(s,animate,variant=false){
 let [text,formula,note]=gapText[s];if(!variant){fill(5,text);calc(5,formula,note)}
 let btn=$('#vary');btn.hidden=s<3||s>4;btn.innerHTML=icon(s===3?'swap':'shuffle')+(s===3?'Other gaps':'Reorder T');
 let m={},dec='',xs=i=>18+i*220,baseY=158;
 if(s<4)Object.assign(m,row(T,15,87,24));
 if(s<=1){
  let order=s===0?['W1','J2','B2','B1','J3','J1']:O;
  Object.assign(m,row(order,157,105,40));
  dec+=label(135,41,278,'Taylor Swift','var(--mint)','font-size:24px');
  dec+=label(10,191,247,'Other tracks','#ddd','font-size:24px');
  if(s===1)dec+=normalLabels(m,order,9);
 }else if(s<5){
  O.forEach((id,i)=>m[id]=pos(xs(i)+110,baseY,88));
  for(let i=0;i<7;i++){
   let on=s>=3&&selected.includes(i),x=xs(i);
   if(s===4&&on)m[sequence[selected.indexOf(i)]]=pos(x,baseY,88);
   if(s!==4||!on)dec+=`<div class="gap ${on?'chosen':''}" style="left:${x}px;top:${baseY}px;--delay:${s===2&&animate?((i===0||i===6)?.67:i*.08):0}s">${s===3&&on?icon('down'):''}${i+1}</div>`;
   if(s===4&&on)dec+=label(x-10,252,108,'Gap '+(i+1),'var(--mint)','font-size:20px');
   if(s===2&&(i===0||i===6))dec+=label(x-3,252,94,'End','var(--mint)');
  }
  if(s===3||s===4)dec+=label(0,36,415,'Gaps '+selected.map(i=>i+1).join(', '),'var(--mint)','font-size:25px;justify-content:start');
  if(s===4)dec+=label(453,36,535,'4! orders for the four Taylor songs','#ddd','font-size:24px');
 }else{
  const q=weave(O,selected,sequence);
  m=row(q,93,118,22);
  dec+=sequence.map((id,i)=>label(m[id].x,224,m[id].d,'Gap '+(selected[i]+1),'var(--mint)')).join('');
  dec+=label(0,22,1444,'No Taylor pair','var(--mint)','font-size:27px');
 }
 move(5,m,s===4&&!variant?'drop':s===1||variant?'roll':'flow',animate);
 fadeDecor(5,dec,animate,s===2?50:s===4?400:180);
}
$('#vary').onclick=()=>{stopAuto();if(current.s===3){let set;do{set=sampleGaps()}while(set.join()==selected.join());selected=set}
 else{let t;do{t=mix(T)}while(t.join()==sequence.join());sequence=t}gaps(current.s,true,true)};
// A second, independent queue lets the audience choose any valid set of gaps.
add(6,`<p class="desc">Click a green gap and then a grey one. The song moves, but the four Ts stay apart.</p><p class="more">Try moving a song from gap 1 to gap 7. It goes from being the first song you hear to the last, without putting two Ts next to each other.</p>
<div class="board" style="margin-top:50px"><div class="row"><span class="sub" id="pick">Selected gaps</span><div class="gapControls">${range(7).map(i=>`<button aria-label="Gap ${i+1}">${i+1}</button>`).join('')}</div></div><button class="mainbtn new">${icon('shuffle')}New arrangement</button></div>
<div class="lane" style="top:297px;height:235px"></div>
<div class="caption spread" style="bottom:22px;border-top:1px solid #ffffff30;padding-top:23px"><div class="explain">If we give each choice the same chance at every step,<br>all 604,800 orders are equally likely.</div>
<div class="form" style="font-size:41px">${fraction(1,'720 × 35 × 24')} = <em>${fraction(1,'604,800')}</em></div></div>`);
lane(6);
let chosen=[0,2,4,6],others=O.slice(),ts=T.slice(),pending=null;
function refreshRule(animate){
 let order=weave(others,chosen,ts),m=row(order,48,117,23);
 move(6,m,'roll',animate);fadeDecor(6,ts.map((id,i)=>label(m[id].x,177,117,'Gap '+(chosen[i]+1),'var(--mint)')).join(''),animate);
 $$('#slide7 .gapControls button').forEach((btn,i)=>{btn.className=(chosen.includes(i)?'sel':'')+(i===pending?' pending':'');btn.setAttribute('aria-pressed',chosen.includes(i))});
 $('#pick').textContent=pending===null?'Selected gaps':(chosen.includes(pending)?'Pick a grey gap':'Pick a green gap');
}
refreshRule(false);act(6,'.new',()=>{pending=null;chosen=sampleGaps();ts=mix(T);others=mix(O);refreshRule(true)});
$$('#slide7 .gapControls button').forEach((btn,i)=>btn.onclick=()=>{
 if(pending===i)pending=null;
 else if(pending===null||chosen.includes(pending)===chosen.includes(i))pending=i;
 else{chosen=range(7).filter(j=>j===i||j===pending?!chosen.includes(j):chosen.includes(j));pending=null}
 refreshRule(true)
});


add(7,`<p class="desc">The purple slice shows how often we get through the whole playlist without hearing a pair.</p><p class="more">On average, we get through one playlist in six without hearing a pair. In the other five, we hear at least one.</p>
<div class="spread" style="margin:31px 53px 0 37px"><div class="ring"><svg viewBox="0 0 440 440" aria-hidden="true">${range(6).map(i=>`<circle cx="220" cy="220" r="181" fill="none" stroke-width="49" stroke="${i?'#363938':'var(--lav)'}" stroke-dasharray="181.55 1200" transform="rotate(${60*i+1.25} 220 220)" style="transition:stroke .32s ease ${i*.09}s"/>`).join('')}</svg>
<div style="text-align:center"><strong id="ratio"></strong><p id="ringlabel"></p></div></div>
<div id="parts" style="width:778px"><div class="lineunit" style="border:0;--tone:var(--lav)"><h2>No Taylor pair</h2><div class="form">${fraction('604,800','3,628,800')} = ${fraction(1,6)} ≈ 16.67%</div></div><div class="lineunit" style="--tone:var(--gr)"><h2>At least one Taylor pair</h2><div class="form" id="meet"></div></div></div></div>`);
function complement(s){
 $$('#slide8 circle').forEach((x,i)=>{if(i)x.setAttribute('stroke',s?'var(--gr)':'#363938')});
 $('#ratio').textContent=s?'83.33%':'16.67%';$('#ratio').style.color=s?'var(--mint)':'var(--lav)';
 $('#ringlabel').textContent=s?'At least one pair':'No pair';
 $('#meet').innerHTML='1 − '+fraction(1,6)+(s?' = '+fraction(5,6)+' ≈ <em>83.33%</em>':' = ?');
 one(7,'.desc').textContent=s?'In 100 shuffles, we’d expect about 83 to include at least one pair of Taylor songs.':'The purple slice shows how often we get through the whole playlist without hearing a pair.';
 intro($('#meet'));intro($('#ratio'))
}
let masks=[];
for(let i=0;i<1024;i++){
 let a=i.toString(2).padStart(10,'0');
 if(a.split('1').length===5)masks.push(a)
}
const total=masks.length,noPair=masks.filter(s=>!s.includes('11')).length;
function positions(s,anim){
 let a=one(8,'.proof');a.style.top='199px';
 if(s===2){
 fill(8,'Each dot represents one way to choose four Taylor positions out of ten.');
 a.innerHTML=`<div class="spread" style="margin:15px 65px"><div class="dots" aria-label="175 patterns with a pair and 35 without">${masks.map((pat,i)=>`<i title="${[...pat].map((a,i)=>a==='1'?i+1:'').filter(Boolean).join(', ')}" class="${pat.includes('11')?'y':''}" style="--delay:${Math.floor(i/21)*.052}s"></i>`).join('')}</div>
 <div style="width:580px"><div class="sub square" style="--tone:var(--lav)">No Taylor pair</div><div class="form" style="margin:9px 0 25px">${comb(7,4)} = ${noPair}</div><div class="sub square" style="--tone:var(--gr)">At least one Taylor pair</div><div class="form" style="margin-top:9px">210 − 35 = <em>${total-noPair}</em></div></div></div>`;
 calc(8,fraction(175,210)+' = '+fraction(5,6)+' ≈ <em>83.33%</em>','Only 35 of the 210 patterns keep the Ts apart. That leaves 175 where at least two are next to each other. Dividing 175 by 210 gives us five sixths again.');return;
 }
 fill(8,s?'We leave the first T where it is. Then we move the others left by one, two and three places.':'Here, Taylor sings the first, fourth, seventh and last songs. We only need to mark those four places.');
 let marks=[1,4,7,10],from=i=>110+136*i,to=i=>314+136*i;
 a.innerHTML=range(10).map(i=>`<div class="cell ${marks.includes(i+1)?'filled':''}" style="top:18px;left:${from(i)}px">${i+1}</div>`).join('');
 if(!s){
  a.insertAdjacentHTML('beforeend',marks.map(v=>label(from(v-1)-55,123,110,'T','var(--mint)','font-size:27px')).join('')+label(0,211,1444,'Each pattern represents 4! × 6! = 17,280 orders.','#ddd','font-size:29px'));
  calc(8,comb(10,4)+' = '+fraction('10!','4! × 6!')+' = <em>210 patterns</em>','Once we mark the four places, we can put the Taylor songs in them in 4! ways. We can fill the other six places in 6! ways. This works for any four places we pick.');
 }else{
  a.insertAdjacentHTML('beforeend',range(7).map(i=>`<div class="cell" style="top:194px;left:${to(i)}px">${i+1}</div>`).join(''));
  marks.forEach((v,j)=>{
   let x=from(v-1),z=to(v-j-1);
   a.insertAdjacentHTML('beforeend',`<div class="offset" style="left:${(x+z)/2}px;top:127px">${v} − ${j} = ${v-j}</div><div class="cell filled" style="top:194px;left:${z}px">${v-j}</div>`);
   let el=a.lastElementChild;
   if(anim&&el.animate&&!reduced.matches)el.animate([{transform:`translate(calc(-50% + ${x-z}px),-176px)`,opacity:0},{transform:'translate(-50%,0)',opacity:1}],{duration:690,delay:180*j,easing:'ease-out',fill:'backwards'})
  });
  calc(8,comb(7,4)+' = <em>35 separated patterns</em>','We took out one space between each pair of Ts, so we have seven places left. Pick any four of them and put the three spaces back. The Ts will always be apart.');
 }
}
add(9,`<p class="desc">Each time we shuffle, we check whether we hear two Taylor songs in a row anywhere in the list.</p><p class="more">The green line shows how often we’ve heard a pair so far. We can compare it with the dashed line at 83.33%, which is the answer we worked out earlier.</p>
<div class="simpanel"><div><div id="simlabel">CLASSROOM SIMULATION</div><div id="rate" class="big" style="margin-top:13px">83.49%</div><div id="simhits">8,349 hits in 10,000 trials</div><button id="runtest" class="mainbtn">${icon('play')}Run 10,000</button></div><div id="graph"></div></div>
<div class="caption spread" style="bottom:22px;border-top:1px solid #ffffff2d;padding-top:20px"><p class="explain">Expected hits &nbsp; <b>10,000 × 5/6 ≈ 8,333</b></p><p class="sub">Each run uses fresh shuffles, so the result can vary a little.</p></div>`);
function trials(){let hits=0,series=[];for(let i=1;i<=10000;i++){let q=mix(all);if(pairs(q).length>0)hits++;if(i%100===0)series.push(hits)}return series}
let runData=recorded.slice(),points=100,mode='Recorded run';
function graph(series,last,origin){
 const h=series[last-1],freq=h/last,vals=series.map((n,j)=>n/(j+1));
 $('#rate').textContent=freq.toFixed(2)+'%';$('#simhits').textContent=fmt(h)+' hits in '+fmt(last*100)+' trials';$('#simlabel').textContent=origin.toUpperCase();
 let lo=Math.min(80,Math.floor(Math.min(...vals))-1),hi=Math.max(87,Math.ceil(Math.max(...vals))+1);
 const x=j=>90+j*8.2,y=f=>282-(f-lo)/(hi-lo)*216;
 let data=vals.slice(0,last).map((f,j)=>[x(j+1),y(f)].join(',')).join(' ');
 $('#graph').innerHTML=`<svg viewBox="0 0 960 369" role="img" aria-label="Cumulative proportion of queues with a Taylor pair after each hundred shuffles. Observed ${freq.toFixed(2)} percent.">
 <g font-size="22" font-weight="600" fill="#eee"><path d="M90 21h40" stroke="#1ed760" stroke-width="5"/><text x="144" y="28">Observed</text><path d="M343 21h40" stroke="#bc9cff" stroke-width="4" stroke-dasharray="8 6"/><text x="396" y="28">Theory 83.33%</text></g>
 <g font-size="20" fill="#c7c7c7" text-anchor="end">${[lo,hi,(lo+hi)/2].map(f=>`<path d="M90 ${y(f)}H910" stroke="#ffffff25" stroke-width="1.5"/><text x="72" y="${y(f)+6}">${f}%</text>`).join('')}</g>
 <g font-size="20" fill="#c7c7c7" text-anchor="middle">${[0,25,50,75,100].map(j=>`<text x="${x(j)}" y="315">${fmt(j*100)}</text>`).join('')}<text x="500" y="359">Number of shuffles</text></g>
 <defs><linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#1ed760" stop-opacity=".33"/><stop offset="1" stop-color="#1ed760" stop-opacity=".015"/></linearGradient></defs>
 <polygon points="${x(1)},282 ${data} ${x(last)},282" fill="url(#shade)"/>
 <path d="M90 ${y(500/6)}H910" stroke="#c1aaff" stroke-dasharray="9 7" stroke-width="3"/>
 <polyline points="${data}" stroke="#27e677" stroke-width="4.5" fill="none" stroke-linejoin="round"/><circle cx="${x(last)}" cy="${y(freq)}" r="7.5" fill="#fff" stroke="#1ed760" stroke-width="3"/></svg>`
}
function finishRun(){cancelAnimationFrame(runId);runId=0;points=100;graph(runData,100,mode);$('#runtest').disabled=false;$('#runtest').innerHTML=icon('play')+'Run 10,000'}
$('#runtest').onclick=()=>{
 runData=trials();mode='Live result';let start=performance.now();$('#runtest').disabled=true;$('#runtest').textContent='Shuffling…';points=0;
 function tick(now){
 let next=Math.min(100,Math.max(1,Math.round((now-start)/25)));
 if(next>points){points=next;graph(runData,points,'Simulating')}
 if(next<100&&!reduced.matches)runId=requestAnimationFrame(tick);else finishRun()
 }runId=requestAnimationFrame(tick)
};
finishRun();
add(10,`<p class="desc">We’ll keep ten songs on the playlist. Try moving the slider from two Taylor songs up to six.</p><p class="more">With six Taylor songs, we only have four other songs to put between them. That leaves five gaps, so we’ll have to put two Taylor songs in the same gap.</p>
<div class="compare"><div>
 <div class="spread barlabel"><span>4 Taylor songs out of 10</span><strong class="green">83.33%</strong></div>
 <div class="barline"><div style="width:83.333333%"></div></div>
 <div class="sub" style="margin:10px 0 30px">175 of 210 position patterns contain a pair.</div>
 <div class="spread barlabel"><span id="howmany"></span><strong id="chance" style="color:var(--lav)"></strong></div>
 <div class="barline"><div id="changebar" style="background:var(--lav)"></div></div>
 <div id="compareDetail" class="sub" style="margin-top:10px"></div>
 <div class="slider"><span>0</span><input type="range" aria-label="Number of Taylor Swift tracks" id="how" min="0" max="10" step="1" value="2"><span>10</span><button id="resetSlider">Reset to 2 tracks</button></div>
</div><div class="summary"><h2>We’d let listeners choose.</h2><p class="sub">Go back to our original four Taylor songs. If we always keep them apart, we lose five out of every six possible orders.</p><p class="sub" style="margin-top:20px">Some of us would prefer that. Others might actually enjoy hearing two Taylor songs in a row.</p></div></div>
<div class="caption spread" style="border-top:1px solid #ffffff30;padding-top:23px;bottom:22px"><h2>Which would you pick?</h2><div class="row"><button class="choice" aria-pressed="false">Pure shuffle</button><button class="choice" aria-pressed="false">Separate T</button></div></div>`);
function compare(){
 let n=+$('#how').value,all=count(10,n),g=count(11-n,n),pr=(all-g)/all*100;
 $('#howmany').textContent=n+' Taylor song'+(n===1?'':'s')+' out of 10';
 $('#chance').textContent=Number(pr.toFixed(2))+'%';$('#changebar').style.width=pr+'%';
 $('#compareDetail').textContent=n===2?'In 9 of the 45 possible pairs of positions, the songs are next to each other.':n>5?(10-n)+' other track'+(n===9?'':'s')+' leave'+(n===9?'s':'')+' only '+(11-n)+' gap'+(n===10?'':'s')+'. A pair is certain.':(all-g)+' of '+all+' position patterns contain a pair.';
}
$('#how').oninput=compare;$('#resetSlider').onclick=()=>{$('#how').value=2;compare()};compare();
$$('#slide11 .choice').forEach(b=>b.onclick=()=>{$$('#slide11 .choice').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'))});


one(11,'h1').textContent='That is all';
add(11,`<p class="thanks">Thank you for listening.</p>
<div class="buildnotes">
<div><h3>HTML &amp; CSS</h3><strong><a href="https://github.com/Zenodeng/shuffle-ui" target="_blank" rel="noopener">Shuffle UI ↗</a> · Album cards</strong><p>We built the cards with Bootstrap’s open-source figure layout and original SVG record illustrations.</p></div>
<div><h3>JavaScript</h3><strong>Fisher–Yates shuffle</strong><p>We used Fisher–Yates to give every order an equal chance. Our Monte Carlo test ran 10,000 shuffles to see how often a Taylor pair came up.</p></div>
</div>`);
const shortcut=[['Space / →','Advance one step'],['←','Go back one step'],['↑ / ↓','Previous or next slide'],['1–9 / 0','Slides 1–9 / slide 10'],['Home / End','First or last slide'],['A / R','Play steps / restart slide'],['Q / N','Slide list / speaking order'],['F','Full screen'],['? / Esc','Show shortcuts / close panel']];
const totalSteps=p=>pages[p][2];
function stopAuto(){clearInterval(ticker);ticker=null;}
function autoSteps(){
 let {p,s}=current;if(totalSteps(p)===1)return;if(ticker){stopAuto();return}
 if(s===totalSteps(p)-1)go(p,0);
 ticker=setInterval(()=>{let n=current.s+1;go(p,n,true);if(n===totalSteps(p)-1)stopAuto()},4200);;
}
function reset(){
 stopAuto();let p=current.p;
 if(p===1)demo(initial);
 if(p===2)one(2,'.scan').click();
 if(p===3){five=['T1','J1','B1','W1','T2'];fiveView(true)}
 if(p===5){selected=[0,2,4,6];sequence=T.slice()}
 if(p===6){chosen=[0,2,4,6];ts=T.slice();others=O.slice();pending=null;refreshRule(true)}
 if(p===9){runData=recorded.slice();mode='Recorded run';finishRun()}
 if(p===10)$('#resetSlider').click();
 if(p===1||p===10)sections[p].querySelectorAll('.choice').forEach(b=>b.setAttribute('aria-pressed','false'));
 go(p,0)
}
function go(p,s=0,auto=false){
 if(p<0||p>=pages.length||s<0||s>=totalSteps(p))return;
 if(!auto)stopAuto();
 let prev=current.p,changed=prev!==p,animate=!isPrinting&&!changed;
 if(changed){
  if(document.activeElement?.matches('input,button,a'))document.activeElement.blur();
  clearInterval(scanner);if(prev===9&&runId)finishRun();
  if(p===2)scanStep(4);
  if(p===6&&prev===5){chosen=selected.slice();ts=sequence.slice();others=O.slice();pending=null;refreshRule(false)}
 }
 if(!$('#overlay').hidden)closePanel();
 current.last=current.s;current.p=p;current.s=s;
 sections.forEach((el,i)=>el.classList.toggle('active',i===p));
 $('#frame').dataset.slide=p+1;$('#frame').style.setProperty('--hue',pages[p][3]);
 $('#name').textContent=who[authors[p]];$('#role').textContent=jobs[authors[p]];
 $('#page').textContent=pad(p+1);$('#prev').disabled=p===0;$('#back').disabled=p===0&&s===0;$('#next').disabled=p===pages.length-1;$('#forward').disabled=p===pages.length-1;
 $('#advance').innerHTML=icon(p===pages.length-1?'replay':'play');
 let what=p===pages.length-1?'Restart presentation':s===totalSteps(p)-1?'Next slide':'Next step';
 $('#advance').title=what+' (Space)';$('#advance').setAttribute('aria-label',what);
 $$('#progress button').forEach((el,i)=>{el.style.setProperty('--pc',(i<p?100:i>p?0:100*(s+1)/totalSteps(p))+'%');el.setAttribute('aria-current',i===p)});
 ;
 if(p===4)block(s,animate);if(p===5)gaps(s,animate);if(p===7)complement(s);if(p===8)positions(s,animate);
 if(!isPrinting)$('#live').textContent='Slide '+(p+1)+'. '+pages[p][1]+' '+(totalSteps(p)>1?'Step '+(s+1)+'. '+one(p,'.desc').textContent:'');
}
function step(d){
 let {p,s}=current;
 if(d>0){if(s<totalSteps(p)-1)go(p,s+1);else if(p<pages.length-1)go(p+1)}
 else if(s>0)go(p,s-1);else if(p>0)go(p-1,totalSteps(p-1)-1)
}
function closePanel(){$('#overlay').hidden=true;$('#stage').inert=false;$('footer').inert=false;$('#advance').focus({preventScroll:true})}
function panel(type){
 if(!$('#overlay').hidden&&$('#overlay').dataset.kind===type){closePanel();return}
 stopAuto();let {p,s}=current;
 $('#overlay').dataset.kind=type;$('#overlay').hidden=false;$('#stage').inert=true;$('footer').inert=true;
 $('#drawerTitle').textContent=type==='queue'?'Slide list':type==='notes'?'Speaking order':'Keyboard shortcuts';
 let content=$('#drawerContent');
 if(type==='queue'){
  content.innerHTML=pages.map(([k,t],i)=>`<button data-jump="${i}" class="jump ${i===p?'on':''}"><b>${pad(i+1)}</b>${k}<span>${who[authors[i]]}</span></button>`).join('');
  content.querySelectorAll('button').forEach(el=>el.onclick=()=>go(+el.dataset.jump));
 }else if(type==='notes'){
  content.innerHTML=Array.from(new Set(authors),id=>{
   const start=authors.indexOf(id),end=authors.lastIndexOf(id),active=id===authors[p];
   return `<button class="jump speakerJump ${active?'on':''}" data-jump="${start}" ${active?'aria-current="true"':''}><b>${pad(start+1)}–${pad(end+1)}</b>${who[id]}<span>${jobs[id]}</span></button>`;
  }).join('');
  content.querySelectorAll('button').forEach(el=>el.onclick=()=>go(+el.dataset.jump));
 }else content.innerHTML=shortcut.map(([k,v])=>`<div class="key"><kbd>${k}</kbd><span>${v}</span></div>`).join('');
 $('aside').scrollTop=0;$('#close').focus({preventScroll:true})
}
$('#close').onclick=closePanel;$('#overlay').onclick=e=>{if(e.target===$('#overlay'))closePanel()};
$('#progress').innerHTML=pages.map(([k,t],i)=>`<button title="${i+1}. ${t}" aria-label="Slide ${i+1}. ${t}"></button>`).join('');
$$('#progress button').forEach((btn,i)=>btn.onclick=()=>go(i));
$('#advance').onclick=()=>current.p===pages.length-1?go(0):step(1);$('#forward').onclick=()=>step(1);$('#back').onclick=()=>step(-1);
$('#next').onclick=()=>go(current.p+1);$('#prev').onclick=()=>go(current.p-1);
$('#notes').onclick=()=>panel('notes');$('#list').onclick=()=>panel('queue');$('#help').onclick=()=>panel('help');
async function fullscreen(){
 let root=document.documentElement;
 try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)}
 catch{panel('help');$('#drawerContent').insertAdjacentHTML('afterbegin','<p class="cue">Open this HTML file in a browser and use its full-screen command.</p>')}
}
$('#full').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>{$('#full').innerHTML=icon(document.fullscreenElement?'exit':'full');size()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAuto()});
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;let k=e.key.toLowerCase();
 if(['n','q','?'].includes(k)){e.preventDefault();panel(k==='q'?'queue':k==='n'?'notes':'help');return}
 if(!$('#overlay').hidden){if(k==='escape')closePanel();return}
 if(e.target.matches('input')&&['arrowright','arrowleft','arrowup','arrowdown','home','end'].includes(k))return;
 if(e.repeat&&[' ','arrowright','arrowleft'].includes(k)){e.preventDefault();return}
 if(k==='arrowright'||k===' '||k==='pagedown')step(1);
 else if(k==='arrowleft'||k==='pageup')step(-1);
 else if(k==='arrowup')go(current.p-1);
 else if(k==='arrowdown')go(current.p+1);
 else if(k==='home')go(0);
 else if(k==='end')go(pages.length-1);
 else if(k==='r')reset();
 else if(k==='a')autoSteps();
 else if(k==='f')fullscreen();
 else if(/^[0-9]$/.test(k))go((+k||10)-1);
 else return;
 e.preventDefault();
});
let touch=null;
$('#stage').addEventListener('touchstart',e=>{touch=e.target.closest('button,input,a')||e.touches.length!==1?null:e.touches[0]},{passive:true});
$('#stage').addEventListener('touchend',e=>{if(!touch)return;let x=e.changedTouches[0].clientX-touch.clientX,y=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(x)>50&&Math.abs(x)>1.7*Math.abs(y))step(x<0?1:-1);touch=null},{passive:true});
addEventListener('beforeprint',()=>{
 if(isPrinting)return;
 isPrinting=true;let {p,s}=current;let copies=[];
 pages.forEach((spec,i)=>{
  go(i,spec[2]-1);
  let out=document.createElement('div');out.className='printPage';out.append(sections[i].cloneNode(true),$('footer').cloneNode(true));
  out.querySelector('footer').insertAdjacentHTML('beforeend','<h2>'+pad(i+1)+' / 12</h2>');out.querySelectorAll('button').forEach(b=>b.disabled=true);copies.push(out);
 });
 go(p,s);document.body.append(...copies);isPrinting=false;
});
addEventListener('afterprint',()=>$$('.printPage').forEach(el=>el.remove()));
go(0);


