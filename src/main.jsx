import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Mail, MapPin, Phone, Layers3, Network, ChartNoAxesCombined, Sparkles, Play, X, Copy } from 'lucide-react'
import './styles.css'

const asset = path => `${import.meta.env.BASE_URL}${path}`

const projects = [
  { no:'01', title:'市政道路全周期设计', meta:'方案研究 / 可行性研究 / 施工图 / 施工配合', text:'担任多项市政工程实际负责人，统筹道路专业设计与桥梁、管线、电气、景观等上下游专业协同。', cls:'road' },
  { no:'02', title:'沥青路面抗滑性能研究', meta:'离散元仿真 / 材料试验 / 机理研究', text:'围绕路面抗滑、旧路纹理重塑与胎路耦合摩擦开展研究，参与国家自然科学基金及省级科技项目。', cls:'texture' },
  { no:'03', title:'道路病害数据化调研', meta:'数据采集 / 病害识别 / 统计分析', text:'带队完成高速公路路况调研，将检测车数据与实际病害逐段比对，建立可用于工程决策的数据基础。', cls:'scan' }
]

const strengths = [
  [Layers3,'全周期工程思维','理解从前期策划、设计到施工配合的完整链路，以落地结果校验方案。'],
  [Network,'跨专业协同能力','协调道路、桥梁、管线、电气与景观等专业，识别接口并推动闭环。'],
  [ChartNoAxesCombined,'工程数据分析','具备检测数据处理、试验分析、PFC 离散元仿真与可视化能力。'],
  [Sparkles,'AI 与数字化工具','将 AI、BIM 与自动化工具用于信息整理、方案协作和实施提效。']
]

const portfolioItems = [
  { id:'01', title:'市政道路设计', type:'ROAD DESIGN', color:'#d9e7ef', image:null },
  { id:'02', title:'数字建造实施', type:'DIGITAL DELIVERY', color:'#9bd7f2', image:null },
  { id:'03', title:'桥梁工程协同', type:'BRIDGE ENGINEERING', color:'#dce8c2', image:null },
  { id:'04', title:'BIM 模型应用', type:'BIM APPLICATION', color:'#b9c9f2', image:null },
  { id:'05', title:'路况数据分析', type:'DATA ANALYSIS', color:'#e8d5b7', image:null },
  { id:'06', title:'工程咨询实践', type:'CONSULTING', color:'#d6d1eb', image:null },
  { id:'07', title:'科研项目成果', type:'RESEARCH', color:'#b9ddd3', image:null },
  { id:'08', title:'施工协同管理', type:'COORDINATION', color:'#efd3bd', image:null },
  { id:'09', title:'数字化工作流', type:'WORKFLOW', color:'#bfcfdd', image:null },
  { id:'10', title:'更多项目', type:'MORE WORK', color:'#d9e2c5', image:null },
]

const videoItems = [
  { id:'01', title:'智慧楼宇', type:'SMART BUILDING', poster:asset('portfolio/poster-01.png'), src:asset('portfolio/video-01.mp4') },
  { id:'02', title:'智慧管廊', type:'SMART UTILITY TUNNEL', poster:asset('portfolio/poster-02.jpg'), src:asset('portfolio/video-02.mp4') },
  { id:'03', title:'AI方案编制', type:'AI SOLUTION DESIGN', poster:asset('portfolio/poster-03.png'), src:asset('portfolio/video-03.mp4') },
]

function Header(){
  const [scrolled,setScrolled]=useState(false)
  useEffect(()=>{const f=()=>setScrolled(scrollY>40); addEventListener('scroll',f); return()=>removeEventListener('scroll',f)},[])
  return <header className={scrolled?'scrolled':''}><a className="brand" href="#top"><b>林晓杰</b><span>ENGINEER PORTFOLIO</span></a><nav><a href="#about">个人经历</a><a href="#work">精选项目</a><a href="#strengths">个人优势</a></nav><a className="nav-contact" href="#contact">联系我</a></header>
}

function TypingHeadline(){
  const text = 'HI, I’M JAY.'
  const [typed, setTyped] = useState('')
  useEffect(()=>{
    let index = 0
    let timer
    let delay
    const startTyping = ()=>{
      delay = window.setTimeout(()=>{
      timer = window.setInterval(()=>{
        index += 1
        setTyped(text.slice(0, index))
        if (index >= text.length) window.clearInterval(timer)
        }, 100)
      }, 500)
    }
    if (document.readyState === 'complete') startTyping()
    else window.addEventListener('load', startTyping, { once:true })
    return ()=>{ window.removeEventListener('load', startTyping); window.clearTimeout(delay); window.clearInterval(timer) }
  }, [])
  return <div className="hero-signature" aria-label={text}><span className="typing-text" aria-hidden="true">{typed}</span><span className="typing-cursor" aria-hidden="true"/></div>
}

