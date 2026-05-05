import './style.css'

const hamburger = document.querySelector('.hamburger')
const nav = document.querySelector('#site-nav')

hamburger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open')
  hamburger.setAttribute('aria-expanded', isOpen)
})
