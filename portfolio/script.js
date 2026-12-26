const root = document.documentElement
const menu = document.querySelector('.menu')
const menuBtn = document.querySelector('.menu-btn')
const themeBtn = document.querySelector('.theme-btn')
const form = document.querySelector('.form')

function setTheme(theme) {
  root.dataset.theme = theme
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode'
}

function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

setTheme(savedTheme() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  setTheme(next)
  try {
    localStorage.setItem('theme', next)
  } catch {
    console.warn('Unable to save theme')
  }
})

function toggleMenu(open) {
  menu.classList.toggle('open', open)
  menuBtn.setAttribute('aria-expanded', open)
}

menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')))

menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) toggleMenu(false)
})

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const data = new FormData(form)
  const subject = encodeURIComponent(`Message from ${data.get('name')}`)
  const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`)
  location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`
})

document.getElementById('year').textContent = new Date().getFullYear()
