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
  ChevronDown,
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

const SILK_VERTEX_SHADER = `
  attribute vec2 aUv; // u in [-1.0, 1.0], v in [-1.0, 1.0]

  uniform mat4 uProj;
  uniform float uTime;
  uniform float uScrollOffset;
  uniform float uScrollTwist;
  uniform float uCamDist;
  uniform float uRibbonId;    // 0.0 = primary foreground, 1.0 = secondary counter-flow
  uniform float uZOffset;
  uniform float uPhase;
  uniform float uCurveScaleY;
  uniform float uCurveBiasY;
  uniform float uNarrow;      // 0.0 on desktop (aspect >= 1.1) -> 1.0 on mobile portrait (aspect <= 0.5)
  uniform vec2 uPointer;
  uniform float uPointerAmt;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;

  // Single sculptural 3D silk ribbon with smooth narrow/mobile framing (desktop unchanged at uNarrow=0)
  vec3 evalSpine(float u, float t) {
    float xSpan = mix(3.9, 1.95, uNarrow);
    float x = u * xSpan;
    float breeze = uPointerAmt * exp(-pow((u - uPointer.x * 0.48) * 2.2, 2.0));

    // Smoothly blend desktop lower-left sweep into balanced full-twist mobile sweep
    float desktopRise = smoothstep(-0.20, 0.85, u);
    float mobileRise = smoothstep(-0.65, 0.65, u);
    float rise = mix(desktopRise, mobileRise, uNarrow);
    float desktopBase = mix(-1.18, -0.15, desktopRise);
    float mobileBase = mix(-0.52, 0.62, mobileRise);
    float yBase = mix(desktopBase, mobileBase, uNarrow);
    float waveAmp = mix(0.18, 0.24, uNarrow);

    float y = (yBase
            + waveAmp * sin(u * 2.5 - t * 0.44 + uPhase)
            + 0.08 * cos(u * 4.3 + t * 0.30 - uPhase * 0.6)
            + 0.04 * sin(u * 6.0 - t * 0.52)) * uCurveScaleY
            + uCurveBiasY
            + uScrollOffset
            + breeze * uPointer.y * 0.18;
    float z = 0.58 * cos(u * 2.1 - t * 0.38)
            + 0.18 * sin(u * 3.8 + t * 0.32)
            + uZOffset
            + breeze * 0.14;
    return vec3(x, y, z);
  }

  // Smooth Frenet-style twisted silk surface with organic billowing edge ripples
  vec3 evalSilk(float u, float v, float t) {
    vec3 P = evalSpine(u, t);
    vec3 T = normalize(evalSpine(u + 0.01, t) - evalSpine(u - 0.01, t));
    vec3 B = normalize(cross(T, vec3(0.0, 0.0, 1.0)));
    vec3 N0 = normalize(cross(B, T));

    float twist = u * 2.45 + 0.85 * sin(u * 1.8 - t * 0.46) + uScrollTwist;

    vec3 W = B * cos(twist) + N0 * sin(twist);
    vec3 H = -B * sin(twist) + N0 * cos(twist);

    float halfWidth = (0.29 + 0.07 * sin(u * 2.4 - t * 0.42)) * mix(1.0, 0.72, uNarrow);

    float billow = 0.13 * sin(v * 2.2 + u * 3.2 - t * 0.95) + 0.06 * cos(v * 1.57);
    return P + W * (v * halfWidth) + H * billow;
  }

  void main() {
    float u = aUv.x;
    float v = aUv.y;
    float t = uTime;

    vec3 pos = evalSilk(u, v, t);
    vec3 dU = evalSilk(u + 0.005, v, t) - evalSilk(u - 0.005, v, t);
    vec3 dV = evalSilk(u, v + 0.01, t) - evalSilk(u, v - 0.01, t);
    vec3 normal = normalize(cross(dU, dV));

    vec3 viewPos = pos - vec3(0.0, 0.0, uCamDist);
    vNormal = normal;
    vViewPos = viewPos;
    vUv = aUv;

    gl_Position = uProj * vec4(viewPos, 1.0);
  }
`

