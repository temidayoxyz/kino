import './style.css'

/* ── Kino — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The cinema', href: 'index.html' },
  { key: 'program', label: 'Program', href: 'program.html' },
  { key: 'club', label: 'Film club', href: 'club.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/kino/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/kino/index.html" aria-label="Kino — home">
        <span class="brand-mark">K</span>
        <span class="brand-name">Kino<sup>Oslo</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-red" href="/kino/program.html">Program</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/kino/index.html" aria-label="Kino — home">
            <span class="brand-mark">K</span>
            <span class="brand-name">Kino<sup>Oslo</sup></span>
          </a>
          <p class="footer-tag">Oslo's last single-screen cinema — one screen, one projector, 35mm, and films nobody else will show. Since 1937.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The cinema</h4>
            <ul>
              <li><a href="/kino/index.html">Home</a></li>
              <li><a href="/kino/program.html">Program</a></li>
              <li><a href="/kino/club.html">The film club</a></li>
              <li><a href="/kino/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/kino/contact.html">Torggata 14, Oslo</a></li>
              <li><a href="mailto:kontor@kinooslo.no">kontor@kinooslo.no</a></li>
              <li><a href="tel:+4722334410">+47 22 33 44 10</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Tonight</h4>
            <ul>
              <li><span style="color:rgba(242,235,221,0.6)">Casablanca · 35mm · 19:00</span></li>
              <li><span style="color:rgba(242,235,221,0.6)">Doors open 30 minutes early</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Kino enkelkino. The projector has never been late.</span>
        <span class="projector">The lights dim at seven</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the booth reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Takk, ${name}. Your letter is in the booth — expect an answer before the next screening.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
