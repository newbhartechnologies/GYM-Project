import { useEffect, useState } from 'react'

type InstallEvent = Event & {prompt():Promise<void>;userChoice:Promise<{outcome:string}>}
let pending:InstallEvent|null=null
const notify=()=>window.dispatchEvent(new Event('gym-install-availability'))

window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault()
  pending=event as InstallEvent
  notify()
})
window.addEventListener('appinstalled',()=>{pending=null;notify()})

export function InstallButton() {
  const [show,setShow]=useState(Boolean(pending))
  const [error,setError]=useState('')
  useEffect(()=>{
    const sync=()=>setShow(Boolean(pending))
    window.addEventListener('gym-install-availability',sync)
    return ()=>window.removeEventListener('gym-install-availability',sync)
  },[])
  return <>{show && <button className="button secondary" onClick={async()=>{
    const event=pending
    if(!event) return
    pending=null;notify();setError('')
    try{await event.prompt();await event.userChoice}catch{setError('Installation could not be started. Use your browser’s install menu.')}
  }}>Install app</button>}{error && <p role="status">{error}</p>}</>
}
