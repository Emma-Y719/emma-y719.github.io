// 各栏前四项在首页展示。图片放在 covers/，最后一项可填写作品链接。
const groups = [
  {id:'wallpapers', title:'魔法之窗', label:'壁纸', en:'Wallpapers', items:[
    ['lake','花火许愿 · 湖光夜色','在湖畔夜空写下心愿，看烟花和倒影一起绽放。','HTML 互动壁纸'],
    ['pond','锦池 · 游光','在晴池与月池之间切换，轻点水面，锦鲤就会游过来吃食。','WebGL 互动壁纸'],
    ['spark','花火夜 · 星光手写','把指尖划过的轨迹变成星光，给夜空留下一行发亮的字。','HTML 互动壁纸']
  ]},
  {id:'games', title:'魔法实验室', label:'小游戏', en:'Games', items:[
    ['brew','魔药三消 · 夜间药铺','从玻璃瓶里挑选材料，凑齐三件同类材料，熬成配方里的魔药。','Cocos Creator · 开发中'],
    ['daily','魔药三消 · 每日挑战','六种药水按日期轮换。每天打开药铺，看看今天要熬哪一瓶。','玩法预览 · 开发中'],
    ['collection','魔药三消 · 珍藏瓶','完成挑战就能为药水加星，集齐三颗星，解锁新的珍藏瓶。','收藏设计 · 开发中']
  ]},
  {id:'craft', title:'造物工坊', label:'手作', en:'Handmade', items:[
    ['calendar','可以发芽的古风日历','在种子纸上手写隶书，插进原木底座。翻过的日子，还能长出新芽。','种子纸 × 隶书','https://emmay719.notion.site/3cb417f3a9d680a9a6bfc1a67eec70e7'],
    ['case','自制耳机壳','把贴纸藏在磨砂软壳里面，透出喜欢的图案，也保留柔软的手感。','贴纸 × 磨砂软壳','https://emmay719.notion.site/3cb417f3a9d6800d94eadf284f1e27ab']
  ]}
]
const main = document.querySelector('main')
const page = document.body.dataset.page
const home = page === 'index'
const dialog = document.querySelector('dialog')
const icons = [
  '<path fill="#ffda75" d="M20 3Q22 18 37 20Q22 22 20 37Q18 22 3 20Q18 18 20 3Z"/>',
  '<rect x="4" y="6" width="32" height="23" rx="5" fill="#fff9e8"/><path d="M20 30v5m-7 0h14M6 24l8-8 6 6 5-5 9 8"/><circle cx="26" cy="12" r="2" fill="#ffda75"/>',
  '<path d="M15 5h10v11l9 15q2 5-5 5H11q-7 0-5-5l9-15Z" fill="#fff9e8"/><path d="M12 5h16M11 23q6-3 10 0t7 0l6 9q0 4-5 4H11q-7 0-5-5Z" fill="#ffda75"/>',
  '<path fill="#fff9e8" d="M3 8q9-3 17 2 8-5 17-2v24q-9-3-17 2-8-5-17-2ZM20 10v24"/><path d="M9 14l5 1m-5 5 5 1m12-6 5-1m-5 7 5-1"/>'
]
const icon = i => '<svg aria-hidden="true" viewBox="0 0 40 40">'+icons[i]+'</svg>'
const wave = '<svg class="wave" viewBox="0 0 180 16" aria-hidden="true"><path d="M4 11Q25 -3 53 7T108 8T151 6L176 10"/></svg>'
if(home){
  main.innerHTML = `<section class="hero">
    <div><h1>Made by<br>Emma</h1>${wave}<p>写代码，也做手工。</p>
    <a href="#wallpapers" aria-label="向下浏览作品">↓</a></div>
    <img src="journal-640.webp" srcset="journal-640.webp 640w, journal-1080.webp 1080w" sizes="(max-width:690px) 40vw, (min-width:1320px) 486px, 37vw" fetchpriority="high" width="1080" height="1080" alt="星星巫师帽与翻开的魔法书">
    <aside>${['首页',...groups.map(g=>g.label)].map((s,i)=>`<a href="#${i?groups[i-1].id:'top'}" aria-label="${s}">${icon(i)}</a>`).join('')}</aside>
  </section>`
}
function show(item){
  const [id,title,desc,tag,url] = item
  const img = dialog.querySelector('img')
  img.src = 'covers/'+id+'.jpg'
  img.alt = title
  dialog.querySelector('#caption').innerHTML = `<small>${tag}</small><h2 id="detail">${title}</h2><p>${desc}</p>${url?'<a class="pill" href="'+url+'">查看作品原文 ↗</a>':''}`
  dialog.showModal()
}
dialog.onclick = e => { if(e.target===dialog) dialog.close() }
groups.forEach(({id,title,label,en,items},i)=>{
  if(!home && page!==id) return
  const section = document.createElement('section')
  section.id = id
  section.className = home?'chapter':'archive'
  const list = home?items.slice(0,4):items
  const heading = home?'h2':'h1'
  section.innerHTML = `<div class="intro">
    <span class="number">0${i+1} ${icon(i+1)}</span>
    <${heading}>${title}</${heading}>${wave}
    <p>${label} · ${en}</p>
    <a class="pill" href="${home?id+'.html':'index.html#'+id}">${home?'浏览所有　↗':'←　返回首页'}</a>
    </div><div class="gallery">
    <div class="track" role="group" aria-label="${label}作品"></div>
    ${home?`<div class="controls"><button aria-label="上一张${label}">←</button><output aria-live="polite"></output><button aria-label="下一张${label}">→</button></div>`:''}</div>`
  main.append(section)
  const track = section.querySelector('.track')
  list.forEach(item=>{
    const [key,name,desc,tag] = item
    const card = document.createElement('button')
    card.className = 'card '+key
    card.innerHTML = `<span class="cover"><img draggable="false" loading="lazy" src="covers/${key}.webp" alt=""></span><span class="info"><small>${tag}</small><strong>${name}</strong><span>${desc}</span></span>`
    card.onclick = ()=>show(item)
    track.append(card)
  })
  if(home) carousel(section,track)
})
if(home) main.insertAdjacentHTML('beforeend','<section id="about"><h2>关于我 ✦</h2><p>你好，我是 Emma，学了八年建筑的程序员。喜欢在屏幕上造风景，也喜欢用纸、木头和身边的小东西做手工。</p></section>')
function carousel(section,track){
  const controls = section.querySelector('.controls')
  const [prev,next] = controls.querySelectorAll('button')
  const cards = [...track.children]
  if(cards.length<2){controls.hidden=true;return}
  const step = ()=>cards[1].offsetLeft-cards[0].offsetLeft
  function position(i){return Math.min(i*step(),track.scrollWidth-track.clientWidth-7)}
  function index(){
    return cards.reduce((best,card,i)=>Math.abs(track.scrollLeft-position(i))<Math.abs(track.scrollLeft-position(best))?i:best,0)
  }
  function go(i){track.scrollTo({left:position((i+cards.length)%cards.length)})}
  function update(){controls.querySelector('output').textContent = (index()+1)+' / '+cards.length}
  prev.onclick = ()=>go(index()-1)
  next.onclick = ()=>go(index()+1)
  track.onscroll = update
  new ResizeObserver(update).observe(track)
  track.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      const i=(cards.indexOf(e.target)+(e.key==='ArrowLeft'?-1:1)+cards.length)%cards.length
      cards[i].focus({preventScroll:true})
      go(i)
    }
  }
  // 触屏交给原生滚动，鼠标拖动松开后吸附到相邻作品。
  let start,dragged=false
  track.onpointerdown=e=>{
    dragged=false
    if(e.pointerType==='mouse' && e.button===0) start={x:e.clientX,left:track.scrollLeft,i:index()}
  }
  track.onpointermove=e=>{
    if(!start || !(e.buttons&1))return
    const dx=start.x-e.clientX
    if(Math.abs(dx)>6 && !dragged){
      dragged=true
      track.setPointerCapture(e.pointerId)
      track.classList.add('drag')
    }
    if(dragged) track.scrollLeft=start.left+dx
  }
  track.onpointerup=track.onpointercancel=e=>{
    if(start && dragged){
      track.classList.remove('drag')
      const dx=start.x-e.clientX
      go(Math.abs(dx)>35?start.i+Math.sign(dx):start.i)
    }
    start=null
  }
  track.addEventListener('click',e=>{if(dragged && e.detail){e.stopPropagation();dragged=false}},true)
  update()
}
