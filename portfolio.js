const list=[
['东坡风物志','6',1,'黄州游历 · 诗词探索','跟随苏轼走过黄州的六处风景，在江月、竹影和疏雨之间，拾回散落的诗句。','大学生创新训练项目。我参与了诗词意象收集与补全模块的设计，把诗文里的人物、器物和景物放回它们所在的地方。','su'],
['咔哒！胶囊城','0',1,'3D 建筑 · 空间解谜','从一枚胶囊开始，拼起一座塔，再走进住户各自的生活。','从建筑拼装到圆窗漏水、公共电力与夜间风暴，探索空间，和住户交谈，解决塔里的小麻烦。五段可独立进入，推荐使用电脑和鼠标。','capsule'],
['身体探险小队','2',1,'儿童交互 · 术前陪伴','乘上小潜艇去身体里探险，和动物伙伴一起认识陌生的医院。','从角色创建到森林医院，和灰灰一起了解术前准备，在旅途中收集贴纸、装饰树屋。网页游戏是整个陪伴体验中的平板探索部分。','body',1],
['定味','11',1,'二十四节气 · 模拟烹饪','翻开节气食谱，从立春的一张春饼出发，跟着时令走过四季。','团队游戏项目。沿着立春、芒种、立秋与立冬的线索，在不同地域寻找食材，体验当地的烹饪和饮食习俗。','dw',0],
['爪岛','cover6',2,'校园宠物 · 移动应用','在校园里遇见一只猫，给它留下一条新的生活记录。','把校园动物的日常观察、记录与互动放在同一个应用里。通过界面与交互原型，探索人与校园流浪动物的双向陪伴。','',6],
['听宙','cover7',2,'拟态音响 · AI 与全息投影','如果声音也有自己的形态，它会怎样回应人的动作和情绪？','将声音、拟态形象与全息投影结合，探索一台音响如何通过可见的反馈与使用者互动。下方收录产品展板和设计手册。','',7],
['仪式与品味','cake',2,'交互展板 · 数据可视化','从祝寿宴到社交平台，看看一块西式蛋糕如何走进中国人的日常。','通过时间线、地图与图表，了解西式蛋糕在中国的仪式建构与品味变迁。','https://catcraftneko.github.io/yishi-yu-pinwei/'],
['壁影和鸣','cover4',3,'敦煌文化 · TouchDesigner × UE','让壁画从静止的墙面走进可以回应观众的数字空间。','以敦煌壁画为视觉线索，结合 TouchDesigner 和虚幻引擎，尝试让观众的参与改变空间中的光影与声响。','',4],
['声屿漫时','cover5',3,'声景交互 · 校园车站','等车的几分钟，也可以成为校园里一段让人放松的声音体验。','从校园候车环境出发，将声景、空间和数字交互放在一起，探索短暂停留时的休息与陪伴。','',5],
['见','cover2',4,'AIGC · 影像短片','从一张面孔、一段记忆，进入生成式影像的世界。','以 AI 生成影像串联人物、环境与叙事。下方为完整短片。','',2],
['Alice in Wonderland','cover3',4,'3D 建模 · 渲染动画','从水面远望，进入一场色彩斑斓的茶会。','以爱丽丝梦境为灵感，通过三维建模、材质与灯光搭建幻想场景。','',3]
]
const cats=['全部','游戏','交互与产品','空间与装置','影像与动画'],pad=i=>String(i).padStart(2,'0'),$=s=>document.getElementById(s)
let n=0,current=0,mediaURL,boards=[],pos=0,seq=0
function show(i){n=(i+list.length)%list.length;let [t,p,a,b,c]=list[n];hero.className=p=='cake'?'cake':'';hero.style.setProperty('--art','url('+p+'.webp)');hero.style.background=n==6?'#87443b':'#322930';intro.innerHTML='<small>SELECTED WORK　 /　'+pad(n+1)+'　 ·　'+cats[a]+'</small><h1>'+t+'</h1><p>'+c+'</p><button class="pill" onclick="detail(n)">查看作品　↗</button>';num.textContent=pad(n+1)+' / '+pad(list.length)}
function render(k=0){current=k;$('filter').innerHTML=cats.map((a,i)=>i&&!list.some(x=>x[2]==i)?'':'<button class="'+(i==k?'on':'')+'" onclick="render('+i+')">'+a+'</button>').join('');$('works').querySelector('small').textContent=' / '+pad(list.filter(v=>!k||v[2]==k).length);grid.innerHTML=list.map(([t,p,a,b],i)=>k&&a!=k?'':'<article><button onclick="detail('+i+')"><figure style="'+(i==6?'background:#ecc9bc':'')+'"><img loading="lazy" style="'+(i==6?'object-fit:contain':'')+'" src="'+p+'.webp" alt=""><span>'+cats[a]+'</span></figure><h3><b>↗</b><span class="num">'+pad(i+1)+'</span>'+t+'</h3><p>'+b+'</p></button></article>').join('')}
function level(k,t){return '<a class="level" href="play.html?g='+k+'">'+t+'<b>进入 →</b></a>'}
async function detail(i){let [t,p,a,b,c,d,k,m]=list[i],turn=++seq;nameplate.textContent=t;inside.innerHTML='<small>'+b+'</small><p>'+d+'</p>';modal.showModal();modal.scrollTop=0
if(k=='capsule')inside.innerHTML+=['序章　建造中银胶囊塔','第一关　走进胶囊城','第二关　圆窗在漏水','第三关　公共电力','第四关　夜里的风'].map((x,j)=>level('c'+j,x)).join('')
else if(k){let external=k.startsWith('https');inside.innerHTML+='<div class="banner"><a class="pill" '+(external?'target="_blank" rel="noopener"':'')+' href="'+(external?k:(k=='body'?'play.html?g=body':k=='dw'?'dingwei/':'dongpo/'))+'">'+(external?'打开原展板 ↗':'开始游戏 →')+'</a>'+(m!=null?'<a href="#film" onclick="event.preventDefault();document.getElementById(\'film\').scrollIntoView({block:\'center\'})">观看演示 ↓</a>':'')+'</div>'+(m==null?'<img style="'+(external?'object-fit:contain':'')+'" src="'+p+'.webp">':'')}
if(m==null)return
const meta=await(await fetch('m'+m+'.json')).json();if(seq!=turn)return
boards=meta.boards;inside.innerHTML+='<h3>'+(a==4?'作品放映':'项目演示')+'　<small>'+['06:30','10:00','05:11','02:24','04:39','02:55','00:43','02:38'][m]+'</small>'+'</h3><video id="film" controls playsinline preload="none" poster="'+p+'.webp"></video><div id="loadFilm" class="note"></div>'+(boards.length?'<h3>设计展板　<small>点击放大</small></h3><div class="boards">'+boards.map((s,j)=>'<button onclick="zoom('+j+')"><img loading="lazy" src="'+s+'" alt="展板 '+(j+1)+'"><br>'+pad(j+1)+'　↗</button>').join('')+'</div>':'')
let vid=$('film');vid.setAttribute('aria-label',t+'视频');if(meta.parts.length==1)vid.src=meta.parts[0];else{let load=$('loadFilm');vid.controls=false;load.style.marginTop='12px';vid.style.cursor='pointer';vid.onclick=()=>{if(!vid.controls)load.querySelector('button')?.click()};load.innerHTML='<button class="pill">播放完整视频 ▶</button>';load.querySelector('button').onclick=async()=>{load.textContent='视频加载中…';try{let blobs=await Promise.all(meta.parts.map(async x=>{let r=await fetch(x);if(!r.ok)throw Error();return r.blob()}));if(seq!=turn)return;mediaURL=URL.createObjectURL(new Blob(blobs,{type:'video/mp4'}));vid.src=mediaURL;vid.controls=true;vid.onclick=null;load.textContent='';vid.play().catch(()=>{})}catch{load.textContent='加载失败，请关闭作品后重新打开。'}}}}
modal.onclose=()=>{seq++;inside.innerHTML='';if(mediaURL)URL.revokeObjectURL(mediaURL);mediaURL=null}
function zoom(j){pos=(j+boards.length)%boards.length;view.innerHTML='<nav><button onclick="zoom(pos-1)">← 上一张</button>'+pad(pos+1)+' / '+pad(boards.length)+'<button onclick="zoom(pos+1)">下一张 →</button><button onclick="view.close()">关闭 ×</button></nav><img alt="点击切换原图大小" onclick="this.classList.toggle(\'big\')" src="'+boards[pos]+'">';if(!view.open)view.showModal();view.scrollTo(0,0)}
view.onkeydown=e=>{if(e.key=='ArrowLeft')zoom(pos-1);if(e.key=='ArrowRight')zoom(pos+1)}
function about(){nameplate.textContent='关于我';inside.innerHTML='<small>GAME DESIGN　 /　INTERACTION　 /　MOVING IMAGE</small><p>我喜欢把生活中熟悉的事做成可以亲手体验的作品。比如在厨房里翻一张春饼，在江边寻找一句诗，或者陪一个有点害怕的小朋友走进医院。</p><p>这里收录了我的个人创作与团队项目。我关注玩法策划、空间叙事、界面与交互设计，也用 Unity、Three.js 和 AI 编程工具把想法做成可玩的原型。</p>';modal.showModal()}
show(0);render()





