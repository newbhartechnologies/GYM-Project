import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Dumbbell } from 'lucide-react'

export type EquipmentModelType = 'dumbbell' | 'barbell' | 'kettlebell' | 'rack' | 'cable' | 'treadmill'

function createKnurlTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#808080'
    ctx.fillRect(0, 0, 128, 128)
    for (let y = 0; y < 128; y += 4) {
      for (let x = 0; x < 128; x += 4) {
        const checker = ((x + y) / 4) % 2 === 0
        ctx.fillStyle = checker ? '#b8b8b8' : '#4a4a4a'
        ctx.fillRect(x, y, 2, 2)
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(8, 2)
  return tex
}

function buildEquipmentGroup(type: EquipmentModelType, knurlTex: THREE.Texture): THREE.Group {
  const group = new THREE.Group()

  const darkIron = new THREE.MeshStandardMaterial({
    color: 0x1a1a1d,
    roughness: 0.42,
    metalness: 0.88,
  })
  const brushedSteel = new THREE.MeshStandardMaterial({
    color: 0xb8bcc4,
    roughness: 0.22,
    metalness: 0.94,
  })
  const knurledGrip = new THREE.MeshStandardMaterial({
    color: 0x9ca3af,
    roughness: 0.36,
    metalness: 0.92,
    bumpMap: knurlTex,
    bumpScale: 0.03,
  })
  const orangeAccent = new THREE.MeshStandardMaterial({
    color: 0xff5c00,
    roughness: 0.28,
    metalness: 0.65,
    emissive: 0x331000,
    emissiveIntensity: 0.35,
  })
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x111113,
    roughness: 0.78,
    metalness: 0.12,
  })

  if (type === 'dumbbell') {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 24), knurledGrip)
    handle.rotation.z = Math.PI / 2
    group.add(handle)

    for (const side of [-1, 1]) {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 24), orangeAccent)
      collar.rotation.z = Math.PI / 2
      collar.position.x = side * 0.62
      group.add(collar)

      const innerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.36, 8), darkIron)
      innerHead.rotation.z = Math.PI / 2
      innerHead.position.x = side * 0.86
      group.add(innerHead)

      const outerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.24, 8), rubberMat)
      outerPlate.rotation.z = Math.PI / 2
      outerPlate.position.x = side * 1.15
      group.add(outerPlate)

      const trimRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 12, 8), orangeAccent)
      trimRing.rotation.y = Math.PI / 2
      trimRing.position.x = side * 1.28
      group.add(trimRing)

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 20), brushedSteel)
      cap.rotation.z = Math.PI / 2
      cap.position.x = side * 1.28
      group.add(cap)
    }
    group.rotation.set(0.28, -0.45, -0.18)
  } else if (type === 'barbell') {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.6, 20), knurledGrip)
    shaft.rotation.z = Math.PI / 2
    group.add(shaft)

    for (const side of [-1, 1]) {
      const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 20), brushedSteel)
      flange.rotation.z = Math.PI / 2
      flange.position.x = side * 1.05
      group.add(flange)

      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.82, 20), brushedSteel)
      sleeve.rotation.z = Math.PI / 2
      sleeve.position.x = side * 1.5
      group.add(sleeve)

      const plateBig = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.14, 32), rubberMat)
      plateBig.rotation.z = Math.PI / 2
      plateBig.position.x = side * 1.22
      group.add(plateBig)

      const plateStripe = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 10, 32), orangeAccent)
      plateStripe.rotation.y = Math.PI / 2
      plateStripe.position.x = side * 1.29
      group.add(plateStripe)

      const plateMid = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.11, 32), darkIron)
      plateMid.rotation.z = Math.PI / 2
      plateMid.position.x = side * 1.38
      group.add(plateMid)

      const lockCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 20), orangeAccent)
      lockCollar.rotation.z = Math.PI / 2
      lockCollar.position.x = side * 1.53
      group.add(lockCollar)
    }
    group.rotation.set(0.22, -0.5, -0.14)
  } else if (type === 'kettlebell') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 32, 24), darkIron)
    body.scale.set(1, 0.96, 0.95)
    body.position.y = -0.22
    group.add(body)

    const baseFlat = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.14, 28), rubberMat)
    baseFlat.position.y = -0.8
    group.add(baseFlat)

    const orangeBand = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.032, 12, 32), orangeAccent)
    orangeBand.rotation.x = Math.PI / 2
    orangeBand.position.y = 0.16
    group.add(orangeBand)

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.095, 16, 32, Math.PI * 1.15), brushedSteel)
    handle.position.y = 0.42
    handle.rotation.z = -Math.PI * 0.075
    group.add(handle)

    group.rotation.set(0.18, -0.55, 0)
  } else if (type === 'rack') {
    const postGeo = new THREE.BoxGeometry(0.12, 2.3, 0.12)
    const positions: [number, number][] = [
      [-0.85, -0.55],
      [0.85, -0.55],
      [-0.85, 0.55],
      [0.85, 0.55],
    ]
    for (const [x, z] of positions) {
      const post = new THREE.Mesh(postGeo, darkIron)
      post.position.set(x, 0, z)
      group.add(post)

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.22), orangeAccent)
      foot.position.set(x, -1.14, z)
      group.add(foot)
    }
    for (const x of [-0.85, 0.85]) {
      const bottomRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.2), darkIron)
      bottomRail.position.set(x, -1.08, 0)
      group.add(bottomRail)

      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.2), darkIron)
      topRail.position.set(x, 1.08, 0)
      group.add(topRail)

      const safetyArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.08), orangeAccent)
      safetyArm.position.set(x, -0.25, 0)
      group.add(safetyArm)
    }
    const pullupBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.72, 16), brushedSteel)
    pullupBar.rotation.z = Math.PI / 2
    pullupBar.position.set(0, 1.08, 0.55)
    group.add(pullupBar)

    const loadedBar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 16), brushedSteel)
    loadedBar.rotation.z = Math.PI / 2
    loadedBar.position.set(0, 0.35, 0.55)
    group.add(loadedBar)

    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 24), rubberMat)
      plate.rotation.z = Math.PI / 2
      plate.position.set(side * 1.0, 0.35, 0.55)
      group.add(plate)
    }
    group.scale.setScalar(0.82)
    group.rotation.set(0.15, -0.6, 0)
  } else if (type === 'cable') {
    for (const side of [-1, 1]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 0.36), darkIron)
      tower.position.set(side * 0.95, 0, -0.2)
      group.add(tower)

      const stack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.35, 0.24), rubberMat)
      stack.position.set(side * 0.95, -0.25, -0.2)
      group.add(stack)

      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.32), orangeAccent)
      pin.position.set(side * 0.95, -0.1, -0.18)
      group.add(pin)

      const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 20), orangeAccent)
      pulley.rotation.z = Math.PI / 2
      pulley.position.set(side * 0.78, 0.35, 0.15)
      group.add(pulley)
    }
    const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.22), darkIron)
    crossBeam.position.set(0, 1.06, -0.2)
    group.add(crossBeam)

    const archBar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.6, 16), brushedSteel)
    archBar.rotation.z = Math.PI / 2
    archBar.position.set(0, 0.96, 0.02)
    group.add(archBar)

    group.scale.setScalar(0.84)
    group.rotation.set(0.14, -0.5, 0)
  } else {
    // treadmill
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 2.2), darkIron)
    deck.position.set(0, -0.62, 0.1)
    deck.rotation.x = -0.05
    group.add(deck)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.04, 1.98), rubberMat)
    belt.position.set(0, -0.53, 0.12)
    belt.rotation.x = -0.05
    group.add(belt)

    for (const side of [-1, 1]) {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 2.15), orangeAccent)
      trim.position.set(side * 0.54, -0.55, 0.1)
      trim.rotation.x = -0.05
      group.add(trim)

      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.35, 0.12), darkIron)
      upright.position.set(side * 0.5, 0.06, -0.82)
      upright.rotation.x = 0.16
      group.add(upright)

      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.65, 12), brushedSteel)
      rail.rotation.x = Math.PI / 2
      rail.position.set(side * 0.5, 0.34, -0.45)
      group.add(rail)
    }

    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.42, 0.24), darkIron)
    consoleBox.position.set(0, 0.72, -0.68)
    consoleBox.rotation.x = -0.45
    group.add(consoleBox)

    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.26, 0.04), orangeAccent)
    screen.position.set(0, 0.73, -0.56)
    screen.rotation.x = -0.45
    group.add(screen)

    group.scale.setScalar(0.84)
    group.rotation.set(0.16, -0.68, 0)
  }

  return group
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export function EquipmentCanvas({
  model = 'dumbbell',
  interactive = false,
  scrollProgress = 0,
  className = '',
  label,
}: {
  model?: EquipmentModelType
  interactive?: boolean
  scrollProgress?: number
  className?: string
  label?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef(scrollProgress)
  const [webglSupported] = useState(detectWebGL)

  useEffect(() => {
    scrollRef.current = scrollProgress
  }, [scrollProgress])

  useEffect(() => {
    if (!webglSupported) return
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const width = Math.max(host.clientWidth, 260)
    const height = Math.max(host.clientHeight, 260)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50)
    camera.position.set(0, 0.25, 4.9)

    const ambient = new THREE.AmbientLight(0xffffff, 0.65)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xeef2ff, 2.4)
    keyLight.position.set(3.5, 4.5, 4)
    scene.add(keyLight)

    const orangeRim = new THREE.PointLight(0xff5c00, 14, 14, 1.8)
    orangeRim.position.set(-2.6, -1.2, 2.5)
    scene.add(orangeRim)

    const backRim = new THREE.DirectionalLight(0xff8533, 1.8)
    backRim.position.set(1.5, 2.2, -3.5)
    scene.add(backRim)

    const knurlTex = createKnurlTexture()
    const equipment = buildEquipmentGroup(model, knurlTex)
    scene.add(equipment)

    const baseRot = { x: equipment.rotation.x, y: equipment.rotation.y, z: equipment.rotation.z }
    const targetOffset = { x: 0, y: 0 }
    const currentOffset = { x: 0, y: 0 }
    let dragging = false
    let lastPointer = { x: 0, y: 0 }
    let autoSpin = 0

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return
      dragging = true
      lastPointer = { x: e.clientX, y: e.clientY }
      ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
    }
    const onPointerMove = (e: PointerEvent) => {
      if (interactive) {
        if (!dragging) return
        const dx = e.clientX - lastPointer.x
        const dy = e.clientY - lastPointer.y
        lastPointer = { x: e.clientX, y: e.clientY }
        targetOffset.y += dx * 0.012
        targetOffset.x = Math.max(-0.85, Math.min(0.85, targetOffset.x + dy * 0.008))
      } else if (!reducedMotion) {
        const rect = host.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5
        targetOffset.y = nx * 0.45
        targetOffset.x = ny * 0.25
      }
    }
    const onPointerUp = () => {
      dragging = false
    }

    const listenerTarget = interactive ? renderer.domElement : window
    if (interactive) {
      renderer.domElement.addEventListener('pointerdown', onPointerDown)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointermove', onPointerMove)
    } else {
      window.addEventListener('pointermove', onPointerMove as EventListener, { passive: true })
    }

    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200)
        const h = Math.max(entry.contentRect.height, 200)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer?.setSize(w, h)
      }
    })
    resizeObserver.observe(host)

    let rafId = 0
    const clock = new THREE.Clock()

    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop)
      const delta = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      if (!reducedMotion && (!interactive || !dragging)) {
        autoSpin += delta * (interactive ? 0.35 : 0.26)
      }

      currentOffset.x += (targetOffset.x - currentOffset.x) * 0.08
      currentOffset.y += (targetOffset.y - currentOffset.y) * 0.08

      const scrollShift = reducedMotion ? 0 : scrollRef.current * 1.4
      equipment.rotation.x = baseRot.x + currentOffset.x
      equipment.rotation.y = baseRot.y + autoSpin + currentOffset.y + scrollShift
      equipment.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.075 - scrollRef.current * 0.35

      orangeRim.intensity = 12 + Math.sin(elapsed * 1.8) * 2.5

      renderer?.render(scene, camera)
    }

    renderLoop()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      if (interactive) {
        renderer?.domElement.removeEventListener('pointerdown', onPointerDown)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointermove', onPointerMove)
      } else {
        window.removeEventListener('pointermove', onPointerMove as EventListener)
      }
      equipment.traverse(obj => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose())
          else obj.material.dispose()
        }
      })
      knurlTex.dispose()
      renderer?.dispose()
      if (renderer?.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
      void listenerTarget
    }
  }, [model, interactive, webglSupported])

  if (!webglSupported) {
    return (
      <div className={`gym3d-fallback ${className}`} role="img" aria-label={label || `${model} 3D visual`}>
        <Dumbbell size={84} strokeWidth={1.3} />
        <span>{model.toUpperCase()}</span>
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      className={`gym3d-stage ${interactive ? 'is-interactive' : ''} ${className}`}
      role="img"
      aria-label={label || `Interactive 3D ${model} model`}
    />
  )
}