function PortfolioCard({ item }){
  return <article className="portfolio-card" style={{'--card-color':item.color}}>
    {item.image ? <img src={item.image} alt={item.title}/> : <div className="portfolio-placeholder" aria-label={`${item.title}图片占位`}><span>{item.id}</span><i>IMAGE<br/>PLACEHOLDER</i></div>}
    <div className="portfolio-caption"><small>{item.type}</small><h3>{item.title}</h3></div>
  </article>
}

function PortfolioGallery(){
  const sectionRef = useRef(null)
  useEffect(()=>{
    const update = ()=>{
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const range = Math.max(1, section.offsetHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, -rect.top / range))
      section.style.setProperty('--gallery-progress', progress)
    }
    update()
    addEventListener('scroll', update, {passive:true})
    addEventListener('resize', update)
    return ()=>{removeEventListener('scroll', update);removeEventListener('resize', update)}
  },[])
  const top = portfolioItems.slice(0,5)
  const bottom = portfolioItems.slice(5)
  return <section className="portfolio-scroll" id="work" ref={sectionRef}>
    <div className="portfolio-sticky">
      <div className="portfolio-heading"><div><span>03</span><h2>精选项目</h2></div><p>SCROLL TO EXPLORE<br/>向下滚动 · 横向浏览</p></div>
      <div className="portfolio-window">
        <div className="portfolio-track track-top">{top.map(item=><PortfolioCard item={item} key={item.id}/>)}</div>
        <div className="portfolio-track track-bottom">{bottom.map(item=><PortfolioCard item={item} key={item.id}/>)}</div>
      </div>
    </div>
  </section>
}

