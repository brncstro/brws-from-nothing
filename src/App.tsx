import { useEffect, useRef, useState } from 'react'
import type { RefObject, FormEvent } from 'react'

const copy = {
  pt: [
    ['O INÍCIO','Uma tela em branco.','Sem cores. Sem componentes. Sem atalhos. Apenas espaço e uma pergunta: no que se pode transformar esta experiência?'],
    ['A ESTRUTURA','Primeiro, a estrutura.','Criamos a grelha, definimos o ritmo e estabelecemos a hierarquia. Uma boa experiência começa com bases sólidas.'],
    ['A IDENTIDADE','Uma personalidade própria.','Tipografia, contraste, cor e personalidade. A linguagem visual começa a tornar a experiência reconhecível.'],
    ['O DESIGN','Forma com propósito.','O conteúdo encontra o seu lugar. Secções, cartões e detalhes compõem uma experiência digital coerente.'],
    ['A CONSTRUÇÃO','Desenhado. Depois, construído.','O sistema visual transforma-se em código. Estrutura, componentes e adaptação a diferentes ecrãs ganham forma.'],
    ['A INTERAÇÃO','Ganha vida.','A navegação responde. Os botões reagem. O movimento orienta o olhar. Cada interação tem uma razão.'],
    ['O ACABAMENTO','Nada fica ao acaso.','Ajustamos espaços, tempos, contraste e desempenho até cada detalhe fazer sentido.'],
    ['A EXPERIÊNCIA','Agora, está viva.','Uma experiência completa. Pensada ao detalhe, cuidadosamente construída e pronta para o mundo.']
  ],
  en: [
    ['THE BEGINNING','A blank canvas.','No colours. No components. No shortcuts. Just a clear space and a question: what should this experience become?'],
    ['THE FOUNDATION','First, the structure.','We create the grid, define the rhythm and establish the hierarchy. A strong experience starts with a clear foundation.'],
    ['THE IDENTITY','A point of view.','Typography, contrast, colour and personality. The visual language starts to make the experience recognisable.'],
    ['THE DESIGN','Shape meets purpose.','Content finds its place. Sections, cards and details are composed into a coherent digital experience.'],
    ['THE BUILD','Designed. Then built.','The visual system becomes real code. Structure, components and responsive behaviour come together.'],
    ['THE INTERACTION','It comes alive.','Navigation responds. Buttons react. Motion guides the eye. Every interaction has a reason to exist.'],
    ['THE FINISH','Nothing left by chance.','We refine spacing, timing, contrast and performance until every detail feels intentional.'],
    ['THE EXPERIENCE','Now, it feels alive.','A complete experience. Thoughtfully designed, carefully built and ready to meet the world.']
  ]
}