const SILK_FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif

  uniform float uTheme;
  uniform float uDepthShade; // 1.0 for foreground Ribbon 1, 0.80 for deeper Ribbon 2
  uniform vec2 uLightShift;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec2 vUv;

  void main() {
    vec3 N = gl_FrontFacing ? normalize(vNormal) : -normalize(vNormal);
    vec3 V = normalize(-vViewPos);

    // Subtle desktop pointer lighting shift (single pass, zero loops)
    vec3 L1 = normalize(vec3(-0.48 + uLightShift.x * 0.40, 0.64 + uLightShift.y * 0.28, 0.62));
    vec3 L2 = normalize(vec3(0.64 - uLightShift.x * 0.24, -0.40 - uLightShift.y * 0.16, 0.46));
    vec3 H1 = normalize(L1 + V);

    float wrapKey = clamp((dot(N, L1) + 0.56) / 1.56, 0.0, 1.0);
    float softKey = pow(wrapKey, 1.26);
    float fillTerm = clamp((dot(N, L2) + 0.52) / 1.52, 0.0, 1.0) * 0.34;
    float fresnel = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 2.5);
    float crestSheen = pow(max(dot(N, H1), 0.0), 8.5) * (0.40 + 0.60 * wrapKey);

    // ---- DARK MODE: Smoky Lavender-Gray (+15% lavender undertone, zero white glare) ----
    vec3 dCharcoal = vec3(0.137, 0.118, 0.169); // #231E2B charcoal plum-gray
    vec3 dFold     = vec3(0.192, 0.165, 0.235); // #312A3C deep shadow fold
    vec3 dSlateLo  = vec3(0.263, 0.231, 0.322); // #433B52 smoky slate-lavender
    vec3 dSlateHi  = vec3(0.353, 0.314, 0.431); // #5A506E slate-lavender mid drape
    vec3 dTaupeLo  = vec3(0.478, 0.431, 0.569); // #7A6E91 dusty lavender-gray
    vec3 dTaupeHi  = vec3(0.545, 0.498, 0.639); // #8B7FA3 primary silk body
    vec3 dHero     = vec3(0.647, 0.600, 0.741); // #A599BD soft smoky lavender-gray crest
    vec3 dPeak     = vec3(0.741, 0.698, 0.831); // #BDB2D4 gentle peak on narrow ridges

    float tone = clamp(softKey * 0.88 + fillTerm * 0.26, 0.0, 1.0);
    vec3 dCol = mix(dCharcoal, dFold, smoothstep(0.05, 0.24, tone));
    dCol = mix(dCol, dSlateLo, smoothstep(0.18, 0.38, tone));
    dCol = mix(dCol, dSlateHi, smoothstep(0.32, 0.54, tone));
    dCol = mix(dCol, dTaupeLo, smoothstep(0.46, 0.68, tone));
    dCol = mix(dCol, dTaupeHi, smoothstep(0.60, 0.84, tone));

    // Signature #A599BD satin crest sheen peaking gently at #BDB2D4
    float sheenMix = clamp(crestSheen * 0.62 + fresnel * 0.42, 0.0, 1.0);
    vec3 dSheenCol = mix(dHero, dPeak, smoothstep(0.48, 0.96, crestSheen * 0.92 + fresnel * 0.26));
    dCol = mix(dCol, dSheenCol, sheenMix * 0.74);
    dCol = min(dCol, dPeak);

    // Deeper atmospheric shading (~82%) on Ribbon 2 for clean 3D depth separation
    dCol *= uDepthShade;

    // ---- LIGHT MODE: Rich Sculptural Soft Lavender Silk (#5C4794 -> #CFC4F2) ----
    vec3 lCrevice = vec3(0.361, 0.278, 0.580); // #5C4794 deepest fold shadow
    vec3 lFold    = vec3(0.443, 0.357, 0.690); // #715BB0 sculpted lavender-violet fold
    vec3 lBodyLo  = vec3(0.557, 0.475, 0.800); // #8E79CC rich soft lavender body
    vec3 lBodyHi  = vec3(0.643, 0.565, 0.859); // #A490DB soft lavender body highlight
    vec3 lRim     = vec3(0.494, 0.408, 0.749); // #7E68BF subtle grazing rim contour
    vec3 lCrestLo = vec3(0.741, 0.690, 0.910); // #BDB0E8 luminous pastel lavender sheen
    vec3 lCrestHi = vec3(0.812, 0.769, 0.949); // #CFC4F2 strict upper cap (never white)

    vec3 lCol = mix(lCrevice, lFold, smoothstep(0.06, 0.28, tone));
    lCol = mix(lCol, lBodyLo, smoothstep(0.22, 0.50, tone));
    lCol = mix(lCol, lBodyHi, smoothstep(0.44, 0.78, tone));

    vec3 lSheenCol = mix(lCrestLo, lCrestHi, smoothstep(0.42, 0.94, crestSheen * 0.90 + softKey * 0.24));
    lCol = mix(lCol, lSheenCol, clamp(crestSheen * 0.58 + smoothstep(0.66, 0.96, tone) * 0.34, 0.0, 0.76));
    // Deepen outer grazing contour subtly so the 3D silhouette pops cleanly on white
    lCol = mix(lCol, lRim, fresnel * 0.42);
    lCol = min(lCol, lCrestHi);

    // Crisp solid silk (0.95) with razor-thin 0.02 AA edge polish along vUv.y
    float edgePolish = smoothstep(1.0, 0.96, abs(vUv.y));
    float alpha = 0.95 * edgePolish;

    vec3 finalCol = mix(dCol, lCol, uTheme);
    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), alpha);
  }
