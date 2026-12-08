import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

const phases = [
  { n:'01', tag:'THE BEGINNING', title:'A blank canvas.', copy:'No colours. No components. No shortcuts. Just a clear space and a question: what should this experience become?' },
  { n:'02', tag:'THE FOUNDATION', title:'First, the structure.', copy:'We create the grid, define the rhythm and establish the hierarchy. A strong experience starts with a clear foundation.' },
  { n:'03', tag:'THE IDENTITY', title:'A point of view.', copy:'Typography, contrast, colour and personality. The visual language starts to make the experience recognisable.' },
  { n:'04', tag:'THE DESIGN', title:'Shape meets purpose.', copy:'Content finds its place. Sections, cards and details are composed into a coherent digital experience.' },
  { n:'05', tag:'THE BUILD', title:'Designed. Then built.', copy:'The visual system becomes real code. Structure, components and responsive behaviour come together.' },
  { n:'06', tag:'THE INTERACTION', title:'It comes alive.', copy:'Navigation responds. Buttons react. Motion guides the eye. Every interaction has a reason to exist.' },
  { n:'07', tag:'THE FINISH', title:'Nothing left by chance.', copy:'We refine spacing, timing, contrast and performance until every detail feels intentional.' },
  { n:'08', tag:'THE EXPERIENCE', title:'Now, it feels alive.', copy:'A complete experience. Thoughtfully designed, carefully built and ready to meet the world.' },
]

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

function BrowserBuild({ progress }: { progress: number }) {
  const grid = reveal(progress, .105, .09)
  const nav = reveal(progress, .20, .09)
  const orb = reveal(progress, .29, .12)
  const headline = reveal(progress, .38, .11)
  const cards = reveal(progress, .49, .10)
  const code = reveal(progress, .60, .10)
  const button = reveal(progress, .71, .08)
  const polish = reveal(progress, .83, .12)
  const full = reveal(progress, .91, .08)
  return <div className="browser-shell" style={{ opacity: reveal(progress, .015, .12), transform: `translate3d(0,${(1-reveal(progress,.015,.12))*34}px,0) scale(${.94+.06*reveal(progress,.015,.12)})` }}>
    <div className="browser-top"><div className="window-dots"><i/><i/><i/></div><span>BRWS / LIVE PREVIEW</span><div className="window-status"><b/> LIVE BUILD</div></div>
    <div className="browser-page">
      <div className="blueprint" style={{ opacity: grid * .72 }} />
      <div className="build-nav" style={{ opacity: nav, transform: `translateY(${(1-nav)*16}px)` }}>
        <div className="build-logo">BR<span>.</span><small> WEB STUDIO</small></div><div className="build-links"><span>EXPERIÊNCIAS</span><span>SERVIÇOS</span><span>CONTACTO</span></div><div className="nav-cta">VAMOS FALAR ↗</div>
      </div>
      <div className="build-orb" style={{ opacity: orb, transform: `translateY(${(1-orb)*35}px) scale(${.72+.28*orb}) rotate(${(1-orb)*-12}deg)` }} />
      <div className="build-hero" style={{ opacity: headline, transform: `translateY(${(1-headline)*24}px)` }}>
        <div className="eyebrow"><span/> ESTÚDIO DIGITAL INDEPENDENTE</div>
        <h3>Não criamos<br/>apenas <em>sites.</em></h3>
        <p>Criamos experiências digitais que dão vida à identidade do teu negócio.</p>
        <div className="build-line" />
      </div>
      <div className="build-cards" style={{ opacity: cards, transform: `translateY(${(1-cards)*25}px)` }}>
        <div><small>01 / ESTRATÉGIA</small><b>Pensar<br/>com intenção.</b><span>Direção com propósito ↗</span></div>
        <div><small>02 / DESIGN</small><b>Criar<br/>identidade.</b><span>Design com personalidade ↗</span></div>
        <div><small>03 / DIGITAL</small><b>Construir<br/>melhor.</b><span>Feito para funcionar ↗</span></div>
      </div>
      <div className="code-float" style={{ opacity: code, transform: `translateY(${(1-code)*18}px)` }}>
        <div className="code-head"><span>br-experience.tsx</span><span>● ● ●</span></div>
        <code><i>const</i> experience = {'{'}<br/><span>  strategy:</span> <b>'clarity'</b>,<br/><span>  design:</span> <b>'identity'</b>,<br/><span>  result:</span> <b>'impact'</b><br/>{'}'}<br/><i>return</i> <b>&lt;BRExperience /&gt;</b></code>
      </div>
      <div className="build-action" style={{ opacity: button, transform: `translateY(${(1-button)*12}px)` }}>COMEÇAR UM PROJETO ↗</div>
      <div className="build-finish" style={{ opacity: full }}>DESIGN · CÓDIGO · MOVIMENTO — BR WEB STUDIO</div>
      <div className="polish-glow" style={{ opacity: polish * .4 }} />
    </div>
  </div>
}

