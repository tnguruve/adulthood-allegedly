const live=location.protocol === 'https:' ? new URL('./', location.href).href.replace(/\/$/, '') : 'https://adulthood-allegedly.classydish.chatgpt.site',by=id=>document.getElementById(id),dlg=by('episode'),all=(q)=>[...document.querySelectorAll(q)],months='January February March April May June July August September October November December'.split(' '),num=i=>String(i).padStart(2,'0');
const heart='<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M12 21S2 14.7 2 8.2c0-5 6-7.1 10-2.4 4-4.7 10-2.6 10 2.4C22 14.7 12 21 12 21Z"/></svg>';
const colours={'AI':'#c1f5d9',Business:'#c1f5d9',Career:'#f1ced3',Faith:'#eee0ff',Home:'#f3dcbc',Friends:'#f9d9bc',Identity:'#efdee2',Money:'#e2e8c5',Habits:'#dceae3',Love:'#ffd6dd'};
const $new=(t,text,cl='')=>{let a=document.createElement(t);a.className=cl;if(text!=null)a.textContent=text;return a};
let saved=new Set,only=false,visible=[],order=[],idx=0,toastTimer;
try{saved=new Set(JSON.parse(localStorage.getItem('aa-hearts-v1')||'[]'))}catch{}
function toast(s){clearTimeout(toastTimer);by('toast').textContent=s;by('toast').hidden=false;toastTimer=setTimeout(()=>by('toast').hidden=true,2700)}
async function copy(s,txt){try{await navigator.clipboard.writeText(s);toast(txt)}catch{window.prompt('Copy this value',s)}}
by('share').onclick=()=>copy(live+'/#'+section(),'Public board link copied');
function section(){return ['brand','research','inspo'].includes(location.hash.slice(1))?location.hash.slice(1):'ideas'}
function navigate(){let which=section();for(let s of ['ideas','brand','research','inspo'])by(s).hidden=s!==which;
all('.links a').forEach(a=>a.getAttribute('href')==='#'+which?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(dlg.open)dlg.close();window.scrollTo(0,0)}
window.onhashchange=navigate;
function addTopics(){let last=by('topic').value;by('topic').length=1;for(let t of [...new Set(rows.map(r=>r.topic))].sort())by('topic').add(new Option(t,t));by('topic').value=last}
addTopics();months.forEach((m,i)=>by('month').add(new Option(m,num(i+1))));
function makeTag(t){let c=$new('span',t,'tag');c.style.setProperty('--bg',colours[t]||'#f5dce3');return c}
function savedButton(r){let b=$new('button',null,'heart');b.innerHTML=heart;let update=()=>{b.setAttribute('aria-pressed',saved.has(r.i));b.setAttribute('aria-label',(saved.has(r.i)?'Unsave ':'Save ')+r.title)};update();b.onclick=()=>{saved.has(r.i)?saved.delete(r.i):saved.add(r.i);try{localStorage.setItem('aa-hearts-v1',JSON.stringify([...saved]))}catch{toast('Saved for this visit only')}update();if(only)render();else savedCount()};return b}
function savedCount(){by('fav').innerHTML=heart+' Saved'+(saved.size?' ('+saved.size+')':'');by('fav').setAttribute('aria-pressed',only)}
const fold=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function render(){let q=fold(by('q').value),t=by('topic').value,m=by('month').value;
visible=rows.filter(r=>(!q||q.split(' ').every(w=>fold([r.i,r.title,r.hook,r.topic,r.thumb,...r.points,r.shot,r.script||'',r.draft||''].join(' ')).includes(w)))&&(!t||r.topic===t)&&(!m||r.m===m||m==='notes'&&(r.note||r.draft))&&(!only||saved.has(r.i)));
by('count').textContent=visible.length+' / '+rows.length;by('cards').replaceChildren();by('empty').hidden=!!visible.length;savedCount();
for(let r of visible){let c=$new('article',null,'card'),meta=$new('div',null,'meta'),title=$new('h2'),open=$new('button',r.title),bt=$new('div',null,'bottom');
meta.append($new('span',r.ref),makeTag(r.topic),savedButton(r));title.append(open);open.onclick=()=>detail(r,visible);bt.append($new('span',r.date,'label'),$new('span',r.cta,'more'));c.append(meta,title,$new('p',r.hook,'hook'),bt);by('cards').append(c)}}
by('q').oninput=by('month').onchange=by('topic').onchange=render;by('fav').onclick=()=>{only=!only;render()};by('all').onclick=by('reset').onclick=()=>{by('q').value=by('month').value=by('topic').value='';only=false;render()};
for(let k of ['grid','list'])by(k).onclick=()=>{by('cards').classList.toggle('list',k==='list');for(let j of ['grid','list'])by(j).setAttribute('aria-pressed',j===k)};
function detail(r,arr){if(!r)return;order=arr;idx=order.indexOf(r);by('prev').disabled=idx<1;by('next').disabled=idx>=order.length-1;by('pos').textContent=r.ref+'  /  '+r.date;
let box=by('inside');box.replaceChildren(makeTag(r.topic),$new('h2',r.title));
function block(title,txt,cl){let section=$new('div',null,'section');section.append($new('span',title,'kicker'));if(txt)section.append($new('p',txt,cl));box.append(section);return section}
if(r.hook)block('Opening line',r.hook,'big');
if(r.points.length){let list=$new('ol');for(let line of r.points)list.append($new('li',line));block('Talking points').append(list)}
if(r.shot)block('How to film it',r.shot);if(r.thumb)block('Thumbnail copy',r.thumb);

if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
by('prev').onclick=()=>detail(order[idx-1],order);by('next').onclick=()=>detail(order[idx+1],order);by('close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left||e.target===dlg&&e.clientX>dlg.getBoundingClientRect().right)dlg.close()};
function jump(n){let base=rows.filter(r=>typeof r.i==='number');detail(base.find(x=>x.i===n),base)}
all('[data-ep]').forEach(b=>b.onclick=()=>jump(+b.dataset.ep));
for(let [name,hex,dark] of [['Cream','#FFF9F0'],['Burgundy','#78061F',true],['Blush','#EDC6C9'],['Dusty rose','#CB7288'],['Mint','#51FAAA']]){
let b=$new('button');b.style.setProperty('--paint',hex);b.style.setProperty('--type',dark?'#fff9f0':'#320412');b.append($new('strong',name),$new('span',hex+''));b.onclick=()=>copy(hex,hex+' copied');by('swatches').append(b)}
let studies=[
['Michelle Choi','The returning diary','The Living Alone Diaries title leaves room for a new story each time. Follow one apartment search from the wish list through a rent test and the first night’s costs.',4,'nzxjaY2kWnM'],
['Tam Kaur','One payoff early','Her first lesson starts at 0:44. Open with one deadline you’re dropping, then tell the story of who put it on your calendar.',2,'SiR4gnrY8IY'],
['Adrienne Hill','A scene between ideas','An evening with a friend at 8:35 comes before a reflection on changing friendships. Show the awkward first five minutes of an outing before offering advice.',5,'sEL0nV_NPBk'],
['Life Of Riza','Three shots, one choice','Study the sequence at 0:56. Film the desk from across the room, a close-up of the lease quote, then the look on your face as you read the total.',67,'j4aoo1qbGoE'],
['Her Quiet Hope','A specific faith question','The title gives a name to feeling unseen while waiting. Begin with the moment someone at church asks for an update and you have the same answer as last month.',7,'oCVndsDViRU'],
['Anita Fabiola','A common thread','Her twenties guide brings identity, friendship and heartbreak into one conversation. Ask three women the same question and cut between their answers by theme.',81,'GVyeNOTXlNo']];
for(let [name,title,body,n,id] of studies){let c=$new('article',null,'tile'),b=$new('button','See episode '+num(n)+' →'),a=$new('a','Watch '+name);b.onclick=()=>jump(n);a.href='https://www.youtube.com/watch?v='+id;a.target='_blank';a.rel='noopener';c.append($new('span',name,'kicker'),$new('h2',title),$new('p',body),a,b);by('studies').append(c)}
let looks=[['Blush & lilies','A satin ribbon and lilies frame a personal essay or a quiet faith story.','top'],['Burgundy silk','Burgundy silk and cream type for a founder story with a surprising number.','center'],['Desk in sunlight','A sunlit desk, coffee and flowers for a practical AI demonstration.','bottom']];
looks.forEach(([name,line,y],i)=>{let b=$new('button',name,'pill');b.onclick=()=>{all('#looks button').forEach(x=>x.setAttribute('aria-pressed',x===b));by('concept').style.objectPosition='center '+y;by('concept').alt=name+' banner concept';by('looktext').textContent=line};by('looks').append(b);if(!i)b.click()});
navigate();render();
