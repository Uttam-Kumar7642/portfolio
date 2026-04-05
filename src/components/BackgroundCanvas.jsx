import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function BackgroundCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 500)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(1)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Stars — 1200 points, coloured
    const count  = 1200
    const pos    = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const pal    = [[0,0.96,0.77],[0.48,0.37,0.65],[1,0.42,0.21],[0.31,0.76,0.97]]
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random()-0.5)*50
      pos[i*3+1] = (Math.random()-0.5)*50
      pos[i*3+2] = (Math.random()-0.5)*30
      const c = pal[Math.floor(Math.random()*pal.length)]
      const b = 0.3 + Math.random()*0.7
      colors[i*3]=c[0]*b; colors[i*3+1]=c[1]*b; colors[i*3+2]=c[2]*b
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    starGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3))
    const stars = new THREE.Points(starGeo,
      new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.8 })
    )
    scene.add(stars)

    // 2 rings
    const rings = [
      { r: 4,   color: 0x00f5c4, opacity: 0.09 },
      { r: 6.5, color: 0x7b5ea7, opacity: 0.07 },
    ].map(({ r, color, opacity }, i) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.008, 6, 80),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      )
      mesh.rotation.x = Math.random() * Math.PI
      mesh.rotation.y = Math.random() * Math.PI
      mesh.position.z = -5 - i * 3
      scene.add(mesh)
      return { mesh, sx: 0.0008 + i*0.001, sy: 0.0006 + i*0.0008 }
    })

    let mouseX = 0, mouseY = 0
    const onMouse = e => {
      mouseX = (e.clientX/window.innerWidth  - 0.5) * 0.5
      mouseY = (e.clientY/window.innerHeight - 0.5) * 0.5
    }
    const onResize = () => {
      camera.aspect = window.innerWidth/window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    let visible = true
    const onVis = () => { visible = !document.hidden }

    window.addEventListener('mousemove', onMouse,  { passive: true })
    window.addEventListener('resize',    onResize,  { passive: true })
    document.addEventListener('visibilitychange', onVis)

    const clock = new THREE.Clock()
    let rafId

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!visible) return
      const t = clock.getElapsedTime()
      camera.position.x += (mouseX - camera.position.x) * 0.03
      camera.position.y += (-mouseY - camera.position.y) * 0.03
      stars.rotation.y = t * 0.03
      stars.rotation.x = t * 0.012
      rings.forEach(({ mesh, sx, sy }) => { mesh.rotation.x += sx; mesh.rotation.z += sy })
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) obj.material.dispose()
      })
      renderer.dispose()
    }
  }, [])

  return (
    <div ref={mountRef} style={{ position:'fixed', inset:0, zIndex:0, pointerEvents:'none' }} />
  )
}
