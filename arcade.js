(()=>{
 'use strict';
 const $=s=>document.querySelector(s),shelf=$('#shelf'),box=$('#box'),body=$('#body');
 const params=new URLSearchParams(location.search),catalogue=window.arcadeGames;
 const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
 const storage='cloudy-arcade-stars-v1';
 let saved=new Set(),only=false,timer=0;
 try{saved=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))}catch{}
 function toast(msg){
  const t=$('#toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2100)
 }
 function show(title,contents,type=''){
  $('#heading').textContent=title;box.className=type;body.innerHTML=contents;
  if(!box.open)box.showModal()
 }
 box.addEventListener('close',()=>{body.querySelector('video')?.pause();body.replaceChildren()});
 $('.dismiss').onclick=()=>box.close();
 box.onclick=e=>{if(e.target===box)box.close()};
 function controls(g){
  const mobile=matchMedia('(pointer:coarse)').matches;
  show(g.name+' · 玩法说明',`<p class="tip">${g.tips}</p><div class="tabs"><button>${icon('keyboard')}键鼠</button><button>${icon('mobile')}触控</button></div><dl></dl><p class="note"></p>`);
  const tabs=body.querySelectorAll('.tabs button');
  function switchTo(k){
   tabs.forEach((e,i)=>e.setAttribute('aria-pressed',i===k));
   body.querySelector('dl').innerHTML=g.controls.map(row=>`<div><dt>${row[0]}</dt><dd>${row[k+1]}</dd></div>`).join('');
   body.querySelector('.note').textContent=k?'建议横屏。可在暂停菜单切换画质、全屏或场地。':'进入战场后首次点击或移动会锁定鼠标，按 V 切换。按 C 进入取景模式。'
  }
  tabs.forEach((e,i)=>e.onclick=()=>switchTo(i));switchTo(mobile?1:0)
 }
 async function share(g,active,edition){
  const url=new URL('./',location.href);url.searchParams.set('game',g.id);
  if(edition&&edition!==g.editions[0])url.searchParams.set('edition',edition.id);
  if(active!==g.cover)url.searchParams.set('sky',active);
  const data={title:g.name+' · '+g.subtitle,url:url.href};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
   try{await navigator.share(data);return}catch(e){if(e.name==='AbortError')return}
  }
  try{await navigator.clipboard.writeText(data.url);toast('试玩链接已复制')}
  catch{show('分享游戏','<p>复制下方链接，邀请朋友来玩。</p><input aria-label="试玩链接" readonly>');const c=body.querySelector('input');c.value=data.url;c.select()}
 }
 function create(g){
  const card=$('#entry').content.firstElementChild.cloneNode(true),get=s=>card.querySelector(s),weather=get('.weather');
  const path='./assets/'+g.id+'/',cover=get('.scene');
  const like=get('.like'),launch=get('.launch'),download=get('.download'),picker=get('.editions');
  const requested=params.get('game')===g.id;
  const editions=g.editions||[];
  let active=g.cover,edition=(requested&&editions.find(e=>e.id===params.get('edition')))||editions[0];
  card.id=g.id;card.setAttribute('aria-label',g.name+' · '+g.subtitle);
  get('.title').src=path+'title.svg';get('.title').alt=g.name;
  get('.genre').textContent=g.genre;get('.subtitle').textContent=g.subtitle;
  get('.intro').textContent=g.description;
  function updateLinks(){
   const folder=edition?.folder||g.id;
   const file='./games/'+folder+'/index.html';
   const i=g.weathers.findIndex(([key])=>key===active);
   launch.href=file+(i>=0&&active!==g.cover?'?weather='+i:'');
   download.href=file;download.download=folder+'.html';
   const name=g.name+(edition?' · '+edition.label:'');
   download.setAttribute('aria-label','下载单页 · '+name);
   launch.setAttribute('aria-label','开始游戏 · '+name);
   get('.size').textContent=edition?.material||edition?.size||g.size||'单页 H5';
  }
  if(picker&&editions.length>1){
   picker.hidden=false;
   for(const item of editions){
    const button=document.createElement('button'),size=document.createElement('small');
    button.textContent=item.label;size.textContent=item.size;button.append(size);
    button.setAttribute('aria-pressed',String(item===edition));
    button.onclick=()=>{
     edition=item;
     for(const option of picker.children)option.setAttribute('aria-pressed',String(option===button));
     updateLinks()
    };
    picker.append(button)
   }
  }
  get('.controls').onclick=()=>controls(g);
  get('.share').onclick=()=>share(g,active,edition);
  function star(){
   const is=saved.has(g.id);like.setAttribute('aria-pressed',is);like.title=is?'取消收藏':'收藏游戏';like.setAttribute('aria-label',like.title)
  }
  star();
  like.onclick=()=>{
   if(saved.has(g.id))saved.delete(g.id);else saved.add(g.id);
   let durable=true;try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{durable=false}
   star();toast(saved.has(g.id)?(durable?'已加入我的收藏':'已在当前页面收藏'):'已取消收藏');
   if(only)filter(only)
  };
  const options=g.weathers.map(([id,name],i)=>{
   const button=document.createElement('button');button.title='以'+name+'开场';button.setAttribute('aria-label',button.title);
   button.innerHTML=icon(id)+'<span>'+name+'</span>';button.onclick=()=>choose(i);weather.append(button);return button
  });
  function choose(i){
   active=g.weathers[i][0];card.dataset.weather=active;
   cover.src=path+active+'.webp';cover.alt=g.weathers[i][1]+'的港区，蓝金机甲持剑迎战白翼天衡';
   options.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));
   updateLinks()
  }
  const selected=g.weathers.findIndex(([key])=>requested&&key===params.get('sky'));
  choose(selected<0?g.weathers.findIndex(([key])=>key===g.cover):selected);
  for(const [id,name,desc] of g.clips){
   const btn=document.createElement('button');btn.className='clip';
   btn.innerHTML=`<img src="${path+id}.webp" alt="" loading="lazy"><i>${icon('play')}</i><span>${name}</span>`;
   btn.onclick=()=>{
    show(name,`<video controls playsinline preload="auto" poster="${path+id}.webp" src="${path+id}.mp4" aria-label="${desc}"></video><p>${desc}</p>`,'cinema');
    body.querySelector('video').play().catch(()=>{})
   };
   get('.clips').append(btn)
  }
  return card
 }
 for(const g of catalogue)shelf.append(create(g));
 function filter(f){
  only=f;let count=0;
  for(const el of shelf.children){el.hidden=f&&!saved.has(el.id);if(!el.hidden)count++}
  $('#empty').hidden=count>0;$('#favorites').setAttribute('aria-pressed',f);$('#library').setAttribute('aria-pressed',!f)
 }
 $('#library').onclick=$('#all').onclick=()=>filter(false);
 $('#favorites').onclick=()=>filter(true);
 $('#about').onclick=()=>show('关于 Cloudy 游戏厅',`<p>这里收录我做的单页 H5 游戏。选择版本后，可以直接开始游戏，也可以把选中的版本保存为 HTML 离线打开。</p><p>《潮刃》用 Three.js 实时绘制，需支持 WebGL 2。手机建议横屏。收藏仅保存在当前浏览器。</p><p>原版使用 <a href="https://polyhaven.com/" target="_blank" rel="noopener">Poly Haven</a> 的 CC0 材质。轻量版用代码生成材质、环境光和音效。两版都有两张地图、四种天气和完整战斗。封面和实机片段取自原版。</p>`);
 if(params.get('game')&&catalogue.length>1)document.getElementById(params.get('game'))?.scrollIntoView()
})();