const studioCopy = {
  pt: {
    nav: 'ESTÚDIO', intro: 'A EXPERIÊNCIA CONTINUA', title: <>O TEU NEGÓCIO.<br/><em>A SUA PRÓPRIA IDENTIDADE.</em></>,
    lead: 'Agora que viste como nasce uma experiência, descobre o que podemos criar para o teu negócio.',
    servicesLabel: 'O QUE FAZEMOS', servicesTitle: <>NÃO HÁ DOIS NEGÓCIOS<br/><em>IGUAIS. OS SITES TAMBÉM NÃO.</em></>,
    services: [
      ['01','Estratégia e direção','Percebemos o teu negócio, o teu público e o que a experiência precisa de alcançar.'],
      ['02','Design à medida','Uma identidade visual própria, com intenção em cada detalhe e sem modelos genéricos.'],
      ['03','Desenvolvimento web','Websites rápidos, responsivos e preparados para funcionar em qualquer ecrã.'],
      ['04','Interação e movimento','Animações e detalhes que tornam a navegação mais clara, envolvente e memorável.']
    ],
    workLabel: 'UNIVERSOS CRIATIVOS', workTitle: <>UM ESTÚDIO.<br/><em>QUATRO DIREÇÕES.</em></>, workNote: 'Explorações conceptuais que mostram como adaptamos a linguagem visual a cada negócio. Marcas fictícias, não projetos de clientes.',
    work: [
      ['Lume','HOSPITALIDADE','Editorial, quente e sensorial. Uma experiência que abre o apetite.','lume'],
      ['Torque','AUTOMÓVEL','Precisão, contraste e movimento. Uma identidade com energia.','torque'],
      ['Seda','BELEZA E BEM-ESTAR','Leveza, elegância e espaço para respirar.','seda'],
      ['Eixo','SERVIÇOS PROFISSIONAIS','Clareza, estrutura e confiança à primeira leitura.','eixo']
    ],
    valueLabel:'ESTRATÉGIA · EXPERIÊNCIA · RESULTADO', valueTitle: <>UM WEBSITE NÃO É SÓ<br/><em>PRESENÇA. É OPORTUNIDADE.</em></>,
    valueText:'Uma experiência digital bem pensada ajuda as pessoas a perceber o que fazes, confiar no teu negócio e dar o próximo passo.',
    calcTitle:'SIMULA O POTENCIAL DO TEU NEGÓCIO', calcIntro:'Experimenta os teus próprios valores e percebe o que alguns novos clientes poderiam representar.',
    sale:'Valor médio de uma venda (€)', leads:'Novos contactos por mês', rate:'Percentagem de contactos que se tornam clientes (%)', month:'Receita potencial por mês', year:'Receita potencial por ano', disclaimer:'Simulação ilustrativa. Não representa uma promessa de resultados; os valores reais dependem da procura, do negócio e da conversão.',
    contactLabel:'O PRÓXIMO PASSO', contactTitle: <>VAMOS CRIAR ALGO<br/><em>QUE NÃO PASSE DESPERCEBIDO?</em></>, contactText:'Conta-nos um pouco sobre o teu projeto. Vamos perceber o que faz sentido construir.',
    name:'O teu nome', business:'Nome do negócio', email:'O teu email', type:'O que tens em mente?', message:'Fala-nos um pouco do projeto', send:'ENVIAR PEDIDO', sending:'A ENVIAR…', success:'Pedido enviado. Entraremos em contacto contigo.', error:'Não foi possível enviar agora. Tenta novamente ou escreve-nos para brwebstudio@outlook.pt.',
    emailLabel:'PREFERES EMAIL?', footer:'DESIGN · CÓDIGO · MOVIMENTO'
  },
  en: {
    nav:'STUDIO', intro:'THE EXPERIENCE CONTINUES', title: <>YOUR BUSINESS.<br/><em>ITS OWN IDENTITY.</em></>,
    lead:'Now that you have seen how an experience is made, discover what we can create for your business.',
    servicesLabel:'WHAT WE DO', servicesTitle: <>NO TWO BUSINESSES<br/><em>ARE THE SAME. NEITHER ARE THEIR SITES.</em></>,
    services:[
      ['01','Strategy and direction','We understand your business, your audience and what the experience needs to achieve.'],
      ['02','Custom design','A distinctive visual identity, with intention in every detail and no generic templates.'],
      ['03','Web development','Fast, responsive websites built to work beautifully on every screen.'],
      ['04','Interaction and motion','Animation and details that make navigation clearer, more engaging and memorable.']
    ],
    workLabel:'CREATIVE WORLDS', workTitle: <>ONE STUDIO.<br/><em>FOUR DIRECTIONS.</em></>, workNote:'Concept explorations showing how we adapt visual language to each business. Fictional brands, not client projects.',
    work:[
      ['Lume','HOSPITALITY','Editorial, warm and sensory. An experience that whets the appetite.','lume'],
      ['Torque','AUTOMOTIVE','Precision, contrast and motion. An identity with energy.','torque'],
      ['Seda','BEAUTY & WELLNESS','Lightness, elegance and room to breathe.','seda'],
      ['Eixo','PROFESSIONAL SERVICES','Clarity, structure and trust at first glance.','eixo']
    ],
    valueLabel:'STRATEGY · EXPERIENCE · RESULTS', valueTitle: <>A WEBSITE IS MORE THAN<br/><em>A PRESENCE. IT IS AN OPPORTUNITY.</em></>,
    valueText:'A thoughtful digital experience helps people understand what you do, trust your business and take the next step.',
    calcTitle:'SIMULATE YOUR BUSINESS POTENTIAL', calcIntro:'Try your own numbers and see what a few new customers could represent.',
    sale:'Average sale value (€)', leads:'New enquiries per month', rate:'Enquiries that become customers (%)', month:'Potential revenue per month', year:'Potential revenue per year', disclaimer:'Illustrative simulation only. This is not a promise of results; actual figures depend on demand, the business and conversion.',
    contactLabel:'THE NEXT STEP', contactTitle: <>LET’S CREATE SOMETHING<br/><em>THAT GETS NOTICED.</em></>, contactText:'Tell us a little about your project. Let’s find out what makes sense to build.',
    name:'Your name', business:'Business name', email:'Your email', type:'What do you have in mind?', message:'Tell us a little about the project', send:'SEND ENQUIRY', sending:'SENDING…', success:'Enquiry sent. We will be in touch.', error:'Could not send right now. Please try again or email brwebstudio@outlook.pt.',
    emailLabel:'PREFER EMAIL?', footer:'DESIGN · CODE · MOTION'
  }
}

