import { useEffect, useRef, useState } from 'react'
import portrait from '../assets/aarya-portrait.webp'

export default function WalkingScene({ motion }) {
  const section = useRef(null)
  const mount = useRef(null)
  const fill = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const host = mount.current
    let disposed = false, teardown = () => {}
    Promise.all([import('three'), import('../three/character')]).then(([THREE, {createCharacter, poseCharacter}]) => {
      if (disposed) return
      let renderer
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }) }
      catch { setStatus('fallback'); return }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFSoftShadowMap
      renderer.outputColorSpace = THREE.SRGBColorSpace
      host.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 1, .1, 60)
      camera.position.set(5, 3.6, 8.7); camera.lookAt(0, 1.7, 0)
      scene.add(new THREE.HemisphereLight('#ffe6ce', '#5b315e', 3))
      const key = new THREE.DirectionalLight('#ffd5ad', 4)
      key.position.set(3, 7, 5); key.castShadow = true
      key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -7; key.shadow.camera.right = 7
      key.shadow.camera.top = 7; key.shadow.camera.bottom = -7; key.shadow.normalBias = .03; scene.add(key)
      const rim = new THREE.DirectionalLight('#e789db', 3); rim.position.set(-4, 4, -3); scene.add(rim)
      const character = createCharacter(); scene.add(character)
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.6, .16, 64), new THREE.MeshStandardMaterial({color:'#24192f', roughness:.8}))
      floor.position.y = -.08; floor.receiveShadow = true; scene.add(floor)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.1, .02, 8, 100), new THREE.MeshBasicMaterial({color:'#f39766'}))
      ring.rotation.x = Math.PI / 2; ring.position.y = .015; scene.add(ring)
      const skyline = new THREE.Group(); scene.add(skyline)
      for (let i = 0; i < 14; i++) {
        const height = .5 + ((i * 7) % 11) * .13
        const building = new THREE.Mesh(new THREE.BoxGeometry(.4, height, .4), new THREE.MeshStandardMaterial({color: i % 2 ? '#38213e' : '#512b47', roughness:1}))
        building.position.set((i - 6.5) * .48, height / 2, -2.8 - Math.sin(i) * .25); skyline.add(building)
        for (let j = 0; j < 3; j++) {
          const light = new THREE.Mesh(new THREE.PlaneGeometry(.035,.055), new THREE.MeshBasicMaterial({color:'#ffb077'}))
          light.position.set(.09, -.12 + j * .17, .205); building.add(light)
        }
      }
      let frame = 0, current = 0, target = 0, visible = true
      const draw = () => {
        frame = 0
        if (disposed || !visible || document.hidden) return
        current += (target - current) * .14
        if (Math.abs(target - current) < .0001) current = target
        poseCharacter(character, motion ? current : .5, motion)
        renderer.render(scene, camera)
        if (fill.current) fill.current.style.transform = `scaleX(${target})`
        if (Math.abs(target - current) > .0001) frame = requestAnimationFrame(draw)
      }
      const requestDraw = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw) }
      const scroll = () => {
        const rect = section.current.getBoundingClientRect()
        target = THREE.MathUtils.clamp(-rect.top / Math.max(1, rect.height - window.innerHeight), 0, 1)
        requestDraw()
      }
      const resize = new ResizeObserver(() => {
        const {width, height} = host.getBoundingClientRect()
        if (!width || !height) return
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.position.set(width < 520 ? 5.8 : 5, 3.6, width < 520 ? 11.5 : 8.7)
        camera.lookAt(0, 1.7, 0); camera.updateProjectionMatrix(); requestDraw()
      })
      resize.observe(host)
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) scroll(); else {cancelAnimationFrame(frame); frame = 0} })
      observer.observe(section.current)
      const contextLost = event => { event.preventDefault(); cancelAnimationFrame(frame); setStatus('fallback') }
      renderer.domElement.addEventListener('webglcontextlost', contextLost)
      const visibility = () => { if (!document.hidden) requestDraw() }
      document.addEventListener('visibilitychange', visibility)
      window.addEventListener('scroll', scroll, {passive:true})
      scroll(); setStatus('ready')
      teardown = () => {
        cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect()
        window.removeEventListener('scroll', scroll); document.removeEventListener('visibilitychange', visibility)
        renderer.domElement.removeEventListener('webglcontextlost', contextLost)
        const geometries = new Set(), materials = new Set()
        scene.traverse(object => { if (object.geometry) geometries.add(object.geometry); if (object.material) materials.add(object.material) })
        geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose())
        renderer.dispose(); renderer.domElement.remove()
      }
    }).catch(() => { if (!disposed) setStatus('fallback') })
    return () => { disposed = true; teardown() }
  }, [motion])

  return <section className={`walking-section ${status === 'fallback' || !motion ? 'walking-static' : ''}`} ref={section} aria-label="Scroll-controlled 3D portrait">
    <div className="walking-sticky">
      <div className="walking-copy"><span className="eyebrow">A DIFFERENT SIDE OF ME</span><h2>ALWAYS<br /><span className="gradient-text">MOVING FORWARD.</span></h2><p>I enjoy learning new things and turning ideas into useful software.</p><span className="walk-instruction">{!motion ? 'Animation paused — motion is off.' : status === 'fallback' ? 'An illustrated view of me.' : 'Scroll to see my 3D character walk.'}</span><a className="text-link" href="#/about">MORE ABOUT ME ↗</a></div>
      <div className="walking-visual"><div ref={mount} className="walking-canvas" role="img" aria-label="Stylized 3D Aarya with dark wavy hair, a beard, and a cream shirt with pink stripes, walking as you scroll" />{status !== 'ready' && <div className="walking-fallback"><img src={portrait} alt="Illustrated Aarya in a striped shirt" /><span role="status">{status === 'loading' ? 'Loading 3D portrait…' : '3D is unavailable in this browser.'}</span></div>}</div>
      <div className="walk-progress" aria-hidden="true"><span ref={fill} /></div>
    </div>
  </section>
}
