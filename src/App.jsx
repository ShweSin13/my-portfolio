import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FaJava, FaTelegramPlane, FaViber } from 'react-icons/fa'
import {
  SiAndroidstudio,
  SiCss,
  SiDjango,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiKotlin,
  SiPhp,
  SiPython,
  SiSpring,
} from 'react-icons/si'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Award,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
  Menu,
  Moon,
  Phone,
  ScanSearch,
  Sparkles,
  Sun,
  X,
  MapPin,
  Send,
} from 'lucide-react'
import { portfolioData, projectCategories } from './data/portfolioData'
import './App.css'

const iconMap = {
  Award,
  BrainCircuit,
  Code2,
  GraduationCap,
  Languages,
  ScanSearch,
  Sparkles,
}

const navLinks = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

const publicAsset = (fileName) => `${import.meta.env.BASE_URL}${fileName}`
const typedPhrases = [
  'Knowledge Engineering Student at UCSY',
  'Aspiring QA Engineer & Software Tester',
  'Building & Validating Reliable Software',
  'Fast Adapter Across Web, Mobile & AI',
]

const brandTech = {
  Python: { Icon: SiPython, color: '#3776AB' },
  Django: { Icon: SiDjango, color: '#44A873' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  Java: { Icon: FaJava, color: '#E76F00' },
  'Java RMI': { Icon: FaJava, color: '#E76F00' },
  JavaFX: { Icon: FaJava, color: '#E76F00' },
  Spring: { Icon: SiSpring, color: '#6DB33F' },
  Kotlin: { Icon: SiKotlin, color: '#A97BFF' },
  'Android Studio': { Icon: SiAndroidstudio, color: '#3DDC84' },
  PHP: { Icon: SiPhp, color: '#777BB4' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  HTML5: { Icon: SiHtml5, color: '#E34F26' },
  CSS: { Icon: SiCss, color: '#1572B6' },
  CSS3: { Icon: SiCss, color: '#1572B6' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  Figma: { Icon: SiFigma, color: '#F24E1E' },
  'UI/UX Design': { Icon: SiFigma, color: '#F24E1E' },
  Git: { Icon: SiGit, color: '#F05032' },
  'Git & GitHub Collaboration': { Icon: SiGithub, color: '#8B91A2' },
  'Natural Language Processing': { Icon: SiHuggingface, color: '#FFD21E' },
  'XLM-RoBERTa': { Icon: SiHuggingface, color: '#FFD21E' },
  mBERT: { Icon: SiHuggingface, color: '#FFD21E' },
  BiLSTM: { Icon: SiHuggingface, color: '#FFD21E' },
}

function TechPill({ label }) {
  const brand = brandTech[label]
  const BrandIcon = brand?.Icon

  return (
    <span
      className={`tech-pill${brand ? ' tech-pill-branded' : ''}`}
      style={brand ? { '--brand-color': brand.color } : undefined}
    >
      {BrandIcon && <BrandIcon aria-hidden="true" />}
      {label}
    </span>
  )
}

function AmbientCanvas({ theme }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    let width = 0
    let height = 0
    let pixelRatio = 1
    let frameId = 0
    const lightTheme = theme === 'light'

    // Natural velvety/matte rose petal palettes (dusty rose, muted blush, deep crimson)
    const petalPalettes = lightTheme
      ? [
          { tip: '226, 162, 178', body: '196, 108, 130', base: '148, 62, 86', rim: '176, 86, 110' },   // muted dusty rose
          { tip: '234, 186, 198', body: '208, 134, 152', base: '166, 92, 112', rim: '192, 116, 135' }, // antique blush pink
          { tip: '204, 102, 124', body: '164, 58, 82', base: '118, 34, 54', rim: '142, 46, 68' },     // natural deep crimson
          { tip: '218, 156, 176', body: '182, 106, 132', base: '136, 70, 94', rim: '162, 88, 112' },  // dusty mauve rose
        ]
      : [
          { tip: '218, 126, 146', body: '174, 68, 92', base: '108, 30, 48', rim: '194, 96, 118' },    // deep natural crimson rose
          { tip: '226, 162, 176', body: '186, 104, 124', base: '124, 56, 74', rim: '204, 132, 148' }, // soft dusty rose
          { tip: '232, 188, 196', body: '198, 134, 148', base: '138, 80, 94', rim: '214, 158, 170' }, // muted blush pink
          { tip: '204, 104, 130', body: '152, 48, 74', base: '92, 22, 40', rim: '174, 72, 98' },      // velvety burgundy rose
        ]

    // Subtle matte dust specks (toned down from glowing stardust)
    const sparkleColors = lightTheme
      ? ['186, 118, 136', '198, 146, 158', '166, 104, 122']
      : ['214, 166, 178', '196, 142, 156', '224, 198, 182']

    // Cursor state for soft breeze repulsion & subtle trail spacing
    const cursor = { x: -9999, y: -9999, lastEmitX: -9999, lastEmitY: -9999, active: false }

    const createPetal = (x, y, options = {}) => {
      const depth = options.depth ?? 0.78 + Math.random() * 0.42
      const size = options.size ?? 15 + Math.random() * 13 // 15px - 28px
      return {
        x,
        y,
        size,
        depth,
        palette: petalPalettes[Math.floor(Math.random() * petalPalettes.length)],
        baseOpacity: lightTheme
          ? 0.42 + Math.random() * 0.28
          : 0.46 + Math.random() * 0.30, // soft natural transparency
        vy: options.vy ?? (0.018 + Math.random() * 0.022) * depth,
        vx: options.vx ?? (0.010 + Math.random() * 0.018) * depth,
        breezeX: 0,
        breezeY: 0,
        swayAmp: 0.012 + Math.random() * 0.020,
        swayFreq: 0.0009 + Math.random() * 0.0010,
        swayPhase: Math.random() * Math.PI * 2,
        angle: options.angle ?? Math.random() * Math.PI * 2,
        spinSpeed: options.spinSpeed ?? (Math.random() - 0.5) * 0.0012,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.0012 + Math.random() * 0.0015,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.0008 + Math.random() * 0.0012,
        // Subtle asymmetry so each rose petal feels organically unique
        curlBias: 0.92 + Math.random() * 0.16,
      }
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    resize()

    // 28 larger softly glowing ambient rose petals (24 - 32 range)
    const ambientCount = 28
    const ambientPetals = Array.from({ length: ambientCount }, () =>
      createPetal(Math.random() * width, Math.random() * height),
    )

    const burstPetals = []
    const sparkles = []

    const drawRosePetalPath = (size, curlBias) => {
      // Broad, velvety, slightly curled teardrop/heart-curved rose petal silhouette
      const s = size * 0.56
      context.beginPath()
      // Tapered velvety base
      context.moveTo(0, s * 0.98)
      // Left sweeping curved cheek curling upward
      context.bezierCurveTo(
        -s * 0.98 * curlBias, s * 0.62,
        -s * 1.18, -s * 0.42,
        -s * 0.52, -s * 0.88,
      )
      // Soft velvety rounded upper rim with gentle natural curl
      context.bezierCurveTo(
        -s * 0.18, -s * 1.10,
        s * 0.12, -s * 0.92,
        s * 0.46, -s * 0.94,
      )
      // Right fuller rose lobe sweeping down back to tapered base
      context.bezierCurveTo(
        s * 1.16, -s * 0.46,
        s * 1.02 * curlBias, s * 0.58,
        0, s * 0.98,
      )
      context.closePath()
    }

    const renderPetal = (petal, alpha, now) => {
      const tiltX = 0.56 + 0.44 * Math.cos(now * petal.tiltSpeed + petal.tiltPhase)
      const tiltY = 0.72 + 0.28 * Math.sin(now * petal.flipSpeed + petal.flipPhase)
      const r = petal.size * 0.65

      context.save()
      context.translate(petal.x, petal.y)
      context.rotate(petal.angle)
      context.scale(tiltX, tiltY)
      context.globalCompositeOperation = 'source-over'
      context.shadowBlur = 0
      context.shadowColor = 'transparent'

      drawRosePetalPath(petal.size, petal.curlBias)

      // Natural velvety shading: richer, deeper rose near the tapered base,
      // softly lifting to a muted blush/dusty rose toward the curled upper edge
      const grad = context.createLinearGradient(
        r * 0.06, r * 0.88,
        -r * 0.14, -r * 0.82,
      )
      grad.addColorStop(0, `rgba(${petal.palette.base}, ${alpha * 0.96})`)
      grad.addColorStop(0.54, `rgba(${petal.palette.body}, ${alpha * 0.90})`)
      grad.addColorStop(1, `rgba(${petal.palette.tip}, ${alpha * 0.78})`)

      context.fillStyle = grad
      context.fill()

      // Subtle organic matte edge definition (no glow)
      context.strokeStyle = `rgba(${petal.palette.rim}, ${alpha * 0.28})`
      context.lineWidth = 0.65
      context.stroke()

      // Delicate central crease/vein hint for realistic petal texture
      context.beginPath()
      context.moveTo(0, r * 0.68)
      context.quadraticCurveTo(r * 0.05 * (petal.curlBias - 1) * 10, r * 0.12, -r * 0.04, -r * 0.42)
      context.strokeStyle = `rgba(${petal.palette.base}, ${alpha * 0.22})`
      context.lineWidth = 0.5
      context.stroke()

      context.restore()
    }

    const drawFourPointStar = (x, y, radius, rotation, color, alpha) => {
      context.save()
      context.translate(x, y)
      context.rotate(rotation)
      context.globalCompositeOperation = 'source-over'
      context.shadowBlur = 0
      context.shadowColor = 'transparent'
      context.beginPath()
      const inner = radius * 0.28
      for (let i = 0; i < 8; i += 1) {
        const rad = i % 2 === 0 ? radius : inner
        const a = (i * Math.PI) / 4
        const px = Math.cos(a) * rad
        const py = Math.sin(a) * rad
        if (i === 0) context.moveTo(px, py)
        else context.lineTo(px, py)
      }
      context.closePath()

      context.fillStyle = `rgba(${color}, ${alpha})`
      context.fill()
      context.restore()
    }

    const emitSparkle = (x, y, options = {}) => {
      if (sparkles.length >= 130) sparkles.shift()
      const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
      sparkles.push({
        x,
        y,
        vx: options.vx ?? (Math.random() - 0.5) * 0.030,
        vy: options.vy ?? -(0.008 + Math.random() * 0.026),
        radius: options.radius ?? 2.6 + Math.random() * 3.8,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.0032,
        color,
        life: 0,
        maxLife: options.maxLife ?? 590 + Math.random() * 140, // ~650ms fade
      })
    }

    const handleMouseMove = (event) => {
      const mx = event.clientX
      const my = event.clientY
      cursor.x = mx
      cursor.y = my
      cursor.active = true

      const dist = Math.hypot(mx - cursor.lastEmitX, my - cursor.lastEmitY)
      if (dist >= 16) {
        cursor.lastEmitX = mx
        cursor.lastEmitY = my
        emitSparkle(mx + (Math.random() - 0.5) * 8, my + (Math.random() - 0.5) * 8, {
          radius: 1.8 + Math.random() * 2.0,
          maxLife: 480 + Math.random() * 140,
        })
      }
    }

    const handleMouseLeave = () => {
      cursor.active = false
      cursor.x = -9999
      cursor.y = -9999
    }

    const handleClick = (event) => {
      const cx = event.clientX
      const cy = event.clientY

      // Graceful mini bloom of 7 softly glowing rose petals (12px - 22px)
      const petalBurstCount = 7
      for (let i = 0; i < petalBurstCount; i += 1) {
        if (burstPetals.length >= 48) burstPetals.shift()
        const angle = (Math.PI * 2 * i) / petalBurstCount + (Math.random() - 0.5) * 0.45
        const speed = 0.08 + Math.random() * 0.09
        const petal = createPetal(cx, cy, {
          size: 12 + Math.random() * 10, // 12px - 22px
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.025,
          angle: angle + Math.PI * 0.5,
          spinSpeed: (Math.random() - 0.5) * 0.0038,
        })
        petal.life = 0
        petal.maxLife = 1450 + Math.random() * 600
        burstPetals.push(petal)
      }

      // Subtle accompanying soft dust specks on click
      for (let i = 0; i < 4; i += 1) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.030 + Math.random() * 0.052
        emitSparkle(cx, cy, {
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2 + Math.random() * 2.4,
          maxLife: 500 + Math.random() * 180,
        })
      }
    }

    let prevTime = 0
    const draw = (now = 0) => {
      const dt = prevTime ? Math.min(now - prevTime, 48) : 16.67
      prevTime = now

      context.clearRect(0, 0, width, height)

      // 1. Ambient drifting glowing rose petals with soft breeze repulsion
      for (let i = 0; i < ambientPetals.length; i += 1) {
        const p = ambientPetals[i]
        const sway = Math.sin(now * p.swayFreq + p.swayPhase) * p.swayAmp

        if (cursor.active) {
          const dx = p.x - cursor.x
          const dy = p.y - cursor.y
          const distSq = dx * dx + dy * dy
          const repulseRadius = 150
          if (distSq > 0.1 && distSq < repulseRadius * repulseRadius) {
            const dist = Math.sqrt(distSq)
            const strength = (1 - dist / repulseRadius) * 0.020
            p.breezeX += (dx / dist) * strength * dt * 0.08
            p.breezeY += (dy / dist) * strength * dt * 0.08
          }
        }

        // Smooth breeze damping
        p.breezeX *= Math.pow(0.92, dt / 16.67)
        p.breezeY *= Math.pow(0.92, dt / 16.67)

        p.x += (p.vx + sway + p.breezeX) * dt
        p.y += (p.vy + p.breezeY) * dt
        p.angle += p.spinSpeed * dt

        // Soft wrap seamlessly around viewport bounds
        const pad = 38
        if (p.y > height + pad) {
          p.y = -pad
          p.x = Math.random() * (width + 80) - 40
        }
        if (p.x > width + pad) p.x = -pad
        if (p.x < -pad) p.x = width + pad

        renderPetal(p, p.baseOpacity, now)
      }

      // 2. Click rose petal bloom bursts
      for (let i = burstPetals.length - 1; i >= 0; i -= 1) {
        const p = burstPetals[i]
        p.life += dt
        if (p.life >= p.maxLife) {
          burstPetals.splice(i, 1)
          continue
        }

        const drag = Math.pow(0.965, dt / 16.67)
        p.vx *= drag
        p.vy = p.vy * drag + 0.00005 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.angle += p.spinSpeed * dt

        const progress = p.life / p.maxLife
        const fade = Math.sin(Math.min(1, progress * 5) * Math.PI * 0.5) * (1 - progress * progress)
        renderPetal(p, Math.min(0.86, p.baseOpacity * 1.15) * fade, now)
      }

      // 3. Fairy stardust 4-point star particles (cursor trail + click bloom)
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const s = sparkles[i]
        s.life += dt
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1)
          continue
        }

        s.x += s.vx * dt
        s.y += s.vy * dt
        s.rotation += s.rotSpeed * dt

        const progress = s.life / s.maxLife
        const twinkle = 0.78 + 0.22 * Math.sin(progress * Math.PI * 3)
        const alpha = (1 - progress) * twinkle * (lightTheme ? 0.30 : 0.34)
        const radius = s.radius * (0.55 + 0.45 * (1 - progress))

        drawFourPointStar(s.x, s.y, radius, s.rotation, s.color, alpha)
      }

      frameId = window.requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('click', handleClick, { passive: true })
    frameId = window.requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('click', handleClick)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="ambient-canvas fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const scrollTimerRef = useRef(null)

  useEffect(() => () => {
    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current)
    }
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const handleMobileNavClick = (event, targetId) => {
    event.preventDefault()
    closeMenu()

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current)
    }

    scrollTimerRef.current = window.setTimeout(() => {
      const target = document.getElementById(targetId)
      if (!target) return
      const navbarHeight = headerRef.current?.offsetHeight ?? 0
      const elementTop = target.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: Math.max(0, elementTop - navbarHeight),
        behavior: 'smooth',
      })
    }, 150)
  }

  return (
    <header ref={headerRef} className="site-header z-50 pointer-events-auto">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Shwe Sin Phoo Lwin, home">
          <span className="wordmark-mark">S</span>
          <span>shwe<span className="wordmark-dot">.</span></span>
        </a>

        <div className="desktop-nav">
          {navLinks.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="nav-link">
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="nav-social"
            href={portfolioData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Shwe Sin Phoo Lwin on GitHub"
            title="GitHub"
          >
            <SiGithub aria-hidden="true" />
          </a>
          <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowUpRightIcon /></a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav z-50 pointer-events-auto"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
            >
              {navLinks.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="mobile-nav-link w-full"
                  onClick={(event) => handleMobileNavClick(event, id)}
                >
                  {label}<ArrowDownRight size={16} aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

function ArrowUpRightIcon() {
  return <ArrowDownRight size={15} className="arrow-up-right" aria-hidden="true" />
}

function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)
  const [typedPhrase, setTypedPhrase] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const phrase = typedPhrases[phraseIndex]
    const phraseComplete = typedPhrase === phrase
    const phraseEmpty = typedPhrase.length === 0
    const delay =
      !isDeleting && phraseComplete
        ? 1300
        : isDeleting && phraseEmpty
          ? 200
          : isDeleting
            ? 18
            : 35

    const timeout = window.setTimeout(() => {
      if (!isDeleting && phraseComplete) {
        setIsDeleting(true)
      } else if (isDeleting && phraseEmpty) {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % typedPhrases.length)
      } else if (isDeleting) {
        setTypedPhrase((prev) => prev.slice(0, -1))
      } else {
        setTypedPhrase(phrase.slice(0, typedPhrase.length + 1))
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [isDeleting, phraseIndex, typedPhrase])

  return (
    <section className="hero section-container bg-transparent px-5 sm:px-8" id="home">
      <div className="hero-copy flex flex-col items-center text-center lg:items-start lg:text-left">
        <Reveal>
          <div className="availability">
            <span className="availability-dot" />
            <span>{portfolioData.internshipStatus}</span>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name gradient-text">{portfolioData.name}</h1>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="typing-line">
            <span aria-hidden="true">
              <span className="typing-accent">{typedPhrase}</span>
              <span className="typing-cursor">|</span>
            </span>
            <span className="visually-hidden">{typedPhrases[phraseIndex]}</span>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="hero-actions justify-center lg:justify-start">
            <a href="#projects" className="button button-primary">
              View Projects <ArrowDownRight size={17} />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              download="Shwe_Sin_Phoo_Lwin_CV.pdf"
              className="button button-secondary"
            >
              Download CV <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-socials justify-center lg:justify-start">
            <a href={portfolioData.github} target="_blank" rel="noreferrer">
              <SiGithub aria-hidden="true" /> GitHub <ExternalLink size={13} />
            </a>
            <span className="social-separator" />
            <a href={`mailto:${portfolioData.email}`}>
              <Mail size={16} /> Email <ExternalLink size={13} />
            </a>
            <span className="social-separator" />
            <a href={portfolioData.telegramUrl} target="_blank" rel="noreferrer">
              <FaTelegramPlane aria-hidden="true" /> Telegram <ExternalLink size={13} />
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="hero-visual" delay={0.12}>
        <div className="hero-glow" aria-hidden="true" />
        <motion.div
          className="neon-frame-stage"
          whileHover={{ rotateX: -2.5, rotateY: 3.5, scale: 1.025 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        >
          <div className="neon-border-halo rounded-[2.5rem]" aria-hidden="true" />
          <div className="neon-border-frame w-40 h-40 sm:w-48 sm:h-48 lg:w-[300px] lg:h-[360px] rounded-[2.5rem]">
            <div className="neon-border-inner rounded-[2.5rem]">
              {!photoFailed ? (
                <img
                  className="hero-photo"
                  src={publicAsset(portfolioData.profileImage)}
                  alt="Portrait of Shwe Sin Phoo Lwin"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="hero-monogram" role="img" aria-label="Shwe Sin Phoo Lwin monogram">
                  <span>SS</span>
                  <i />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </Reveal>
    </section>
  )
}

function About() {
  return (
    <section className="section-container about-section bg-transparent px-5 sm:px-8 scroll-mt-20" id="about">
      <Reveal>
        <SectionHeading eyebrow="01 — A LITTLE ABOUT ME" title="Curiosity meets quality." />
      </Reveal>
      <div className="about-layout">
        <Reveal className="about-copy">
          <p>{portfolioData.bio}</p>
          <a href="#contact" className="text-link">More about working together <ArrowRight size={16} /></a>
        </Reveal>
        <div className="highlight-grid">
          {portfolioData.highlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.06}>
              <div className="highlight-card">
                <span className="highlight-value">{item.value}</span>
                <span className="highlight-label">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section-container skills-section bg-transparent px-5 sm:px-8 scroll-mt-20" id="skills">
      <Reveal>
        <SectionHeading
          eyebrow="02 — THE TOOLKIT"
          title="A broad base, a quality mindset."
          description="A multidisciplinary toolkit that helps me understand how software fits together—and where it can be better."
        />
      </Reveal>
      <div className="skills-grid">
        {portfolioData.skills.map((group, index) => {
          const Icon = iconMap[group.icon]
          return (
            <Reveal key={group.title} delay={index * 0.07}>
              <article className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={20} strokeWidth={1.7} /></span>
                  <span className="skill-count">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p className="skill-description">{group.description}</p>
                <div className="skill-tags">
                  {group.items.map((item) => <TechPill key={item} label={item} />)}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const projectNumber = String(portfolioData.projects.findIndex((item) => item.title === project.title) + 1).padStart(2, '0')
  const isFigmaProject = project.link?.includes('figma.com')
  const LinkIcon = isFigmaProject ? SiFigma : SiGithub

  return (
    <Reveal delay={(index % 3) * 0.06}>
      <motion.article className="project-card" whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
        <div className="project-content">
          <div className="project-card-top">
            <div className="project-categories">
              {project.categories.map((category) => <span key={category}>{category}</span>)}
            </div>
            <div className="project-top-meta">
              <span className="project-number">{projectNumber}</span>
              {project.badge && <span className="project-badge">{project.badge}</span>}
            </div>
          </div>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-tech">
            {project.technologies.map((technology) => <TechPill key={technology} label={technology} />)}
          </div>
          <div className="project-footer">
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                <LinkIcon aria-hidden="true" />
                {project.linkLabel ?? (isFigmaProject ? 'View in Figma' : 'View on GitHub')}
                <ExternalLink size={14} />
              </a>
            ) : (
              <span className="project-coming-soon">{project.badge}</span>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredProjects = activeCategory === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter((project) => project.categories.includes(activeCategory))

  return (
    <section className="section-container projects-section bg-transparent px-5 sm:px-8 scroll-mt-20" id="projects">
      <Reveal>
        <SectionHeading
          eyebrow="03 — SELECTED WORK"
          title="Projects built with purpose."
          description="From web apps to AI and mobile projects, each one taught me something new about building better experiences."
        />
      </Reveal>
      <div className="project-filter" role="group" aria-label="Filter projects by category">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            className={activeCategory === category ? 'filter-tab active' : 'filter-tab'}
            onClick={() => setActiveCategory(category)}
          >
            {category}
            {category === 'All' && <span className="filter-count">{portfolioData.projects.length}</span>}
          </button>
        ))}
      </div>
      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      <div className="projects-endnote">
        <span className="endnote-line" />
        <span>More ideas in progress</span>
        <span className="endnote-line" />
      </div>
    </section>
  )
}

function Education() {
  const [failedLogos, setFailedLogos] = useState({})

  return (
    <section className="section-container education-section bg-transparent px-5 sm:px-8 scroll-mt-20" id="education">
      <Reveal>
        <SectionHeading
          eyebrow="04 — LEARNING JOURNEY"
          title="The foundation behind the work."
          description="Growing through a blend of formal study, hands-on projects, and a habit of staying curious."
        />
      </Reveal>
      <div className="education-grid">
        {portfolioData.education.map((item, index) => {
          const Icon = iconMap[item.icon]
          return (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className={`education-card ${index === 0 ? 'education-primary' : ''}`}>
                <div className="education-card-top">
                  <div className="education-logo">
                    {item.logo && !failedLogos[item.logo] ? (
                      <img
                        src={publicAsset(item.logo)}
                        alt=""
                        onError={() => setFailedLogos((logos) => ({ ...logos, [item.logo]: true }))}
                      />
                    ) : (
                      <Icon size={21} aria-hidden="true" />
                    )}
                  </div>
                  {item.period && <span className="education-period">{item.period}</span>}
                </div>
                <div className="education-body">
                  <p className="education-detail">{item.detail}</p>
                  <h3>{item.title}</h3>
                  <p className="education-institution">{item.institution}</p>
                  {item.highlightValue ? (
                    <div className="education-cgpa">
                      <span className="education-cgpa-value">{item.highlightValue}</span>
                      <span className="education-cgpa-label">{item.highlightLabel}</span>
                    </div>
                  ) : (
                    item.badge && <span className="education-badge">{item.badge}</span>
                  )}
                  {item.note && <p className="education-note"><span />{item.note}</p>}
                </div>
                <span className="education-index">0{index + 1}</span>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function CopyControl({ value, label }) {
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => {
    if (copyState === 'idle') return undefined
    const timeout = window.setTimeout(() => setCopyState('idle'), 2400)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <div className="copy-control">
      <button
        type="button"
        className={`copy-button ${copyState}`}
        onClick={copyValue}
        aria-label={copyState === 'copied' ? `${label} copied` : `Copy ${label}`}
        title={copyState === 'error' ? 'Clipboard unavailable — select and copy the value manually' : `Copy ${label}`}
      >
        {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
        <span>{copyState === 'copied' ? 'Copied!' : copyState === 'error' ? 'Retry' : 'Copy'}</span>
      </button>
      <AnimatePresence>
        {copyState !== 'idle' && (
          <motion.span
            className={`copy-feedback ${copyState}`}
            role="status"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 2 }}
          >
            {copyState === 'copied' ? 'Copied!' : 'Copy failed'}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

function Contact() {
  return (
    <section className="contact-section bg-transparent scroll-mt-20" id="contact">
      <div className="section-container contact-container px-5 sm:px-8">
        <Reveal>
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow">05 — YOUR NEXT TEAMMATE?</p>
              <h2>Let&apos;s make<br /><span>something reliable.</span></h2>
              <p className="contact-intro">
                Open to internships and junior-level opportunities in QA, Software Testing, and IT.
                Feel free to reach out—I&apos;d love to hear what you&apos;re building!
              </p>
              <a className="button button-primary contact-cta" href={`mailto:${portfolioData.email}`}>
                Send an email <Send size={16} />
              </a>
            </div>
            <div className="contact-details">
              <div className="contact-detail-row with-copy">
                <span className="contact-detail-icon"><Mail size={17} /></span>
                <div><small>EMAIL</small><a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a></div>
                <CopyControl value={portfolioData.email} label="email" />
              </div>
              <div className="contact-detail-row with-copy">
                <span className="contact-detail-icon"><Phone size={17} /></span>
                <div><small>PHONE</small><a href={`tel:${portfolioData.phone.replaceAll('-', '')}`}>{portfolioData.phone}</a></div>
                <CopyControl value={portfolioData.phone} label="phone number" />
              </div>
              <div className="contact-detail-row with-copy">
                <span className="contact-detail-icon"><FaTelegramPlane aria-hidden="true" /></span>
                <div><small>TELEGRAM</small><a href={portfolioData.telegramUrl} target="_blank" rel="noreferrer">{portfolioData.telegram}</a></div>
                <CopyControl value={portfolioData.telegram} label="Telegram username" />
              </div>
              <div className="contact-detail-row with-copy">
                <span className="contact-detail-icon"><FaViber aria-hidden="true" /></span>
                <div><small>VIBER</small><a href={portfolioData.viberUrl}>{portfolioData.viber}</a></div>
                <CopyControl value={portfolioData.viber} label="Viber number" />
              </div>
              <div className="contact-detail-row">
                <span className="contact-detail-icon"><MapPin size={17} /></span>
                <div><small>LOCATION</small><span>{portfolioData.location}</span></div>
              </div>
              <div className="contact-detail-row with-external">
                <span className="contact-detail-icon"><SiGithub aria-hidden="true" /></span>
                <div><small>GITHUB</small><a href={portfolioData.github} target="_blank" rel="noreferrer">{portfolioData.githubLabel}</a></div>
                <ExternalLink size={14} className="contact-external" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer bg-transparent">
      <div className="section-container footer-inner px-5 sm:px-8">
        <p className="footer-copyright text-center text-sm md:text-base text-slate-400">
          © {portfolioData.copyrightYear} {portfolioData.name}
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolio-theme') ?? 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <div className="app-shell">
      <AmbientCanvas theme={theme} />
      <Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main className="relative z-10 bg-transparent">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
