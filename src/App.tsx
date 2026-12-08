import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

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

function useStoryProgress(ref: RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const distance = el.offsetHeight - window.innerHeight
        setProgress(Math.max(0, Math.min(1, -rect.top / distance)))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [ref])
  return progress
}

function smooth(value: number) {
  const x = Math.max(0, Math.min(1, value))
  return x * x * (3 - 2 * x)
}
function reveal(progress: number, start: number, span = .12) {
  return smooth((progress - start) / span)
}

function BrowserBuild({ progress, lang }: { progress: number; lang: 'pt' | 'en' }) {
  const grid = reveal(progress, .105, .09)
  const nav = reveal(progress, .20, .09)
  const orb = reveal(progress, .29, .12)
  const headline = reveal(progress, .38, .11)
  const cards = reveal(progress, .49, .10)
  const code = reveal(progress, .60, .10)
  const button = reveal(progress, .71, .08)
  const polish = reveal(progress, .83, .12)
  const full = reveal(progress, .91, .08)
  const pt = lang === 'pt'
  return <div className="browser-shell" style={{ opacity: reveal(progress, .015, .12), transform: `translate3d(0,${(1-reveal(progress,.015,.12))*34}px,0) scale(${.94+.06*reveal(progress,.015,.12)})` }}>
    <div className="browser-top"><div className="window-dots"><i/><i/><i/></div><span>BRWS / LIVE PREVIEW</span><div className="window-status"><b/> LIVE BUILD</div></div>
    <div className="browser-page">
      <div className="blueprint" style={{ opacity: grid * .72 }} />
      <div className="build-nav" style={{ opacity: nav, transform: `translateY(${(1-nav)*16}px)` }}>
        <div className="build-logo">BR<span>.</span><small> WEB STUDIO</small></div><div className="build-links"><span>{pt ? 'EXPERIÊNCIAS' : 'EXPERIENCES'}</span><span>{pt ? 'SERVIÇOS' : 'SERVICES'}</span><span>{pt ? 'CONTACTO' : 'CONTACT'}</span></div><div className="nav-cta">{pt ? 'VAMOS FALAR' : "LET'S TALK"} ↗</div>
      </div>
      <div className="build-orb" style={{ opacity: orb, transform: `translateY(${(1-orb)*35}px) scale(${.72+.28*orb}) rotate(${(1-orb)*-12}deg)` }} />
      <div className="build-hero" style={{ opacity: headline, transform: `translateY(${(1-headline)*24}px)` }}>
        <div className="eyebrow"><span/> {pt ? 'ESTÚDIO DIGITAL INDEPENDENTE' : 'INDEPENDENT DIGITAL STUDIO'}</div>
        <h3>{pt ? <>Não criamos<br/>apenas <em>sites.</em></> : <>We don’t just<br/>build <em>websites.</em></>}</h3>
        <p>{pt ? 'Criamos experiências digitais que dão vida à identidade do teu negócio.' : 'We create digital experiences that bring your business identity to life.'}</p>
        <div className="build-line" />
      </div>
      <div className="build-cards" style={{ opacity: cards, transform: `translateY(${(1-cards)*25}px)` }}>
        <div><small>{pt ? '01 / ESTRATÉGIA' : '01 / STRATEGY'}</small><b>{pt ? <>Pensar<br/>com intenção.</> : <>Think<br/>with purpose.</>}</b><span>{pt ? 'Direção com propósito' : 'Direction with purpose'} ↗</span></div>
        <div><small>{pt ? '02 / DESIGN' : '02 / DESIGN'}</small><b>{pt ? <>Criar<br/>identidade.</> : <>Create<br/>an identity.</>}</b><span>{pt ? 'Design com personalidade' : 'Design with personality'} ↗</span></div>
        <div><small>{pt ? '03 / DIGITAL' : '03 / DIGITAL'}</small><b>{pt ? <>Construir<br/>melhor.</> : <>Build<br/>better.</>}</b><span>{pt ? 'Feito para funcionar' : 'Built to perform'} ↗</span></div>
      </div>
      <div className="code-float" style={{ opacity: code, transform: `translateY(${(1-code)*18}px)` }}>
        <div className="code-head"><span>br-experience.tsx</span><span>● ● ●</span></div>
        <code><i>const</i> experience = {'{'}<br/><span>  strategy:</span> <b>'clarity'</b>,<br/><span>  design:</span> <b>'identity'</b>,<br/><span>  result:</span> <b>'impact'</b><br/>{'}'}<br/><i>return</i> <b>&lt;BRExperience /&gt;</b></code>
      </div>
      <div className="build-action" style={{ opacity: button, transform: `translateY(${(1-button)*12}px)` }}>{pt ? 'COMEÇAR UM PROJETO' : 'START A PROJECT'} ↗</div>
      <div className="build-finish" style={{ opacity: full }}>{pt ? 'DESIGN · CÓDIGO · MOVIMENTO' : 'DESIGN · CODE · MOTION'} — BR WEB STUDIO</div>
      <div className="polish-glow" style={{ opacity: polish * .4 }} />
    </div>
  </div>
}