function useStoryProgress(ref: RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const distance = el.offsetHeight - window.innerHeight
        setProgress(Math.max(0, Math.min(1, -el.getBoundingClientRect().top / distance)))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [ref])
  return progress
}
function smooth(value: number) { const x = Math.max(0, Math.min(1, value)); return x*x*(3-2*x) }
function reveal(progress: number, start: number, span = .12) { return smooth((progress-start)/span) }

function BrowserBuild({ progress, lang }: { progress: number; lang: 'pt' | 'en' }) {
  const grid = reveal(progress,.105,.09), nav = reveal(progress,.20,.09), orb = reveal(progress,.29,.12)
  const headline = reveal(progress,.38,.11), cards = reveal(progress,.49,.10), code = reveal(progress,.60,.10)
  const button = reveal(progress,.71,.08), polish = reveal(progress,.83,.12), full = reveal(progress,.91,.08)
  const codeVisible = code * (1 - reveal(progress,.73,.10))
  const actionVisible = button * (1 - full)
  const pt = lang === 'pt'
  return <div className="browser-shell" style={{ opacity: reveal(progress,.015,.12), transform: `translate3d(0,${(1-reveal(progress,.015,.12))*34}px,0) scale(${.94+.06*reveal(progress,.015,.12)})` }}>
    <div className="browser-top"><div className="window-dots"><i/><i/><i/></div><span>BRWS / LIVE PREVIEW</span><div className="window-status"><b/> LIVE BUILD</div></div>
    <div className="browser-page">
      <div className="blueprint" style={{ opacity:grid*.72 }} />
      <div className="build-nav" style={{ opacity:nav, transform:`translateY(${(1-nav)*16}px)` }}>
        <div className="build-logo">BR<span>.</span><small> WEB STUDIO</small></div><div className="build-links"><span>{pt?'EXPERIÊNCIAS':'EXPERIENCES'}</span><span>{pt?'SERVIÇOS':'SERVICES'}</span><span>{pt?'CONTACTO':'CONTACT'}</span></div><div className="nav-cta">{pt?'VAMOS FALAR':"LET'S TALK"} ↗</div>
      </div>
      <div className="build-orb" style={{ opacity:orb, transform:`translateY(${(1-orb)*35}px) scale(${.72+.28*orb}) rotate(${(1-orb)*-12}deg)` }} />
      <div className="build-hero" style={{ opacity:headline, transform:`translateY(${(1-headline)*24}px)` }}>
        <div className="eyebrow"><span/> {pt?'ESTÚDIO DIGITAL INDEPENDENTE':'INDEPENDENT DIGITAL STUDIO'}</div>
        <h3>{pt?<>Não criamos<br/>apenas <em>sites.</em></>:<>We don’t just<br/>build <em>websites.</em></>}</h3>
        <p>{pt?'Criamos experiências digitais que dão vida à identidade do teu negócio.':'We create digital experiences that bring your business identity to life.'}</p><div className="build-line" />
      </div>
      <div className="build-cards" style={{ opacity:cards, transform:`translateY(${(1-cards)*25}px)` }}>
        <div><small>{pt?'01 / ESTRATÉGIA':'01 / STRATEGY'}</small><b>{pt?<>Pensar<br/>com intenção.</>:<>Think<br/>with purpose.</>}</b><span>{pt?'Direção com propósito':'Direction with purpose'} ↗</span></div>
        <div><small>02 / DESIGN</small><b>{pt?<>Criar<br/>identidade.</>:<>Create<br/>an identity.</>}</b><span>{pt?'Design com personalidade':'Design with personality'} ↗</span></div>
        <div><small>{pt?'03 / DIGITAL':'03 / DIGITAL'}</small><b>{pt?<>Construir<br/>melhor.</>:<>Build<br/>better.</>}</b><span>{pt?'Feito para funcionar':'Built to perform'} ↗</span></div>
      </div>
      <div className="code-float" style={{ opacity:codeVisible, transform:`translateY(${(1-code)*18}px) scale(${.98+.02*codeVisible})`, visibility:codeVisible < .02 ? "hidden" : "visible" }}>
        <div className="code-head"><span>br-experience.tsx</span><span>● ● ●</span></div>
        <code><i>const</i> experience = {'{'}<br/><span>  strategy:</span> <b>'clarity'</b>,<br/><span>  design:</span> <b>'identity'</b>,<br/><span>  result:</span> <b>'impact'</b><br/>{'}'}<br/><i>return</i> <b>&lt;BRExperience /&gt;</b></code>
      </div>
      <div className="build-action" style={{ opacity:actionVisible, transform:`translateY(${(1-button)*12}px)`, visibility:actionVisible < .02 ? "hidden" : "visible" }}>{pt?'COMEÇAR UM PROJETO':'START A PROJECT'} ↗</div>
      <div className="build-finish" style={{ opacity:full }}>{pt?'DESIGN · CÓDIGO · MOVIMENTO':'DESIGN · CODE · MOTION'} — BR WEB STUDIO</div>
      <div className="polish-glow" style={{ opacity:polish*.4 }} />
    </div>
  </div>
}

