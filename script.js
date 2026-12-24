// Mobile navigation: show or hide the links and close the menu after choosing one.
const menuButton = document.querySelector('.menu-toggle')
const navigation = document.querySelector('#primary-nav')
const mobile = window.matchMedia('(max-width: 639px)')

function setMenu(open) {
  navigation.hidden = mobile.matches && !open
  menuButton.setAttribute('aria-expanded', String(mobile.matches && open))
}

menuButton.hidden = false
setMenu(false)
mobile.addEventListener('change', () => setMenu(false))
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true')
})
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a')
  if (!link || !mobile.matches) return
  document.querySelector(link.hash)?.querySelector('h2')?.setAttribute('tabindex', '-1')
  document.querySelector(link.hash)?.querySelector('h2')?.focus({ preventScroll: true })
  setMenu(false)
})
document.querySelector('.header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menuButton.focus()
  }
})

// Profile photo: show the initials underneath if the image cannot load.
const portrait = document.querySelector('.portrait img')
function showInitials() {
  portrait.hidden = true
}
portrait.addEventListener('error', showInitials)
if (portrait.complete && !portrait.naturalWidth) showInitials()

// Download CV: use the name, intro, email, and experience already written in the HTML.
const cvButton = document.querySelector('#download-cv')
cvButton.hidden = false
cvButton.addEventListener('click', () => {
  const name = document.querySelector('#intro-title').textContent.trim()
  const role = document.querySelector('.role').textContent.trim()
  const email = document.querySelector('#contact-email').getAttribute('href').replace('mailto:', '')
  const intro = document.querySelector('.tagline').textContent.trim()
  const jobs = [...document.querySelectorAll('.jobs li')].map((job) =>
    [...job.children].map((line) => line.textContent.trim()).join('\n')
  )
  const cv = [`${name} — ${role}`, email, intro, 'Experience', ...jobs].join('\n\n')
  const download = document.createElement('a')
  download.href = `data:text/plain;charset=utf-8,${encodeURIComponent(cv)}`
  download.download = `${name.toLowerCase().replace(/\s+/g, '-')}-resume.txt`
  download.click()
})

// Footer: keep the copyright year current.
document.querySelector('#footer-year').textContent = new Date().getFullYear()
