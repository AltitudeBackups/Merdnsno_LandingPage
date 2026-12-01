import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * WebGL scene for the hero: a particle sphere of products (the catalogue),
 * with product boxes orbiting it and drifting towards the pointer.
 */
export function ProductOrbit({ className = '' }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mount.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 9)

    const root = new THREE.Group()
    scene.add(root)

    // Particle sphere (Fibonacci distribution)
    const COUNT = 1400
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const teal = new THREE.Color('#1282a2')
    const navy = new THREE.Color('#034078')
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = i * 2.39996
      const radius = 2.6 + (Math.random() - 0.5) * 0.12
      positions[i * 3] = Math.cos(theta) * r * radius
      positions[i * 3 + 1] = y * radius
      positions[i * 3 + 2] = Math.sin(theta) * r * radius
      const c = Math.random() > 0.35 ? teal : navy
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const pMat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.85 })
    const sphere = new THREE.Points(pGeo, pMat)
    root.add(sphere)

    // Orbit rings
    const ringMat = new THREE.LineBasicMaterial({ color: '#1282a2', transparent: true, opacity: 0.35 })
    const rings: THREE.LineLoop[] = []
    ;[3.4, 3.9].forEach((rad, i) => {
      const pts: THREE.Vector3[] = []
      for (let a = 0; a <= 128; a++) {
        const t = (a / 128) * Math.PI * 2
        pts.push(new THREE.Vector3(Math.cos(t) * rad, 0, Math.sin(t) * rad))
      }
      const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat)
      ring.rotation.x = i === 0 ? 1.2 : 1.9
      ring.rotation.y = i === 0 ? 0.3 : -0.5
      root.add(ring)
      rings.push(ring)
    })

    // Orbiting product boxes
    scene.add(new THREE.AmbientLight('#ffffff', 1.4))
    const dir = new THREE.DirectionalLight('#ffffff', 2)
    dir.position.set(4, 6, 8)
    scene.add(dir)
    const boxes: { mesh: THREE.Mesh; ring: number; speed: number; offset: number }[] = []
    const boxColors = ['#1282a2', '#034078', '#fefcfb', '#1282a2', '#034078', '#9cc9d8']
    boxColors.forEach((color, i) => {
      const size = 0.32 + (i % 3) * 0.08
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(size, size * 1.25, size * 0.6),
        new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.1 })
      )
      root.add(mesh)
      boxes.push({ mesh, ring: i % 2, speed: 0.25 + (i % 3) * 0.08, offset: (i / boxColors.length) * Math.PI * 2 })
    })

    const pointer = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / Math.max(h, 1)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const clock = new THREE.Clock()
    let raf = 0
    const tmp = new THREE.Vector3()
    const tick = () => {
      const t = clock.getElapsedTime()
      const speed = reduce ? 0 : 1
      sphere.rotation.y = t * 0.12 * speed
      root.rotation.x += (pointer.y * 0.25 - root.rotation.x) * 0.05
      root.rotation.y += (pointer.x * 0.4 - root.rotation.y) * 0.05
      boxes.forEach((b) => {
        const ring = rings[b.ring]
        const rad = b.ring === 0 ? 3.4 : 3.9
        const a = b.offset + t * b.speed * speed
        tmp.set(Math.cos(a) * rad, 0, Math.sin(a) * rad).applyEuler(ring.rotation)
        b.mesh.position.copy(tmp)
        b.mesh.rotation.x = t * 0.6
        b.mesh.rotation.y = t * 0.8
      })
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      renderer.dispose()
      pGeo.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mount} className={className} aria-hidden />
}