function VideoShowcase(){
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(()=>{
    if (!activeVideo) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = event => { if (event.key === 'Escape') setActiveVideo(null) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return ()=>{
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [activeVideo])

  return <section className="video-showcase" aria-labelledby="video-showcase-title">
    <div className="video-showcase-head">
      <div><span>VIDEO SHOWCASE</span><h2 id="video-showcase-title">视频案例</h2><small>案例来源：智行国际</small></div>
    </div>
    <div className="video-grid">
      {videoItems.map((video, index)=><button className={`video-card video-card-${index + 1}`} type="button" key={video.id} onClick={()=>setActiveVideo(video)} aria-label={`播放${video.title}`}>
        {video.poster && <img src={video.poster} alt=""/>}
        <span className="video-card-number">{video.id}</span>
        <span className="video-play"><Play fill="currentColor"/></span>
        <span className="video-card-copy"><small>{video.type}</small><strong>{video.title}</strong></span>
      </button>)}
    </div>

    {activeVideo && <div className="video-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" onMouseDown={event=>{if(event.target===event.currentTarget)setActiveVideo(null)}}>
      <div className="video-modal">
        <div className="video-modal-head"><div><small>{activeVideo.type}</small><h3 id="video-modal-title">{activeVideo.title}</h3></div><button type="button" onClick={()=>setActiveVideo(null)} aria-label="关闭视频"><X/></button></div>
        <div className="video-player-shell">
          {activeVideo.src
            ? <video controls autoPlay playsInline poster={activeVideo.poster || undefined} src={activeVideo.src}/>
            : <div className="video-empty"><span><Play fill="currentColor"/></span><strong>视频素材待导入</strong><p>后续提供 MP4 视频和封面后即可直接替换</p></div>}
        </div>
      </div>
    </div>}
  </section>
}

function App(){
  const [showContactCard, setShowContactCard] = useState(false)

  useEffect(()=>{
    if (!showContactCard) return
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = event => { if (event.key === 'Escape') setShowContactCard(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return ()=>{
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [showContactCard])

  return <main id="top">
  <Header/>
  <section className="hero">
    <div className="hero-media" style={{backgroundImage:`url(${asset('assets/hero-v5.png')})`}} aria-hidden="true"/><div className="hero-shade"/>
    <TypingHeadline/>
    <div className="hero-career">
      <div className="career-role">
        <strong><b>林晓杰</b><i aria-hidden="true"/>工程数字化实施工程师</strong>
        <span>DIGITAL IMPLEMENTATION ENGINEER</span>
      </div>
      <div className="career-capabilities" aria-label="核心能力">
        <span><Network aria-hidden="true"/>市政设计</span>
        <span><Layers3 aria-hidden="true"/>数字化实施</span>
        <span><Sparkles aria-hidden="true"/>AI 赋能</span>
      </div>
      <p>履职经历</p>
      <div className="career-logos">
        <div className="career-company">
          <svg className="career-company-mark career-company-mark-zhghy" viewBox="0 0 254 232" aria-hidden="true">
            <image href={asset('assets/logo-zhghy.png')} x="-58" y="-72" width="1920" height="434"/>
          </svg>
          <strong>珠海市规划设计研究院</strong>
        </div>
        <div className="career-company">
          <svg className="career-company-mark career-company-mark-zhixing" viewBox="0 0 62 68" aria-hidden="true">
            <image href={asset('assets/logo-zhixing.png')} x="0" y="0" width="451" height="68"/>
          </svg>
          <strong>中交武汉智行国际有限公司</strong>
        </div>
      </div>
    </div>
    <a href="#about" className="scroll">SCROLL <span/></a>
  </section>

  <section className="section about" id="about"><div className="section-label"><span>02</span><h2>个人经历</h2></div>
    <div className="about-layout"><figure className="profile-illustration"><img src={asset('assets/engineer-anime.png')} alt="戴眼镜的理工男动漫形象"/></figure>
      <div className="bio"><p className="role">ENGINEERING DIGITALIZATION</p><h3>林晓杰</h3><strong>工程数字化实施工程师</strong><p>交通运输专业硕士研究生，具备市政道路设计、路况检测、工程试验与科研训练背景。关注工程数字化与 AI 技术演进，是 GPT、Claude 等前沿大模型工具的深度用户，善于将工程逻辑、数据思维与智能工具结合，提升方案整理、协同沟通与项目实施效率。</p>
        <div className="contact-mini"><a href="tel:13824121205"><Phone/>138 2412 1205</a><a href="mailto:1140670199@qq.com"><Mail/>1140670199@qq.com</a><span><MapPin/>中国 · 广东</span></div></div>
      <div className="stats"><div><b>7+</b><span>年工程学习与实践</span></div><div><b>3</b><span>项核心科研项目</span></div><div><b>4</b><span>类工程实践场景</span></div><div><b>5+</b><span>专业协同方向</span></div></div>
    </div>
  </section>

  <PortfolioGallery/>
  <VideoShowcase/>

  <section className="section strengths" id="strengths"><div className="section-label"><span>04</span><h2>个人优势</h2></div><div className="strength-grid">{strengths.map(([Icon,t,d],i)=><article key={t}><div><Icon/><em>0{i+1}</em></div><h3>{t}</h3><p>{d}</p></article>)}</div></section>

  <section className="contact" id="contact">
    <div className="contact-blueprint" aria-hidden="true"/>
    <div className="contact-top">
      <div className="section-label"><span>05</span><h2>联系我</h2></div>
      <p>AVAILABLE FOR DIGITAL ENGINEERING</p>
    </div>
    <div className="contact-hero">
      <h2>向新而行，共筑未来</h2>
      <p>ADVANCE WITH CHANGE · BUILD THE FUTURE TOGETHER</p>
    </div>
    <div className="contact-panel">
      <p className="contact-role-line">JAY · 工程数字化实施工程师</p>
      <div className="contact-pills">
        <a href="tel:13824121205"><Phone/>138 2412 1205</a>
        <a href="mailto:1140670199@qq.com"><Mail/>1140670199@qq.com</a>
      </div>
      <span className="contact-location"><MapPin/>广东 · 珠海 / 武汉 · 可出差</span>
      <button className="button contact-cta" type="button" onClick={()=>setShowContactCard(true)}>联系我 <ArrowUpRight size={19}/></button>
    </div>
    <footer>© 2026 林晓杰 · 工程数字化实施工程师</footer>
  </section>

  {showContactCard && <div className="contact-card-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-card-title" onMouseDown={event=>{if(event.target===event.currentTarget)setShowContactCard(false)}}>
    <div className="contact-card">
      <button className="contact-card-close" type="button" onClick={()=>setShowContactCard(false)} aria-label="关闭个人信息"><X/></button>
      <img className="contact-card-avatar" src={asset('assets/engineer-anime.png')} alt="林晓杰动漫形象"/>
      <h3 id="contact-card-title">林晓杰</h3>
      <p className="contact-card-location">广东 · 珠海 / 武汉</p>
      <div className="contact-card-company">
        <img src={asset('assets/logo-zhixing.png')} alt="中交武汉智行国际工程咨询有限公司"/>
        <span>中交武汉智行国际工程咨询有限公司</span>
      </div>
      <a className="contact-card-line" href="mailto:1140670199@qq.com"><Mail/>1140670199@qq.com</a>
      <button className="contact-card-line" type="button" onClick={()=>navigator.clipboard?.writeText('jay-links')}><Copy/>微信：jay-links <small>点击复制</small></button>
    </div>
  </div>}
  </main>}

createRoot(document.getElementById('root')).render(<App/>)