function StudioSections({ lang }: { lang:'pt'|'en' }) {
  const t = studioCopy[lang]
  const [sale,setSale] = useState('250'), [leads,setLeads] = useState('5'), [rate,setRate] = useState('40')
  const [form,setForm] = useState({name:'',business:'',email:'',type:'Website',message:''})
  const [status,setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
  const monthly = Math.max(0,Number(sale)||0)*Math.max(0,Number(leads)||0)*(Math.max(0,Math.min(100,Number(rate)||0))/100)
  const money = (n:number) => new Intl.NumberFormat(lang==='pt'?'pt-PT':'en-GB',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n)
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('sending')
    try {
      const response = await fetch('https://formsubmit.co/ajax/brwebstudio@outlook.pt',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...form,_subject:'Novo pedido — BR Web Studio',_captcha:'false'})})
      if(!response.ok) throw new Error('send failed')
      setStatus('success'); setForm({name:'',business:'',email:'',type:'Website',message:''})
    } catch { setStatus('error') }
  }
  return <div className="studio-site">
    <section className="studio-intro" id="estudio">
      <div className="studio-kicker"><span>{t.intro}</span><span>BR WEB STUDIO / 001</span></div>
      <h2>{t.title}</h2><p>{t.lead}</p>
      <a href="#servicos" className="studio-scroll">{lang==='pt'?'DESCOBRIR O ESTÚDIO':'DISCOVER THE STUDIO'} <span>↓</span></a>
    </section>
    <section className="studio-services" id="servicos">
      <div className="section-heading"><span className="micro">{t.servicesLabel}</span><h2>{t.servicesTitle}</h2></div>
      <div className="service-grid">{t.services.map(([n,title,desc])=><article className="service-card" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><i>↗</i></article>)}</div>
    </section>
    <section className="studio-work" id="trabalhos">
      <div className="section-heading"><span className="micro">{t.workLabel}</span><h2>{t.workTitle}</h2><p>{t.workNote}</p></div>
      <div className="work-grid">{t.work.map(([name,category,desc,kind],i)=><article className={`work-card ${kind}`} key={name}>
        <div className="work-art"><span>BRWS / 0{i+1}</span><b>{name}</b><i>{kind==='lume'?'✳':kind==='torque'?'↗':kind==='seda'?'◌':'▧'}</i></div>
        <div className="work-meta"><span>{category}</span><h3>{name}</h3><p>{desc}</p></div>
      </article>)}</div>
    </section>
    <section className="studio-value" id="potencial">
      <div className="value-copy"><span className="micro">{t.valueLabel}</span><h2>{t.valueTitle}</h2><p>{t.valueText}</p></div>
      <div className="calc-card">
        <div className="calc-top"><span>{t.calcTitle}</span><small>SIMULATOR / 01</small></div><p>{t.calcIntro}</p>
        <label>{t.sale}<input type="number" min="0" max="1000000" value={sale} onChange={e=>setSale(e.target.value)}/></label>
        <label>{t.leads}<input type="number" min="0" max="10000" value={leads} onChange={e=>setLeads(e.target.value)}/></label>
        <label>{t.rate}<input type="number" min="0" max="100" value={rate} onChange={e=>setRate(e.target.value)}/></label>
        <div className="calc-output"><div><span>{t.month}</span><strong>{money(monthly)}</strong></div><div><span>{t.year}</span><strong>{money(monthly*12)}</strong></div></div>
        <small className="calc-disclaimer">{t.disclaimer}</small>
      </div>
    </section>
    <section className="studio-contact" id="contacto">
      <div className="contact-copy"><span className="micro">{t.contactLabel}</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a href="mailto:brwebstudio@outlook.pt">brwebstudio@outlook.pt ↗</a></div>
      <form className="contact-form" onSubmit={submit}>
        <label>{t.name}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name"/></label>
        <label>{t.business}<input value={form.business} onChange={e=>setForm({...form,business:e.target.value})} autoComplete="organization"/></label>
        <label>{t.email}<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} autoComplete="email"/></label>
        <label>{t.type}<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Website</option><option>Landing page</option><option>E-commerce</option><option>Experiência interativa</option><option>Redesign</option></select></label>
        <label>{t.message}<textarea rows={3} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label>
        <button type="submit" disabled={status==='sending'}>{status==='sending'?t.sending:t.send} <span>↗</span></button>
        {status==='success'&&<p className="form-status success">{t.success}</p>}{status==='error'&&<p className="form-status error">{t.error}</p>}
      </form>
    </section>
    <footer className="studio-footer"><span>BR <b>WEB STUDIO</b></span><span>{t.footer}</span><a href="mailto:brwebstudio@outlook.pt">BRWEBSTUDIO@OUTLOOK.PT ↗</a><span>© 2026</span></footer>
  </div>
}

