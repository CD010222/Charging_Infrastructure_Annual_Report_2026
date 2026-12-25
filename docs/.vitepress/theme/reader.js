export function initReader() {
  const root = document.documentElement
  const menu = document.querySelector('#menu')
  const nav = document.querySelector('#chapters')
  const theme = document.querySelector('#theme')
  const controller = new AbortController()
  const listen = (node, event, handler) => node.addEventListener(event, handler, { signal: controller.signal })
  const menuOpen = open => {
    menu.setAttribute('aria-expanded', String(open))
    nav.classList.toggle('open', open)
  }

  listen(menu, 'click', () => {
    menuOpen(!nav.classList.contains('open'))
    if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true })
  })
  listen(document, 'click', e => {
    if (!menu.contains(e.target)) menuOpen(false)
  })
  listen(document, 'keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      menuOpen(false)
      menu.focus()
    }
  })
  listen(document, 'focusin', e => {
    if (!nav.contains(e.target) && e.target !== menu) menuOpen(false)
  })

  theme.setAttribute('aria-pressed', String(root.classList.contains('dark')))
  listen(theme, 'click', () => {
    const dark = root.classList.toggle('dark')
    theme.setAttribute('aria-pressed', String(dark))
    try { localStorage.setItem('ev-report-theme', dark ? 'dark' : 'light') } catch {}
  })

  const chapters = Array.from(nav.querySelectorAll('a'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  }))
  const header = document.querySelector('.site-header')
  let active
  function setChapter() {
    const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2
    const threshold = header.offsetHeight + 40
    const current = bottom ? chapters.at(-1) :
      chapters.findLast(({ section }) => section?.getBoundingClientRect().top <= threshold)
    if (current && active !== current.link) {
      active?.removeAttribute('aria-current')
      active = current.link
      active.setAttribute('aria-current', 'location')
    }
  }
  setChapter()
  listen(window, 'scroll', setChapter)
  listen(window, 'resize', setChapter)
  initViewer(listen)
  return () => controller.abort()
}

function initViewer(listen) {
  const viewer = document.querySelector('#viewer')
  const canvas = viewer.querySelector('#canvas')
  const image = viewer.querySelector('#detail')
  const fit = viewer.querySelector('#fit')
  const smaller = viewer.querySelector('#smaller')
  const larger = viewer.querySelector('#larger')
  let ratio, zoom, drag

  // Retain the position in the chart when changing magnification.
  function resize(next) {
    const x = (canvas.scrollLeft + canvas.clientWidth / 2) / canvas.scrollWidth
    const y = (canvas.scrollTop + canvas.clientHeight / 2) / canvas.scrollHeight
    zoom = Math.max(1, Math.min(8, next))
    const width = Math.min(canvas.clientWidth, canvas.clientHeight * ratio)
    image.style.width = Math.floor(width * zoom) + 'px'
    image.style.height = Math.floor(width * zoom / ratio) + 'px'
    canvas.scrollLeft = x * canvas.scrollWidth - canvas.clientWidth / 2
    canvas.scrollTop = y * canvas.scrollHeight - canvas.clientHeight / 2
    canvas.classList.toggle('zoomed', zoom > 1)
    fit.textContent = Math.round(zoom * 100) + '%'
    smaller.disabled = zoom === 1
    larger.disabled = zoom === 8
  }

  for (const link of document.querySelectorAll('a.preview')) {
    listen(link, 'click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const thumb = link.querySelector('img')
      ratio = Number(thumb.getAttribute('width')) / Number(thumb.getAttribute('height'))
      viewer.querySelector('#viewer-label').textContent = link.parentElement.querySelector('strong').textContent
      viewer.querySelector('#original').href = link.href
      image.alt = thumb.alt
      image.src = link.href
      viewer.showModal()
      resize(1)
    })
  }
  listen(viewer.querySelector('#close'), 'click', () => viewer.close())
  listen(viewer, 'click', e => {
    if (e.target === viewer || e.target === canvas) viewer.close()
  })
  listen(viewer, 'close', () => image.removeAttribute('src'))
  listen(larger, 'click', () => resize(zoom * 2))
  listen(smaller, 'click', () => resize(zoom / 2))
  listen(fit, 'click', () => resize(1))
  // At either zoom limit the triggering button becomes disabled and loses focus.
  listen(document, 'keydown', e => {
    if (!viewer.open || e.ctrlKey || e.metaKey) return
    if (e.key === '+' || e.key === '=') resize(zoom * 2)
    if (e.key === '-') resize(zoom / 2)
    if (e.key === '0') resize(1)
  })
  listen(window, 'resize', () => { if (viewer.open) resize(zoom) })

  // Touch uses native scrolling. Mouse users can drag a zoomed image.
  listen(image, 'pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || zoom === 1) return
    image.setPointerCapture(e.pointerId)
    drag = { x: e.clientX + canvas.scrollLeft, y: e.clientY + canvas.scrollTop }
  })
  listen(image, 'pointermove', e => {
    if (!drag) return
    canvas.scrollLeft = drag.x - e.clientX
    canvas.scrollTop = drag.y - e.clientY
  })
  listen(image, 'lostpointercapture', () => { drag = null })
}