export default function App() {
  const storyRef = useRef<HTMLElement>(null)
  const progress = useStoryProgress(storyRef)
  const index = Math.min(7, Math.floor(progress * 8))
  const percent = Math.round(progress * 100)
  return <main>
    <header className="site-header"><a href="#" className="brand">BR <span>WEB STUDIO</span></a><span className="header-note">A STORY OF CREATION <i>—</i> 001</span><a className="header-link" href="https://brwebstudio.vercel.app" target="_blank" rel="noreferrer">THE STUDIO ↗</a></header>
    <section className="intro">
      <div className="intro-top"><span className="micro">DIGITAL CRAFT / AN INTERACTIVE STORY</span><span className="micro">SCROLL TO EXPLORE ↓</span></div>
      <h1>FROM<br/>NOTHING<span>.</span><br/><em>TO SOMETHING.</em></h1>
      <div className="intro-bottom"><p>Um website não aparece por acaso.<br/>É <strong>imaginado, desenhado e construído.</strong></p><div className="scroll-indicator"><span/> KEEP SCROLLING</div></div>
      <div className="intro-index">BRWS / EXPERIMENT 001</div>
    </section>
    <section className="story" ref={storyRef}>
      <div className="story-pin">
        <aside className="story-aside">
          <div className="phase-counter"><span>{phases[index].n}</span> / 08</div>
          <div className="phase-content" key={index}><div className="micro lime">{phases[index].tag}</div><h2>{phases[index].title}</h2><p>{phases[index].copy}</p></div>
          <div className="aside-bottom">A THOUGHTFUL PROCESS.<br/>A BETTER EXPERIENCE.</div>
        </aside>
        <div className="build-stage"><BrowserBuild progress={progress}/><div className="stage-caption"><span>O WEBSITE, EM CONSTRUÇÃO</span><span>SCROLL PROGRESS — {String(percent).padStart(2,'0')}%</span></div></div>
        <aside className="story-progress"><div className="progress-top"><span>THE PROCESS</span><b>{String(percent).padStart(2,'0')}%</b></div><div className="progress-rail"><i style={{ height: percent+'%' }}/></div><div className="progress-steps">{phases.map((phase,i)=><div className={i===index?'active':i<index?'passed':''} key={phase.n}><span>{phase.n}</span><small>{phase.tag}</small></div>)}</div><div className="progress-bottom">08 STEPS / ONE EXPERIENCE</div></aside>
      </div>
    </section>
    <section className="outro">
      <div className="outro-top"><span className="micro">THE RESULT OF EVERY DECISION</span><span className="micro">BR WEB STUDIO / 2026</span></div>
      <h2>NÃO É SÓ<br/>UM WEBSITE<span>.</span><br/><em>É UMA EXPERIÊNCIA.</em></h2>
      <div className="outro-bottom"><p>Da primeira tela em branco<br/>ao mais pequeno detalhe.</p><a href="https://brwebstudio.vercel.app" target="_blank" rel="noreferrer">CONHECE O BR WEB STUDIO <span>↗</span></a></div>
    </section>
    <footer><span>BR <b>WEB STUDIO</b></span><span>DESIGNED TO MAKE AN IMPRESSION.</span><span>© 2026</span></footer>
  </main>
}
