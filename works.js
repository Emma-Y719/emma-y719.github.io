const notion = 'https://emmay719.notion.site/'
const github = 'https://github.com/Emma-Y719/'
// 每行依次填写分类、标题、简介和链接。新增作品时复制一行即可。
const projects = [
  ['设计研究', 'Liquid Glass', '从透镜、光影到触摸反馈，拆解一块界面里的玻璃质感。', notion+'3a2417f3a9d6804fb11ddf5f621eb92a'],
  ['Java', '简易版抖音', '字节第五届青训营项目，查看团队项目代码。', github+'douyin-simple'],
  ['JavaScript', '算法与手写题', '用 JavaScript 整理经典算法题和手写实现。', github+'algorithm'],
]
const craft = [
  ['种子纸 × 隶书','可以发芽的古风日历','把日历插进开槽的原木底座。日子翻过去，泡过水的纸还能长出新芽。',notion+'3cb417f3a9d680a9a6bfc1a67eec70e7'],
  ['贴纸 × 磨砂软壳','自制耳机壳','把喜欢的贴纸藏进磨砂软壳，图案透出来，手里摸到的仍是柔软的磨砂面。',notion+'3cb417f3a9d6800d94eadf284f1e27ab'],
]
function show(id, items){
  for (const [tag,title,description,url] of items){
    const card=document.createElement('a')
    card.href=url
    for (const [type,value] of [['small',tag],['h3',title],['p',description],['strong',url.startsWith(notion)?'在 Notion 阅读 ↗':url.startsWith(github)?'查看代码 ↗':'查看作品 ↗']]){
      const el=document.createElement(type)
      el.textContent=value
      card.append(el)
    }
    document.getElementById(id).append(card)
  }
}
show('projects',projects)
show('craft',craft)
const toggle=document.querySelector('button')
toggle.onclick=()=>{
  const dark=document.body.classList.toggle('night')
  toggle.setAttribute('aria-pressed',String(dark))
  toggle.textContent=dark?'☀　切换日景':'☾　切换夜景'
}
