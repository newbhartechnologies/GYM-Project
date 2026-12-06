import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import './styles.css'
import './club.css'

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(registration => {
    function showUpdate() {
      if (!registration.waiting || !navigator.serviceWorker.controller || document.querySelector('.update-button')) return
      const button = document.createElement('button')
      button.className = 'button primary update-button'
      button.textContent = 'Update Transformation Fitness & Gym'
      button.onclick = () => {
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
        registration.waiting?.postMessage('activate-update')
      }
      document.body.append(button)
    }
    registration.addEventListener('updatefound', () => registration.installing?.addEventListener('statechange', showUpdate))
    showUpdate()
  }).catch(console.warn)
}