`

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

// Shared static strip mesh: u in [-1.0, 1.0] (220 segs), v in [-1.0, 1.0] (36 segs)
function buildSilkGrid(uSegs = 220, vSegs = 36) {
  const cols = vSegs + 1
  const rows = uSegs + 1
  const uvs = new Float32Array(rows * cols * 2)
  const indices = new Uint16Array(uSegs * vSegs * 6)

  let vPtr = 0
  for (let i = 0; i < rows; i += 1) {
    const u = (i / uSegs) * 2 - 1
    for (let j = 0; j < cols; j += 1) {
      uvs[vPtr++] = u
      uvs[vPtr++] = (j / vSegs) * 2 - 1
    }
  }

  let iPtr = 0
  for (let i = 0; i < uSegs; i += 1) {
    for (let j = 0; j < vSegs; j += 1) {
      const a = i * cols + j
      const b = (i + 1) * cols + j
      const c = a + 1
      const d = b + 1
      indices[iPtr++] = a
      indices[iPtr++] = b
      indices[iPtr++] = c
      indices[iPtr++] = b
      indices[iPtr++] = d
      indices[iPtr++] = c
    }
  }

  return { uvs, indices }
}

// Standard perspective projection matrix (column-major)
function writePerspective(out, fovY, aspect, near, far) {
  const f = 1 / Math.tan(fovY * 0.5)
  const invRange = 1 / (near - far)
  out[0] = f / Math.max(aspect, 0.001)
  out[1] = 0
  out[2] = 0
  out[3] = 0

  out[4] = 0
  out[5] = f
  out[6] = 0
  out[7] = 0

  out[8] = 0
  out[9] = 0
  out[10] = (far + near) * invRange
  out[11] = -1

  out[12] = 0
  out[13] = 0
  out[14] = 2 * far * near * invRange
  out[15] = 0
}

const COMPOSITOR_LAYER_STYLE = {
  willChange: 'transform',
  transform: 'translateZ(0)',
  backfaceVisibility: 'hidden',
}

// Render strictly ONE clean sculptural 3D silk ribbon (Ribbon 1 only)
const RIBBON_PASSES = [
  {
    id: 0.0,
    zOffset: 0.0,
    phase: 0.0,
    speed: 1.0,
    depthShade: 1.0,
    scrollMult: 1.0,
    deskScaleY: 1.0,
    deskBiasY: 0.0,
    mobScaleY: 0.62,
    mobBiasY: -0.66,
  },
]

function AmbientCanvas({ theme }) {
  const canvasRef = useRef(null)
  const targetThemeRef = useRef(theme === 'light' ? 1 : 0)
  const animStateRef = useRef({
    scrollNorm: 0,
    targetScrollNorm: 0,
    pointerX: 0,
    pointerY: 0,
    targetPointerX: 0,
    targetPointerY: 0,
    pointerActive: 0,
    targetPointerActive: 0,
    maxScroll: 0,
    elapsed: 0,
    currentTheme: theme === 'light' ? 1 : 0,
  })
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    targetThemeRef.current = theme === 'light' ? 1 : 0
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      depth: true,
      stencil: false,
      powerPreference: 'default',
      preserveDrawingBuffer: false,
    })

    if (!gl) {
      setWebglFailed(true)
      return undefined
    }

    const vertShader = compileShader(gl, gl.VERTEX_SHADER, SILK_VERTEX_SHADER)
    const fragShader = compileShader(gl, gl.FRAGMENT_SHADER, SILK_FRAGMENT_SHADER)
    if (!vertShader || !fragShader) {
      if (vertShader) gl.deleteShader(vertShader)
      if (fragShader) gl.deleteShader(fragShader)
      setWebglFailed(true)
      return undefined
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vertShader)
      gl.deleteShader(fragShader)
      setWebglFailed(true)
      return undefined
    }

    gl.attachShader(program, vertShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vertShader)
      gl.deleteShader(fragShader)
      setWebglFailed(true)
      return undefined
    }

    gl.useProgram(program)

    // Upload ONE shared static 220 x 36 strip mesh once on mount
    const grid = buildSilkGrid(220, 36)

    const uvBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, grid.uvs, gl.STATIC_DRAW)
    const uvLoc = gl.getAttribLocation(program, 'aUv')
    gl.enableVertexAttribArray(uvLoc)
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0)

    const indexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, grid.indices, gl.STATIC_DRAW)

    const uProj = gl.getUniformLocation(program, 'uProj')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uScrollOffset = gl.getUniformLocation(program, 'uScrollOffset')
    const uScrollTwist = gl.getUniformLocation(program, 'uScrollTwist')
    const uCamDist = gl.getUniformLocation(program, 'uCamDist')
    const uRibbonId = gl.getUniformLocation(program, 'uRibbonId')
    const uZOffset = gl.getUniformLocation(program, 'uZOffset')
    const uPhase = gl.getUniformLocation(program, 'uPhase')
    const uCurveScaleY = gl.getUniformLocation(program, 'uCurveScaleY')
    const uCurveBiasY = gl.getUniformLocation(program, 'uCurveBiasY')
    const uNarrow = gl.getUniformLocation(program, 'uNarrow')
    const uPointer = gl.getUniformLocation(program, 'uPointer')
    const uPointerAmt = gl.getUniformLocation(program, 'uPointerAmt')
    const uTheme = gl.getUniformLocation(program, 'uTheme')
    const uDepthShade = gl.getUniformLocation(program, 'uDepthShade')
    const uLightShift = gl.getUniformLocation(program, 'uLightShift')

    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LEQUAL)
    gl.depthMask(true)
    gl.disable(gl.CULL_FACE)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    const projMat = new Float32Array(16)
    const state = animStateRef.current
    state.currentTheme = targetThemeRef.current

    let viewW = window.innerWidth
    let viewH = window.innerHeight
    let frameId = 0
    let isRunning = false
    let prevTime = 0

    const FOV_Y = (45 * Math.PI) / 180
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = motionQuery.matches

    const updateMaxScroll = () => {
      state.maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    }

    const readScrollNorm = () => (
      state.maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / state.maxScroll)) : 0
    )

    const resize = () => {
      viewW = window.innerWidth
      viewH = window.innerHeight
      const isMobile = viewW < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5)
      const width = Math.max(1, Math.round(viewW * dpr))
      const height = Math.max(1, Math.round(viewH * dpr))
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
      writePerspective(projMat, FOV_Y, width / height, 0.5, 24.0)
      gl.uniformMatrix4fv(uProj, false, projMat)
      updateMaxScroll()
    }

    const render = (timeSec) => {
      const aspect = viewW / Math.max(viewH, 1)
      const narrow = Math.max(0, Math.min(1, (1.1 - aspect) / (1.1 - 0.5)))
      const camZ = 4.2 + (4.65 - 4.2) * narrow
      const pWeight = viewW < 768 ? 0 : 1
      const baseScrollOffset = Math.sin(state.scrollNorm * Math.PI) * 0.22 - (state.scrollNorm - 0.5) * 0.12
      const scrollTwist = state.scrollNorm * 1.45

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(uCamDist, camZ)
      gl.uniform1f(uNarrow, narrow)
      gl.uniform1f(uTheme, state.currentTheme)
      gl.uniform2f(uPointer, state.pointerX * pWeight, state.pointerY * pWeight)
      gl.uniform1f(uPointerAmt, pWeight ? state.pointerActive : 0)
      gl.uniform2f(uLightShift, state.pointerX * pWeight, state.pointerY * pWeight)

      for (let i = 0; i < RIBBON_PASSES.length; i += 1) {
        const rb = RIBBON_PASSES[i]
        gl.uniform1f(uRibbonId, rb.id)
        gl.uniform1f(uZOffset, rb.zOffset)
        gl.uniform1f(uPhase, rb.phase)
        gl.uniform1f(uTime, timeSec * rb.speed)
        gl.uniform1f(uScrollOffset, baseScrollOffset * rb.scrollMult)
        gl.uniform1f(uScrollTwist, scrollTwist * rb.scrollMult)
        gl.uniform1f(uCurveScaleY, 1.0)
        gl.uniform1f(uCurveBiasY, 0.0)
        gl.uniform1f(uDepthShade, rb.depthShade)

        gl.drawElements(gl.TRIANGLES, grid.indices.length, gl.UNSIGNED_SHORT, 0)
      }
    }

    const tick = (now) => {
      if (!isRunning) return
      const dt = prevTime ? Math.min((now - prevTime) / 1000, 0.05) : 0.016
      prevTime = now

      if (!prefersReducedMotion) {
        state.elapsed += dt
      }

      const pointerDamp = 1 - Math.exp(-dt * 4.5)
      const activeDamp = 1 - Math.exp(-dt * 3.0)
      const scrollDamp = 1 - Math.exp(-dt * 4.0)
      const themeDamp = 1 - Math.exp(-dt * 6.5)

      state.pointerX += (state.targetPointerX - state.pointerX) * pointerDamp
      state.pointerY += (state.targetPointerY - state.pointerY) * pointerDamp
      state.pointerActive += (state.targetPointerActive - state.pointerActive) * activeDamp
      state.scrollNorm += (state.targetScrollNorm - state.scrollNorm) * scrollDamp
      state.currentTheme += (targetThemeRef.current - state.currentTheme) * themeDamp

      render(state.elapsed)
      frameId = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (isRunning || document.hidden) return
      isRunning = true
      prevTime = 0
      frameId = window.requestAnimationFrame(tick)
    }

    const stop = () => {
      isRunning = false
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch' || viewW < 768) return
      const nx = (event.clientX / Math.max(viewW, 1)) * 2 - 1
      const ny = 1 - (event.clientY / Math.max(viewH, 1)) * 2
      state.targetPointerX = Math.max(-1, Math.min(1, nx))
      state.targetPointerY = Math.max(-1, Math.min(1, ny))
      state.targetPointerActive = 1
    }

    const handlePointerLeave = () => {
      state.targetPointerActive = 0
    }

    const handleScroll = () => {
      state.targetScrollNorm = readScrollNorm()
    }

    const handleResize = () => {
      resize()
      state.targetScrollNorm = readScrollNorm()
      if (!isRunning) render(state.elapsed)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop()
      } else {
        updateMaxScroll()
        state.targetScrollNorm = readScrollNorm()
        start()
      }
    }

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches
      if (!isRunning) render(state.elapsed)
    }

    const handleContextLost = (event) => {
      event.preventDefault()
      stop()
      setWebglFailed(true)
    }

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateMaxScroll()
        state.targetScrollNorm = readScrollNorm()
      })
      resizeObserver.observe(document.documentElement)
    }

    resize()
    state.targetScrollNorm = readScrollNorm()
    state.scrollNorm = state.targetScrollNorm
    render(state.elapsed)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.addEventListener?.('change', handleMotionChange)
    canvas.addEventListener('webglcontextlost', handleContextLost)

    if (!document.hidden) {
      start()
    }

    return () => {
      stop()
      resizeObserver?.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionQuery.removeEventListener?.('change', handleMotionChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      gl.deleteBuffer(uvBuffer)
      gl.deleteBuffer(indexBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertShader)
      gl.deleteShader(fragShader)
    }
  }, [])

  const isLight = theme === 'light'

  return (
    <div
      className="ambient-canvas fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
      style={COMPOSITOR_LAYER_STYLE}
    >
      {/* Subtle monochrome smoky backdrop & WebGL fallback */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 56% at 52% 48%, rgba(152, 144, 162, 0.08) 0%, #070B14 70%)',
          opacity: isLight ? 0 : 1,
          transition: 'opacity 320ms ease',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 56% at 52% 48%, #FFFFFF 0%, #FAF8FF 72%, #EFECEF 100%)',
          opacity: isLight ? 1 : 0,
          transition: 'opacity 320ms ease',
        }}
      />
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          className="relative block w-full h-full pointer-events-none"
          style={{
            opacity: isLight ? 0.82 : 0.84,
            transition: 'opacity 320ms ease',
          }}
        />
      )}
    </div>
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
  const [isScrolled, setIsScrolled] = useState(() => (
    typeof window !== 'undefined' ? window.scrollY > 24 : false
  ))
  const [activeSection, setActiveSection] = useState('')
  const activeSectionRef = useRef('')
  const headerRef = useRef(null)
  const scrollTimerRef = useRef(null)

  useEffect(() => {
    let lastScrolled = window.scrollY > 24
    let rafId = 0
    const sectionIds = navLinks.map(([, id]) => id)

    const updateActiveSection = () => {
      rafId = 0
      const nextScrolled = window.scrollY > 24
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled
        setIsScrolled(nextScrolled)
      }

      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
      if (!sections.length) return

      const triggerY = Math.min(window.innerHeight * 0.32, 220)
      const firstSectionTop = sections[0].getBoundingClientRect().top + window.scrollY
      let nextId = ''

      if (window.scrollY < firstSectionTop - triggerY) {
        nextId = ''
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        nextId = sections[sections.length - 1].id
      } else {
        for (const section of sections) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= triggerY && rect.bottom > 0) {
            nextId = section.id
          }
        }
      }

      if (nextId !== activeSectionRef.current) {
        activeSectionRef.current = nextId
        setActiveSection(nextId)
      }
    }

    const scheduleUpdate = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined') {
      const mainEl = document.querySelector('main')
      if (mainEl) {
        resizeObserver = new ResizeObserver(scheduleUpdate)
        resizeObserver.observe(mainEl)
      }
    }

    scheduleUpdate()

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver?.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current)
      }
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
      const capsuleBottom = headerRef.current?.querySelector('.nav-shell')?.getBoundingClientRect().bottom
      const navbarClearance = Math.round(capsuleBottom ?? headerRef.current?.offsetHeight ?? 76) + 12
      const elementTop = target.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: Math.max(0, elementTop - navbarClearance),
        behavior: 'smooth',
      })
    }, 150)
  }

  return (
    <header
      ref={headerRef}
      className="site-header fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none"
    >
      <nav
        className={`nav-shell${isScrolled ? ' is-scrolled' : ''} pointer-events-auto mx-auto max-w-5xl rounded-full px-3 sm:px-4 h-14 flex items-center justify-between transition-all duration-300`}
        aria-label="Main navigation"
      >
        <a className="wordmark shrink-0" href="#home" onClick={closeMenu} aria-label="Shwe Sin Phoo Lwin, home">
          <span className="wordmark-mark">S</span>
          <span>shwe<span className="wordmark-dot">.</span></span>
        </a>

        <div className="desktop-nav hidden md:flex items-center gap-1">
          {navLinks.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link${activeSection === id ? ' is-active' : ''} px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions flex items-center gap-2">
          <button
            type="button"
            className="theme-toggle nav-icon-btn w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            className="nav-contact hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 group"
            href="#contact"
          >
            <span>Let&apos;s talk</span>
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-toggle nav-icon-btn md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav md:hidden pointer-events-auto mt-2 mx-auto max-w-5xl rounded-2xl p-3 flex flex-col gap-1"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`mobile-nav-link${activeSection === id ? ' is-active' : ''} w-full`}
                onClick={(event) => handleMobileNavClick(event, id)}
              >
                <span>{label}</span>
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-nav-cta w-full mt-1.5"
              onClick={(event) => handleMobileNavClick(event, 'contact')}
            >
              <span>Let&apos;s talk</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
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
          <div className="hero-cta-stack inline-flex flex-col items-center gap-3.5 w-fit mx-auto lg:mx-0">
            <div className="hero-actions justify-center">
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
            <div className="hero-socials flex items-center justify-center gap-3">
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="hero-social-btn w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <SiGithub size={19} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${portfolioData.email}`}
                aria-label="Email"
                title="Email"
                className="hero-social-btn w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail size={19} aria-hidden="true" />
              </a>
              <a
                href={portfolioData.telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className="hero-social-btn w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaTelegramPlane size={19} aria-hidden="true" />
              </a>
            </div>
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
    <section className="section-container about-section bg-transparent px-5 sm:px-8 scroll-mt-24" id="about">
      <Reveal>
        <SectionHeading eyebrow="01 — A LITTLE ABOUT ME" title="Curiosity meets quality." />
      </Reveal>
      <div className="about-layout">
        <Reveal className="about-copy">
          <div className="about-bio-card rounded-2xl p-5 sm:p-6">
            <p className="text-left leading-[1.75]">{portfolioData.bio}</p>
          </div>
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
    <section className="section-container skills-section bg-transparent px-5 sm:px-8 scroll-mt-24" id="skills">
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
  const isGithubProject = project.link?.includes('github.com')
  const LinkIcon = isFigmaProject ? SiFigma : isGithubProject ? SiGithub : null

  return (
    <Reveal className="h-full" delay={(index % 3) * 0.06}>
      <motion.article className="project-card h-full flex flex-col" whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
        <div className="project-content">
          <div className="project-body flex-1 flex flex-col">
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
          </div>
          <div className="project-footer mt-auto pt-4">
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                {LinkIcon && <LinkIcon className="project-link-brand" aria-hidden="true" />}
                <span>{project.linkLabel ?? (isFigmaProject ? 'View in Figma' : 'View on GitHub')}</span>
                <ExternalLink size={14} aria-hidden="true" />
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
  const [showAll, setShowAll] = useState(false)
  const filteredProjects = activeCategory === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter((project) => project.categories.includes(activeCategory))
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6)

  return (
    <section className="section-container projects-section bg-transparent px-5 sm:px-8 scroll-mt-24" id="projects">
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
            onClick={() => {
              setActiveCategory(category)
              setShowAll(false)
            }}
          >
            {category}
            {category === 'All' && <span className="filter-count">{portfolioData.projects.length}</span>}
          </button>
        ))}
      </div>
      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      {filteredProjects.length > 6 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="projects-toggle-btn rounded-full px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 transition-all duration-200"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>{showAll ? 'Show less' : `Show all ${filteredProjects.length} projects`}</span>
            <ChevronDown
              size={16}
              className={`transition-transform duration-200${showAll ? ' rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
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
    <section className="section-container education-section bg-transparent px-5 sm:px-8 scroll-mt-24" id="education">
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

function CopyControl({ value, label, compact = false }) {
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
    <div className="copy-control shrink-0">
      <button
        type="button"
        className={`copy-button${compact ? ' copy-button-compact w-7 h-7 rounded-lg p-0' : ''} ${copyState}`}
        onClick={copyValue}
        aria-label={copyState === 'copied' ? `${label} copied` : `Copy ${label}`}
        title={copyState === 'error' ? 'Clipboard unavailable — select and copy the value manually' : copyState === 'copied' ? 'Copied!' : `Copy ${label}`}
      >
        {copyState === 'copied' ? <Check size={compact ? 13 : 15} /> : <Copy size={compact ? 13 : 15} />}
        {!compact && (
          <span>{copyState === 'copied' ? 'Copied!' : copyState === 'error' ? 'Retry' : 'Copy'}</span>
        )}
      </button>
      {compact ? (
        <span className="visually-hidden" role="status">
          {copyState === 'copied' ? `${label} copied` : copyState === 'error' ? 'Copy failed' : ''}
        </span>
      ) : (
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
      )}
    </div>
  )
}

function Contact() {
  return (
    <section className="contact-section bg-transparent scroll-mt-24" id="contact">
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
              <div className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><Mail size={15} aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>EMAIL</small>
                    <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
                  </div>
                </div>
                <CopyControl value={portfolioData.email} label="email" compact />
              </div>

              <div className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><Phone size={15} aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>PHONE</small>
                    <a href={`tel:${portfolioData.phone.replaceAll('-', '')}`}>{portfolioData.phone}</a>
                  </div>
                </div>
                <CopyControl value={portfolioData.phone} label="phone number" compact />
              </div>

              <div className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><FaTelegramPlane aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>TELEGRAM</small>
                    <a href={portfolioData.telegramUrl} target="_blank" rel="noreferrer">{portfolioData.telegram}</a>
                  </div>
                </div>
                <CopyControl value={portfolioData.telegram} label="Telegram username" compact />
              </div>

              <div className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><FaViber aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>VIBER</small>
                    <a href={portfolioData.viberUrl}>{portfolioData.viber}</a>
                  </div>
                </div>
                <CopyControl value={portfolioData.viber} label="Viber number" compact />
              </div>

              <div className="contact-row">
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><MapPin size={15} aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>LOCATION</small>
                    <span>{portfolioData.location}</span>
                  </div>
                </div>
              </div>

              <a
                href={portfolioData.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <div className="contact-row-main">
                  <span className="contact-detail-icon"><SiGithub aria-hidden="true" /></span>
                  <div className="contact-row-text">
                    <small>GITHUB</small>
                    <span>{portfolioData.githubLabel}</span>
                  </div>
                </div>
                <ExternalLink size={14} className="contact-external" aria-hidden="true" />
              </a>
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