export default function App() {
  const [lang,setLang] = useState<'pt'|'en'>('pt')
  const pt = lang==='pt'
  const phases = copy[lang].map((p,i)=>({n:String(i+1).padStart(2,'0'),tag:p[0],title:p[1],copy:p[2]}))
  const storyRef = useRef<HTMLElement>(null)
  const progress = useStoryProgress(storyRef)
  const index = Math.min(7,Math.floor(progress*8))
  const percent = Math.round(progress*100)
  return <main>
    <header className="site-header"><a href="#top" className="brand">BR <span>WEB STUDIO</span></a><span className="header-note">{pt?'UMA HISTÓRIA DE CRIAÇÃO':'A STORY OF CREATION'} <i>—</i> 001</span><div className="header-actions"><div className="language-switch" aria-label="Language"><button className={pt?'selected':''} onClick={()=>setLang('pt')} aria-pressed={pt}>PT</button><span>/</span><button className={!pt?'selected':''} onClick={()=>setLang('en')} aria-pressed={!pt}>EN</button></div><a className="header-link" href="#servicos">{studioCopy[lang].nav} ↗</a></div></header>
    <section className="intro" id="top">
      <div className="intro-top"><span className="micro">{pt?'DESIGN DIGITAL / UMA HISTÓRIA INTERATIVA':'DIGITAL CRAFT / AN INTERACTIVE STORY'}</span><span className="micro">{pt?'DESLIZA PARA EXPLORAR':'SCROLL TO EXPLORE'} ↓</span></div>
      <h1>{pt?<>DO<br/>NADA<span>.</span><br/><em>A ALGO.</em></>:<>FROM<br/>NOTHING<span>.</span><br/><em>TO SOMETHING.</em></>}</h1>
      <div className="intro-bottom"><p>{pt?<>Um website não aparece por acaso.<br/>É <strong>imaginado, desenhado e construído.</strong></>:<>A website doesn’t happen by chance.<br/><strong>It is imagined, designed and built.</strong></>}</p><div className="scroll-indicator"><span/>{pt?'CONTINUA A DESCER':'KEEP SCROLLING'}</div></div>
      <div className="intro-index">BRWS / {pt?'EXPERIÊNCIA':'EXPERIENCE'} 001</div>
    </section>
    <section className="story" ref={storyRef}>
      <div className="story-pin">
        <aside className="story-aside"><div className="phase-counter"><span>{phases[index].n}</span> / 08</div><div className="phase-content" key={index}><div className="micro lime">{phases[index].tag}</div><h2>{phases[index].title}</h2><p>{phases[index].copy}</p></div><div className="aside-bottom">{pt?<>UM PROCESSO CUIDADO.<br/>UMA EXPERIÊNCIA MELHOR.</>:<>A THOUGHTFUL PROCESS.<br/>A BETTER EXPERIENCE.</>}</div></aside>
        <div className="build-stage"><BrowserBuild progress={progress} lang={lang}/><div className="stage-caption"><span>{pt?'O WEBSITE, EM CONSTRUÇÃO':'THE WEBSITE, IN THE MAKING'}</span><span>{pt?'PROGRESSO':'SCROLL PROGRESS'} — {String(percent).padStart(2,'0')}%</span></div></div>
        <aside className="story-progress"><div className="progress-top"><span>{pt?'O PROCESSO':'THE PROCESS'}</span><b>{String(percent).padStart(2,'0')}%</b></div><div className="progress-rail"><i style={{height:percent+'%'}}/></div><div className="progress-steps">{phases.map((phase,i)=><div className={i===index?'active':i<index?'passed':''} key={phase.n}><span>{phase.n}</span><small>{phase.tag}</small></div>)}</div><div className="progress-bottom">{pt?'8 ETAPAS / UMA EXPERIÊNCIA':'08 STEPS / ONE EXPERIENCE'}</div></aside>
      </div>
    </section>
    <section className="outro">
      <div className="outro-top"><span className="micro">{pt?'O RESULTADO DE CADA DECISÃO':'THE RESULT OF EVERY DECISION'}</span><span className="micro">BR WEB STUDIO / 2026</span></div>
      <h2>{pt?<>NÃO É SÓ<br/>UM WEBSITE<span>.</span><br/><em>É UMA EXPERIÊNCIA.</em></>:<>NOT JUST<br/>A WEBSITE<span>.</span><br/><em>AN EXPERIENCE.</em></>}</h2>
      <div className="outro-bottom"><p>{pt?<>Da primeira tela em branco<br/>ao mais pequeno detalhe.</>:<>From the first blank canvas<br/>to the smallest final detail.</>}</p><a href="#estudio">{pt?'DESCOBRE O ESTÚDIO':'DISCOVER THE STUDIO'} <span>↓</span></a></div>
    </section>
    <StudioSections lang={lang}/>
  </main>
}