export default function App() {
  const [lang, setLang] = useState<'pt' | 'en'>('pt')
  const pt = lang === 'pt'
  const phases = copy[lang].map((p, i) => ({ n: String(i+1).padStart(2,'0'), tag:p[0], title:p[1], copy:p[2] }))
  const storyRef = useRef<HTMLElement>(null)
  const progress = useStoryProgress(storyRef)
  const index = Math.min(7, Math.floor(progress * 8))
  const percent = Math.round(progress * 100)
  return <main>
    <header className="site-header"><a href="#" className="brand">BR <span>WEB STUDIO</span></a><span className="header-note">{pt ? "UMA HISTÓRIA DE CRIAÇÃO" : "A STORY OF CREATION"} <i>—</i> 001</span><div className="header-actions"><div className="language-switch" aria-label="Language"><button className={pt ? "selected" : ""} onClick={() => setLang("pt")} aria-pressed={pt}>PT</button><span>/</span><button className={!pt ? "selected" : ""} onClick={() => setLang("en")} aria-pressed={!pt}>EN</button></div><a className="header-link" href="https://brwebstudio.vercel.app" target="_blank" rel="noreferrer">{pt ? "ESTÚDIO" : "STUDIO"} ↗</a></div></header>
    <section className="intro">
      <div className="intro-top"><span className="micro">{pt ? 'DESIGN DIGITAL / UMA HISTÓRIA INTERATIVA' : 'DIGITAL CRAFT / AN INTERACTIVE STORY'}</span><span className="micro">{pt ? 'DESLIZA PARA EXPLORAR' : 'SCROLL TO EXPLORE'} ↓</span></div>
      <h1>{pt ? <>DO<br/>NADA<span>.</span><br/><em>A ALGO.</em></> : <>FROM<br/>NOTHING<span>.</span><br/><em>TO SOMETHING.</em></>}</h1>
      <div className="intro-bottom"><p>{pt ? <>Um website não aparece por acaso.<br/>É <strong>imaginado, desenhado e construído.</strong></> : <>A website doesn’t happen by chance.<br/><strong>It is imagined, designed and built.</strong></>}</p><div className="scroll-indicator"><span/> {pt ? 'CONTINUA A DESCER' : 'KEEP SCROLLING'}</div></div>
      <div className="intro-index">BRWS / {pt ? 'EXPERIÊNCIA' : 'EXPERIMENT'} 001</div>
    </section>
    <section className="story" ref={storyRef}>
      <div className="story-pin">
        <aside className="story-aside">
          <div className="phase-counter"><span>{phases[index].n}</span> / 08</div>
          <div className="phase-content" key={index}><div className="micro lime">{phases[index].tag}</div><h2>{phases[index].title}</h2><p>{phases[index].copy}</p></div>
          <div className="aside-bottom">{pt ? <>UM PROCESSO CUIDADO.<br/>UMA EXPERIÊNCIA MELHOR.</> : <>A THOUGHTFUL PROCESS.<br/>A BETTER EXPERIENCE.</>}</div>
        </aside>
        <div className="build-stage"><BrowserBuild progress={progress} lang={lang}/><div className="stage-caption"><span>{pt ? 'O WEBSITE, EM CONSTRUÇÃO' : 'THE WEBSITE, IN THE MAKING'}</span><span>{pt ? 'PROGRESSO' : 'SCROLL PROGRESS'} — {String(percent).padStart(2,'0')}%</span></div></div>
        <aside className="story-progress"><div className="progress-top"><span>{pt ? 'O PROCESSO' : 'THE PROCESS'}</span><b>{String(percent).padStart(2,'0')}%</b></div><div className="progress-rail"><i style={{ height: percent+'%' }}/></div><div className="progress-steps">{phases.map((phase,i)=><div className={i===index?'active':i<index?'passed':''} key={phase.n}><span>{phase.n}</span><small>{phase.tag}</small></div>)}</div><div className="progress-bottom">{pt ? '8 ETAPAS / UMA EXPERIÊNCIA' : '08 STEPS / ONE EXPERIENCE'}</div></aside>
      </div>
    </section>
    <section className="outro">
      <div className="outro-top"><span className="micro">{pt ? 'O RESULTADO DE CADA DECISÃO' : 'THE RESULT OF EVERY DECISION'}</span><span className="micro">BR WEB STUDIO / 2026</span></div>
      <h2>{pt ? <>NÃO É SÓ<br/>UM WEBSITE<span>.</span><br/><em>É UMA EXPERIÊNCIA.</em></> : <>NOT JUST<br/>A WEBSITE<span>.</span><br/><em>AN EXPERIENCE.</em></>}</h2>
      <div className="outro-bottom"><p>{pt ? <>Da primeira tela em branco<br/>ao mais pequeno detalhe.</> : <>From the first blank canvas<br/>to the smallest final detail.</>}</p><a href="https://brwebstudio.vercel.app" target="_blank" rel="noreferrer">{pt ? 'CONHECE O BR WEB STUDIO' : 'DISCOVER BR WEB STUDIO'} <span>↗</span></a></div>
    </section>
    <footer><span>BR <b>WEB STUDIO</b></span><span>{pt ? 'DESIGN FEITO PARA MARCAR.' : 'DESIGNED TO MAKE AN IMPRESSION.'}</span><span>© 2026</span></footer>
  </main>
}
