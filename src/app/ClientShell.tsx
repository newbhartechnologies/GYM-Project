'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'

const ClientApp = dynamic(
  () => import('./ClientApp').then((mod) => ({ default: mod.ClientApp })),
  { ssr: false }
)

export function ClientShell() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          function showUpdate() {
            if (
              !registration.waiting ||
              !navigator.serviceWorker.controller ||
              document.querySelector('.update-button')
            ) {
              return
            }
            const button = document.createElement('button')
            button.className = 'button primary update-button'
            button.textContent = 'Update Transformation Fitness & Gym'
            button.onclick = () => {
              navigator.serviceWorker.addEventListener(
                'controllerchange',
                () => location.reload(),
                { once: true }
              )
              registration.waiting?.postMessage('activate-update')
            }
            document.body.append(button)
          }
          registration.addEventListener('updatefound', () =>
            registration.installing?.addEventListener('statechange', showUpdate)
          )
          showUpdate()
        })
        .catch(console.warn)
    }
  }, [])

  return <ClientApp />
}
