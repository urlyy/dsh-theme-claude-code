window.__ModuleLoader__.load({
  id: 'dsh-theme-claude-code',
  factory() {
    const SOURCE = 'dsh-theme-claude-code'
    const STYLE_ID = 'dsh-theme-claude-code-fonts'

    /* Warm neutral ramp replacing the bluish-gray static scale. */
    const STATIC = {
      '--dsw-static-neutral-bluish-00': '#FFFBF1',
      '--dsw-static-neutral-bluish-50': '#FBF6EB',
      '--dsw-static-neutral-bluish-55': '#F9F3E5',
      '--dsw-static-neutral-bluish-60': '#F7F1E2',
      '--dsw-static-neutral-bluish-75': '#F5EEDD',
      '--dsw-static-neutral-bluish-90': '#F2E9D8',
      '--dsw-static-neutral-bluish-100': '#EFE5D3',
      '--dsw-static-neutral-bluish-150': '#E9DFCC',
      '--dsw-static-neutral-bluish-200': '#E2D7C3',
      '--dsw-static-neutral-bluish-300': '#D4C7AE',
      '--dsw-static-neutral-bluish-310': '#CFC2A9',
      '--dsw-static-neutral-bluish-400': '#BCAE96',
      '--dsw-static-neutral-bluish-500': '#9F8F77',
      '--dsw-static-neutral-bluish-600': '#83735C',
      '--dsw-static-neutral-bluish-700': '#63523D',
      '--dsw-static-neutral-bluish-750': '#4F4130',
      '--dsw-static-neutral-bluish-800': '#403426',
      '--dsw-static-neutral-bluish-850': '#352B1E',
      '--dsw-static-neutral-bluish-875': '#2E2519',
      '--dsw-static-neutral-bluish-900': '#281F15',
      '--dsw-static-neutral-bluish-950': '#201A12',
      '--dsw-static-neutral-bluish-1000': '#100D08',

      '--dsw-static-neutral-00': '#FFFCF3',
      '--dsw-static-neutral-50': '#F8F2E6',
      '--dsw-static-neutral-100': '#F3EBDB',
      '--dsw-static-neutral-150': '#EBE3D3',
      '--dsw-static-neutral-200': '#E5DBC8',
      '--dsw-static-neutral-250': '#DACFBB',
      '--dsw-static-neutral-300': '#D2C6B0',
      '--dsw-static-neutral-400': '#AEA189',
      '--dsw-static-neutral-500': '#90836C',
      '--dsw-static-neutral-550': '#786C5A',
      '--dsw-static-neutral-600': '#695D4A',
      '--dsw-static-neutral-700': '#4E4536',
      '--dsw-static-neutral-800': '#352F24',
      '--dsw-static-neutral-850': '#2D271D',
      '--dsw-static-neutral-900': '#231E16',
      '--dsw-static-neutral-1000': '#110E0A',

      /* Terracotta accent (Claude orange) replacing the DeepSeek blue. */
      '--dsw-static-deepseek-50': '#FDF1E6',
      '--dsw-static-deepseek-100': '#FAE3D0',
      '--dsw-static-deepseek-200': '#F4CDB1',
      '--dsw-static-deepseek-300': '#EDB08C',
      '--dsw-static-deepseek-400': '#E59A74',
      '--dsw-static-deepseek-450': '#DF8760',
      '--dsw-static-deepseek-500': '#D97757',
      '--dsw-static-deepseek-600': '#BC5F40',
      '--dsw-static-deepseek-700': '#9A4A30',
      '--dsw-static-deepseek-800': '#65301F',
      '--dsw-static-deepseek-900': '#412115',
      '--dsw-static-deepseek-950': '#27130C',

      '--dsw-static-green-100': '#E9F0E4',
      '--dsw-static-green-400': '#86AC7C',
      '--dsw-static-green-500': '#5E8F59',
      '--dsw-static-green-500-a08': 'rgba(94, 143, 89, 0.08)',
      '--dsw-static-green-500-a12': 'rgba(94, 143, 89, 0.12)',
      '--dsw-static-green-900': '#24301F',

      '--dsw-static-red-50': '#FDF3F0',
      '--dsw-static-red-100': '#F8E2DC',
      '--dsw-static-red-400': '#E08472',
      '--dsw-static-red-400-a12': 'rgba(224, 132, 114, 0.12)',
      '--dsw-static-red-500': '#D26A57',
      '--dsw-static-red-600': '#B24A37',
      '--dsw-static-red-600-a08': 'rgba(178, 74, 55, 0.08)',
      '--dsw-static-red-900': '#3D1F18',

      '--dsw-static-amber-100': '#FEF5E7',
      '--dsw-static-amber-400': '#F7AD31',
      '--dsw-static-amber-500': '#F59E0B',
      '--dsw-static-amber-600': '#DD8629',
      '--dsw-static-amber-900': '#27241F',

      '--dsw-static-violet-400': '#B79BD6',
      '--dsw-static-violet-600': '#8F6BB5',

      '--dsw-static-blue-50': '#F2F5F7',
      '--dsw-static-blue-50p': '#EDF2F5',
      '--dsw-static-blue-75': '#E8EEF2',
      '--dsw-static-blue-100': '#DCE5EB',
      '--dsw-static-blue-300': '#B8C9D5',
      '--dsw-static-blue-400': '#8FA6B8',
      '--dsw-static-blue-450': '#7691A6',
      '--dsw-static-blue-500': '#5D7C93',
      '--dsw-static-blue-600': '#4A6679',
      '--dsw-static-blue-800': '#2F4452',
      '--dsw-static-blue-900': '#24384A',
      '--dsw-static-blue-950': '#16242F',
    }

    /* Flatten the warm cream ramp to the neutral paper scale of the
       Claude desktop app; keep the terracotta accents untouched. */
    const flatten = (hex) => {
      const n = parseInt(hex.slice(1), 16)
      const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
      const y = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b)
      const lift = (v) => Math.max(0, Math.min(255, v))
      return '#' + [lift(y + 3), lift(y + 2), lift(y)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
    }
    for (const key of Object.keys(STATIC)) {
      if (key.includes('neutral')) STATIC[key] = flatten(STATIC[key])
    }

    const LIGHT = {
      '--dsw-alias-border-l1': 'rgba(74, 57, 34, 0.07)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(74, 57, 34, 0.10)',
      '--dsw-alias-border-l2': 'rgba(74, 57, 34, 0.12)',
      '--dsw-alias-border-l3': 'rgba(74, 57, 34, 0.16)',
      '--dsw-alias-border-l4': 'rgba(74, 57, 34, 0.22)',
      '--dsw-alias-border-selected': 'rgba(217, 119, 87, 0.55)',
      '--dsw-alias-interactive-bg-hover': 'rgba(74, 57, 34, 0.055)',
      '--dsw-alias-interactive-bg-active': 'rgba(74, 57, 34, 0.10)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(217, 119, 87, 0.10)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(184, 78, 56, 0.07)',
      '--dsw-alias-bg-mask-drop': 'rgba(255, 255, 255, 0.72)',
      '--dsw-alias-bg-skeleton': 'rgba(74, 57, 34, 0.045)',
      '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #D97757 35%, transparent)',

      '--dsw-alias-trajectory-accent': '#C6603B',
      '--dsw-alias-label-primary-bluish': '#2E2418',
      '--dsw-alias-label-deep-diving': '#93482A',
      '--dsw-alias-label-deep-diving-shimmer': '#DDB9A3',
      '--dsw-alias-json-tree-hover': 'rgba(90, 70, 45, 0.05)',
      '--dsw-alias-json-tree-icon': '#7F725B',
      '--dsw-alias-json-tree-keyword': '#A84F2C',
      '--dsw-alias-json-tree-number': '#905C28',
      '--dsw-alias-json-tree-property': '#7A4E8A',
      '--dsw-alias-json-tree-punctuation': '#3C352A',
      '--dsw-alias-json-tree-string': '#6E7A38',
      '--dsw-alias-file-diff-added-bg': '#E6EFE0',
      '--dsw-alias-file-diff-added-gutter': '#EDF4E8',
      '--dsw-alias-file-diff-added-marker': '#4E8F5C',
      '--dsw-alias-file-diff-deleted-bg': '#F6E2DA',
      '--dsw-alias-file-diff-deleted-gutter': '#FBEDE8',
      '--dsw-alias-file-diff-deleted-marker': '#B8543C',
      '--dsw-alias-code-diff-added': 'rgba(94, 143, 89, 0.10)',
      '--dsw-alias-code-diff-deleted': 'rgba(178, 74, 55, 0.08)',
      '--dsw-alias-toast-bg': '#2E271E',
      '--dsw-alias-toast-label': '#F9F2E3',
      '--dsw-alias-toast-action': '#EFAA86',
      '--dsw-alias-tooltip-bg': '#2E271E',
      '--dsw-alias-tooltip-label': '#F9F2E3',
      '--dsw-alias-hovercard-bg': '#2E271E',
      '--dsw-specific-file-upload-track': 'rgba(74, 57, 34, 0.08)',
    }

    const DARK = {
      '--dsw-alias-border-l1': 'rgba(250, 236, 210, 0.07)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(250, 236, 210, 0.10)',
      '--dsw-alias-border-l2': 'rgba(250, 236, 210, 0.13)',
      '--dsw-alias-border-l3': 'rgba(250, 236, 210, 0.17)',
      '--dsw-alias-border-l4': 'rgba(250, 236, 210, 0.22)',
      '--dsw-alias-border-selected': 'rgba(229, 154, 116, 0.55)',
      '--dsw-alias-interactive-bg-hover': 'rgba(250, 236, 210, 0.065)',
      '--dsw-alias-interactive-bg-active': 'rgba(250, 236, 210, 0.11)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(229, 154, 116, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(226, 138, 112, 0.14)',
      '--dsw-alias-bg-mask-drop': 'rgba(40, 34, 26, 0.72)',
      '--dsw-alias-bg-skeleton': 'rgba(250, 236, 210, 0.07)',
      '--dsw-alias-bg-document-selection': 'color-mix(in srgb, #D97757 35%, transparent)',

      '--dsw-alias-trajectory-accent': '#E59A74',
      '--dsw-alias-label-primary-bluish': '#F8F0DF',
      '--dsw-alias-label-deep-diving': '#E59A74',
      '--dsw-alias-label-deep-diving-shimmer': '#EDBBA0',
      '--dsw-alias-json-tree-hover': 'rgba(245, 232, 210, 0.05)',
      '--dsw-alias-json-tree-icon': '#A39681',
      '--dsw-alias-json-tree-keyword': '#E6A07C',
      '--dsw-alias-json-tree-number': '#E3B680',
      '--dsw-alias-json-tree-property': '#C6A4D8',
      '--dsw-alias-json-tree-punctuation': '#E0D5C0',
      '--dsw-alias-json-tree-string': '#B3C489',
      '--dsw-alias-file-diff-added-bg': '#26301E',
      '--dsw-alias-file-diff-added-gutter': '#1D2717',
      '--dsw-alias-file-diff-added-marker': '#6BB982',
      '--dsw-alias-file-diff-deleted-bg': '#3E2318',
      '--dsw-alias-file-diff-deleted-gutter': '#2D1912',
      '--dsw-alias-file-diff-deleted-marker': '#E58068',
      '--dsw-alias-code-diff-added': 'rgba(107, 185, 130, 0.13)',
      '--dsw-alias-code-diff-deleted': 'rgba(229, 128, 104, 0.13)',
      '--dsw-alias-toast-bg': '#3A3226',
      '--dsw-alias-toast-label': '#F9F2E3',
      '--dsw-alias-toast-action': '#EFAA86',
      '--dsw-alias-tooltip-bg': '#3B3228',
      '--dsw-alias-tooltip-label': '#F9F2E3',
      '--dsw-alias-hovercard-bg': '#2E271E',
      '--dsw-specific-file-upload-track': 'rgba(74, 57, 34, 0.08)',
    }

    const FONT_CSS = [
      'html body {',
      "  --dsw-font-family: 'Inter', 'Segoe UI Variable Text', 'Segoe UI', 'Microsoft YaHei UI', 'PingFang SC', system-ui, sans-serif;",
      "  --ds-font-family-code: 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Consolas, 'Microsoft YaHei UI', monospace;",
      "  --dsw-font-family-brand: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Songti SC', serif;",
      '  --dsw-radius-xs: 3px;',
      '  --dsw-radius-sm: 6px;',
      '  --dsw-radius-md: 8px;',
      '  --dsw-radius-lg: 10px;',
      '  --dsw-radius-xl: 12px;',
      '  --dsw-radius-panel: 16px;',
      '  caret-color: #D97757;',
      '}',
      '::selection { background: rgba(217, 119, 87, 0.30); }',
    ].join('\n')

    /* Claude Code terminal details: a `>` gutter on the composer and a green
       caret. The composer carries stable data-composer-* hooks, so this does
       not depend on CSS-module class hashes. */
    const TERMINAL_CSS = [
      '[data-composer-card] :has(> [data-composer-input])::before {',
      "  content: '>';",
      '  position: absolute;',
      '  top: 4px;',
      '  left: 15px;',
      '  z-index: 1;',
      '  line-height: 24px;',
      '  font-weight: 600;',
      '  color: var(--dsw-alias-state-business-primary);',
      '  pointer-events: none;',
      '  user-select: none;',
      '}',
      '[data-composer-card] [data-composer-input] {',
      '  padding-left: 34px;',
      '  caret-color: #2F8F5B !important;',
      '}',
      '[data-composer-card] [data-composer-placeholder] { left: 34px; }',
      'body[data-ds-dark-theme] [data-composer-card] :has(> [data-composer-input])::before {',
      '  text-shadow: 0 0 10px rgba(223, 150, 119, 0.45);',
      '}',
      'body[data-ds-dark-theme] [data-composer-card] [data-composer-input] {',
      '  caret-color: #7EE787 !important;',
      '}',
    ].join('\n')

    const DOTS_CSS = `
.cd-think-host > span:not(.cd-think), .cd-think-host > svg { display: none !important; }
.cd-think { width: 16px; height: 16px; display: inline-block; flex: none; color: #D97757; }
.cd-think svg { display: block; width: 100%; height: 100%; overflow: visible; }
`

    const TAU = Math.PI * 2
    const dotCircle = (cx, cy, r) => ({ cx, cy, r })
    const dotsHosts = new Set()
    let dotsRaf = 0

    function defaultPose(n) {
      let t = 0.5 - 0.5 * Math.cos(TAU * n)
      t = t * t * (3 - 2 * t)
      const e = 16.2 + (11.2 - 16.2) * t
      const s = 4.2 + (2.85 - 4.2) * t
      return [dotCircle(24 - e, 24, s), dotCircle(24, 24, 2.85 + (4.15 - 2.85) * t), dotCircle(24 + e, 24, s)]
    }

    function searchPose(n) {
      return [0, 2 / 3, 1 / 3].map((t) => {
        const e = TAU * (n / 3 + t)
        const s = e + Math.PI / 6 * (1 - Math.cos(e)) + Math.PI / (6 * Math.sqrt(3)) * Math.sin(e)
        const r = (1 - Math.sin(s)) / 2
        return dotCircle(24 - 15.8 * Math.cos(s), 24, 4.15 - 2 * Math.pow(r, 3))
      })
    }

    function writePose(n) {
      return [0, 1, 2].map((i) => {
        const o = 6.95 + 17.05 * i
        const a = (n + 0.026 - i / 12 + 1) % 1
        if (a < 0.345) {
          const h = a / 0.345
          const d = Math.sin(Math.PI * h)
          const u = Math.max(0, (h - 0.72) / 0.28)
          return dotCircle(o, 28.65 - 15.48 * Math.pow(d, 1.35), 4.34 + 1.29 * d - 1.09 * u * u)
        }
        if (a < 0.686) {
          const h = (a - 0.345) / 0.341
          const d = Math.sin(Math.PI * h)
          const u = Math.max(0, (0.22 - h) / 0.22)
          return dotCircle(o, 28.65 - 13.5 * Math.pow(d, 1.35), 4.34 + 1.24 * d - 1.09 * u * u)
        }
        return dotCircle(o, 28.65, 4.34)
      })
    }

    function readPose(n) {
      return [30, 90, -30].map((t, e) => {
        const s = TAU * (n + 0.67 - e / 6)
        const r = Math.sin(s)
        const i = t * Math.PI / 180
        return dotCircle(24 + 15.24 * r * Math.cos(i), 24 + 15.24 * r * Math.sin(i), 0.7 + 4.18 * Math.abs(Math.sin(s + 0.134)))
      })
    }

    function codePose(n) {
      const t = Math.floor(n * 4)
      const e = Math.min(1, Math.max(0, n * 4 - t))
      const s = e * e * e * (e * (6 * e - 15) + 10)
      return [[-11.73, -11.9], [11.73, -11.9], [11.73, 11.9], [-11.73, 11.9]].map(([i, o], a) => {
        const h = a % 2
        const u = Math.floor((t + 1 - h) / 2) % 2 === 1 ? -1 : 1
        const S = i * u
        const m = o * u
        const M = t % 2 === h ? Math.PI * s : 0
        const b = h === 0 ? -1 : 1
        const v = Math.cos(M)
        const f = Math.sin(M)
        return dotCircle(24 + S * v - b * 0.1 * m * f, 24 + m * v + b * 0.81 * S * f, 4.4 + 0.34 * f * f)
      })
    }

    /* Port of corner-dots' "think" loop: three dots 120° apart on a pitching 3D ring. */
    function thinkPose(n) {
      const cycle = n < 0.5 ? 0 : 1
      const p = (n * 2) % 1
      const tau = Math.PI * 2
      const base = 2.475 - tau * (cycle + p - 0.383 * Math.sin(tau * p) / tau)
      const swing = Math.pow(Math.sin(Math.PI * p), 2) * Math.exp(-0.5 * Math.pow((p - 0.365) / 0.182, 2))
      const tilt = (cycle === 0 ? -37.37 : 32.05) * Math.PI * swing / 180
      const sn = Math.sin(tilt)
      const cs = Math.cos(tilt)
      const pose = []
      for (let i = 0; i < 3; i += 1) {
        const a = base + i * tau / 3
        const x = 16.26 * Math.cos(a)
        const y = 16.26 * Math.sin(a)
        const depth = -y * sn
        const persp = 64.27 / (64.27 - y * cs)
        pose.push({ cx: 24 + x * persp, cy: 24 + depth * persp, r: 3.62 * persp })
      }
      return pose
    }

    const DOT_STATES = {
      default: { period: 1.3333, pose: defaultPose },
      search: { period: 0.6667, pose: searchPose },
      write: { period: 2, pose: writePose },
      read: { period: 2, pose: readPose },
      code: { period: 2.5, pose: codePose },
      think: { period: 3.6667, pose: thinkPose },
    }

    function detectDotsState(el) {
      const flow = el.closest('[data-chat-flow]') || document
      const nodes = flow.querySelectorAll('[data-chat-node-key]')
      const last = nodes[nodes.length - 1]
      if (last === undefined) return 'default'
      const head = (last.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48)
      if (/^(搜索|检索|查找|Search|Grep|Glob)/i.test(head)) return 'search'
      if (/^(读取|Read|Open)/i.test(head)) return 'read'
      if (/^(编辑|写入|Edit|Write|Apply)/i.test(head)) return 'write'
      if (/^(运行命令|命令|终端|Run|Shell|Bash|Command)/i.test(head)) return 'code'
      if (/^(思考|Thinking|Reason)/i.test(head)) return 'think'
      if (/^(工具调用|Tool)/i.test(head)) {
        const tool = head.replace(/^(工具调用|Tool)\s*·?\s*/i, '').toLowerCase()
        if (/cheapshot|screenshot|image|截图/.test(tool)) return 'read'
        if (/search|grep|glob|web_search|搜索/.test(tool)) return 'search'
        if (/pwsh|bash|shell|command|终端/.test(tool)) return 'code'
        if (/read|open|读取/.test(tool)) return 'read'
        if (/write|edit|apply|写入|编辑/.test(tool)) return 'write'
      }
      return 'think'
    }

    function drawDots(host, t) {
      const svg = host.firstElementChild
      if (!svg) return
      const state = DOT_STATES[host.dataset.cdState] || DOT_STATES.default
      const u = (t / 1000 / state.period) % 1
      const pose = state.pose(u)
      for (let i = 0; i < svg.children.length; i += 1) {
        const dot = svg.children[i]
        if (i >= pose.length) {
          dot.setAttribute('display', 'none')
          continue
        }
        dot.removeAttribute('display')
        dot.setAttribute('cx', pose[i].cx.toFixed(2))
        dot.setAttribute('cy', pose[i].cy.toFixed(2))
        dot.setAttribute('rx', pose[i].r.toFixed(2))
        dot.setAttribute('ry', pose[i].r.toFixed(2))
      }
    }

    function startDots() {
      if (dotsRaf !== 0) return
      const loop = (t) => {
        dotsRaf = 0
        let alive = false
        for (const host of Array.from(dotsHosts)) {
          if (!host.isConnected) { dotsHosts.delete(host); continue }
          alive = true
          drawDots(host, t)
        }
        if (alive) dotsRaf = requestAnimationFrame(loop)
      }
      dotsRaf = requestAnimationFrame(loop)
    }

    function mountDots() {
      for (const el of document.querySelectorAll('[data-chat-running]')) {
        if (el.querySelector('.cd-think')) continue
        const still = el.querySelector('span[aria-hidden="true"] > svg')
        const icon = still ? still.parentElement : null
        if (icon === null) continue
        icon.classList.add('cd-think-host')
        const host = document.createElement('span')
        host.className = 'cd-think'
        host.setAttribute('aria-hidden', 'true')
        host.dataset.cdState = detectDotsState(el)
        const ns = 'http://www.w3.org/2000/svg'
        const svg = document.createElementNS(ns, 'svg')
        svg.setAttribute('viewBox', '0 0 48 48')
        for (let i = 0; i < 4; i += 1) {
          const dot = document.createElementNS(ns, 'ellipse')
          dot.setAttribute('fill', 'currentColor')
          svg.append(dot)
        }
        host.append(svg)
        icon.append(host)
        dotsHosts.add(host)
      }
      if (dotsHosts.size > 0) startDots()
    }

    function updateDotsStates() {
      for (const host of Array.from(dotsHosts)) {
        if (!host.isConnected) { dotsHosts.delete(host); continue }
        const running = host.closest('[data-chat-running]')
        if (running !== null) host.dataset.cdState = detectDotsState(running)
      }
    }

    function installDots() {
      const restoreStyle = installStyle(STYLE_ID + '-dots', DOTS_CSS)
      let timer = 0
      const sync = () => {
        if (timer !== 0) return
        timer = setTimeout(() => { timer = 0; mountDots(); updateDotsStates() }, 120)
      }
      sync()
      const observer = new MutationObserver(sync)
      observer.observe(document.body, { childList: true, subtree: true, characterData: true })
      const watchdog = setInterval(() => {
        if (dotsHosts.size > 0 && dotsRaf === 0) startDots()
      }, 1000)
      return () => {
        restoreStyle()
        observer.disconnect()
        if (timer !== 0) clearTimeout(timer)
        clearInterval(watchdog)
        for (const host of dotsHosts) {
          host.parentElement?.classList.remove('cd-think-host')
          host.remove()
        }
        dotsHosts.clear()
        if (dotsRaf !== 0) cancelAnimationFrame(dotsRaf)
        dotsRaf = 0
      }
    }

    const tokens = {}
    for (const [name, value] of Object.entries(STATIC)) tokens[name] = { light: value, dark: value }
    for (const [name, value] of Object.entries(LIGHT)) tokens[name] = { light: value, dark: DARK[name] }

    function fallbackCss() {
      const lines = []
      const push = (selector, mode) => {
        lines.push(selector + ' {')
        for (const [name, pair] of Object.entries(tokens)) lines.push('  ' + name + ': ' + pair[mode] + ';')
        lines.push('}')
      }
      push('body', 'light')
      push('body[data-ds-dark-theme]', 'dark')
      return lines.join('\n')
    }

    function installStyle(id, css) {
      const tag = document.createElement('style')
      tag.id = id
      tag.textContent = css
      document.head.append(tag)
      return () => tag.remove()
    }

    function apply(ctx) {
      ctx.effect(() => installStyle(STYLE_ID, FONT_CSS), 'claude-code-theme: typography')
      ctx.effect(() => installStyle(STYLE_ID + '-terminal', TERMINAL_CSS), 'claude-code-theme: terminal')
      ctx.effect(() => installDots(), 'claude-code-theme: corner dots')

      const theme = ctx.theme
      if (theme !== undefined && typeof theme.overrideTokens === 'function') {
        ctx.effect(() => theme.overrideTokens(SOURCE, tokens), 'claude-code-theme: tokens')
        return
      }
      ctx.effect(() => installStyle(STYLE_ID + '-fallback', fallbackCss()), 'claude-code-theme: tokens (css fallback)')
    }

    return { inject: ['theme'], apply }
  }
})
