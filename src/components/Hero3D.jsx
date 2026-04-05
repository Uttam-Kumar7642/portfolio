import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Hero3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const getSize = () => ({
      w: mount.clientWidth  || window.innerWidth,
      h: mount.clientHeight || window.innerHeight,
    })
    let { w, h } = getSize()

    // ── Renderer ───────────────────────────────────────────
    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,          // OFF  → big perf win
      powerPreference: 'high-performance',
    })
    renderer.setSize(w, h)
    renderer.setPixelRatio(1)    // always 1 → no 2× overdraw
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ── Lights ─────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x111122, 2))
    const pl1 = new THREE.PointLight(0x00f5c4, 4, 25); pl1.position.set(3, 4, 5);   scene.add(pl1)
    const pl2 = new THREE.PointLight(0x7b5ea7, 3, 25); pl2.position.set(-4,-3, 3);  scene.add(pl2)
    const pl3 = new THREE.PointLight(0xff6b35, 2, 20); pl3.position.set(0, -4, 4);  scene.add(pl3)

    // ── Core icosahedron (LOW poly) ────────────────────────
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 1),           // detail 1 not 2
      new THREE.MeshStandardMaterial({ color: 0x050510, metalness: 0.95, roughness: 0.05 })
    )
    scene.add(core)

    const wireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.52, 1),
      new THREE.MeshBasicMaterial({ color: 0x00f5c4, wireframe: true, transparent: true, opacity: 0.18 })
    )
    scene.add(wireframe)

    // ── Rings ──────────────────────────────────────────────
    const ringConfigs = [
      { r: 2.5, tube: 0.014, color: 0x00f5c4, opacity: 0.6,  rx: Math.PI/4,  ry: 0 },
      { r: 2.1, tube: 0.009, color: 0x7b5ea7, opacity: 0.45, rx: -Math.PI/5, ry: Math.PI/3 },
      { r: 3.0, tube: 0.007, color: 0xff6b35, opacity: 0.35, rx: Math.PI/6,  ry: Math.PI/5 },
    ]
    const rings = ringConfigs.map(({ r, tube, color, opacity, rx, ry }) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(r, tube, 6, 64),        // fewer segments
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      )
      mesh.rotation.x = rx; mesh.rotation.y = ry
      scene.add(mesh); return mesh
    })

    // ── Orbiting spheres ───────────────────────────────────
    const orbData = [
      { color: 0x00f5c4, radius: 2.5, speed: 0.009, startAngle: 0,           yOff:  0.3, size: 0.085 },
      { color: 0xff6b35, radius: 2.2, speed: 0.012, startAngle: Math.PI/2,   yOff: -0.4, size: 0.07  },
      { color: 0x7b5ea7, radius: 2.8, speed: 0.007, startAngle: Math.PI,     yOff:  0.5, size: 0.09  },
      { color: 0x4fc3f7, radius: 2.0, speed: 0.015, startAngle: 3*Math.PI/2, yOff: -0.2, size: 0.065 },
    ]
    const orbs = orbData.map(({ color, radius, speed, startAngle, yOff, size }) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(size, 8, 8),           // 8 segs not 16
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2, metalness: 0, roughness: 0 })
      )
      scene.add(mesh)
      return { mesh, radius, speed, angle: startAngle, yOff }
    })

    // ── Particle cloud (REDUCED count) ────────────────────
    const pCount  = 200                                  // 500 → 200
    const pPos    = new Float32Array(pCount * 3)
    const pColors = new Float32Array(pCount * 3)
    const palette = [[0,0.96,0.77],[0.48,0.37,0.65],[1,0.42,0.21],[0.31,0.76,0.97]]
    for (let i = 0; i < pCount; i++) {
      const r = 2.8 + Math.random() * 2.5
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      pPos[i*3]   = r * Math.sin(phi) * Math.cos(theta)
      pPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
      pPos[i*3+2] = r * Math.cos(phi)
      const c = palette[Math.floor(Math.random() * palette.length)]
      const b = 0.4 + Math.random() * 0.6
      pColors[i*3]=c[0]*b; pColors[i*3+1]=c[1]*b; pColors[i*3+2]=c[2]*b
    }
    const partGeo = new THREE.BufferGeometry()
    partGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    partGeo.setAttribute('color',    new THREE.BufferAttribute(pColors, 3))
    const particles = new THREE.Points(partGeo,
      new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.7 })
    )
    scene.add(particles)

    // ── Mouse / touch ──────────────────────────────────────
    let mx = 0, my = 0, tRX = 0, tRY = 0
    const onMouse = e => {
      mx = (e.clientX / window.innerWidth  - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onTouch = e => {
      if (!e.touches[0]) return
      mx = (e.touches[0].clientX / window.innerWidth  - 0.5) * 2
      my = (e.touches[0].clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })

    // ── Resize ─────────────────────────────────────────────
    const onResize = () => {
      const nW = mount.clientWidth  || window.innerWidth
      const nH = mount.clientHeight || window.innerHeight
      camera.aspect = nW / nH
      camera.updateProjectionMatrix()
      renderer.setSize(nW, nH)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(mount)
    window.addEventListener('resize', onResize, { passive: true })

    // ── Visibility API — pause when tab is hidden ──────────
    let visible = true
    const onVisibility = () => { visible = !document.hidden }
    document.addEventListener('visibilitychange', onVisibility)

    // ── Clock-based animation (no drift) ──────────────────
    const clock = new THREE.Clock()
    let rafId

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!visible) return                              // pause when hidden

      const t = clock.getElapsedTime()

      // Smooth mouse follow
      tRY += (mx * 0.35 - tRY) * 0.05
      tRX += (my * 0.25 - tRX) * 0.05

      core.rotation.y = t * 0.3 + tRY
      core.rotation.x = Math.sin(t * 0.25) * 0.25 + tRX
      wireframe.rotation.copy(core.rotation)

      rings[0].rotation.z = t * 0.25
      rings[1].rotation.z = -t * 0.18
      rings[1].rotation.x = -Math.PI/5 + Math.sin(t * 0.4) * 0.1
      rings[2].rotation.y = t * 0.12
      rings[2].rotation.z = t * 0.08

      orbs.forEach(o => {
        o.angle += o.speed
        o.mesh.position.x = Math.cos(o.angle) * o.radius
        o.mesh.position.y = o.yOff + Math.sin(t * 0.6 + o.angle) * 0.35
        o.mesh.position.z = Math.sin(o.angle) * o.radius
      })

      particles.rotation.y = t * 0.04
      particles.rotation.x = Math.sin(t * 0.1) * 0.06

      // Animate 2 lights only (dropped pl4)
      pl1.position.set(Math.sin(t) * 4,        Math.cos(t * 0.7) * 3, 5)
      pl2.position.set(Math.cos(t * 0.8) * -4, Math.sin(t * 0.6) * -3, 3)

      renderer.render(scene, camera)
    }
    animate()

    // ── Cleanup ────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      ro.disconnect()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      // Dispose all geometries + materials
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
    />
  )
}
