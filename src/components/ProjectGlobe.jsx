import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const FALLBACK_GLOBE_SVG = `
  <svg viewBox="0 0 200 200" style="width:100%;height:100%" aria-hidden="true">
    <circle cx="100" cy="100" r="88" fill="#161615" stroke="#157A6E" stroke-width="2" />
    <ellipse cx="100" cy="100" rx="88" ry="34" fill="none" stroke="#157A6E" stroke-width="1.5" />
    <ellipse cx="100" cy="100" rx="44" ry="88" fill="none" stroke="#157A6E" stroke-width="1.5" />
    <line x1="12" y1="100" x2="188" y2="100" stroke="#C83E2B" stroke-width="1.5" />
    <circle cx="66" cy="72" r="5" fill="#C83E2B" />
    <circle cx="132" cy="86" r="5" fill="#C97A16" />
    <circle cx="96" cy="134" r="5" fill="#157A6E" />
  </svg>
`

export default function ProjectGlobe({ onToggle, isOpen = false }) {
  const mountRef = useRef(null)
  const hoveredRef = useRef(false)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer
    let frameId
    try {
      const size = Math.min(container.clientWidth || 320, 340)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      camera.position.z = 3.2

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(size, size)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      const globeGroup = new THREE.Group()
      scene.add(globeGroup)

      const coreGeo = new THREE.SphereGeometry(1, 32, 32)
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x161615,
        transparent: true,
        opacity: 0.92,
      })
      globeGroup.add(new THREE.Mesh(coreGeo, coreMat))

      const wireGeo = new THREE.SphereGeometry(1.015, 20, 14)
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x157a6e,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      })
      globeGroup.add(new THREE.Mesh(wireGeo, wireMat))

      const ringGeo = new THREE.TorusGeometry(1.18, 0.012, 12, 64)
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xc83e2b })
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.x = Math.PI / 2.4
      globeGroup.add(ring)

      const nodeColors = [0xc83e2b, 0x157a6e, 0x7b3fa0, 0x2b59c3, 0xc97a16, 0xc83e2b, 0x157a6e]
      const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12)
      nodeColors.forEach((hex, idx) => {
        const phi = Math.acos(1 - (2 * (idx + 0.5)) / nodeColors.length)
        const theta = Math.PI * (1 + Math.sqrt(5)) * idx
        const node = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: hex }))
        node.position.setFromSphericalCoords(1.04, phi, theta)
        globeGroup.add(node)
      })

      const animate = () => {
        frameId = requestAnimationFrame(animate)
        const speed = hoveredRef.current ? 0.014 : 0.005
        globeGroup.rotation.y += speed
        globeGroup.rotation.x = Math.sin(Date.now() * 0.0008) * 0.18
        renderer.render(scene, camera)
      }
      animate()
    } catch {
      container.innerHTML = FALLBACK_GLOBE_SVG
    }

    return () => {
      cancelAnimationFrame(frameId)
      if (renderer) {
        renderer.dispose()
      }
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-8 sm:py-12">
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={() => { hoveredRef.current = true }}
        onMouseLeave={() => { hoveredRef.current = false }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close projects carousel' : 'Open projects carousel'}
        className="group relative flex h-72 w-72 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--color-ink)] bg-[var(--bg-paper-soft)] p-2 shadow-lg transition-transform duration-300 hover:scale-105 hover:border-[#C83E2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E2B] sm:h-80 sm:w-80"
      >
        <div
          ref={mountRef}
          className="pointer-events-none flex h-full w-full items-center justify-center overflow-hidden rounded-full"
        />

        <span
          className={`pointer-events-none absolute -bottom-4 inline-flex items-center gap-2 border border-[#161615] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow transition-colors ${
            isOpen ? 'bg-[#161615] group-hover:bg-[#C83E2B]' : 'bg-[#C83E2B] group-hover:bg-[#161615]'
          }`}
        >
          {isOpen ? (
            <>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5l10 10M15 5L5 15" />
              </svg>
              <span>Close Projects</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5" aria-hidden="true">
                <circle cx="10" cy="10" r="8" />
                <ellipse cx="10" cy="10" rx="3.5" ry="8" />
                <path d="M2.5 10h15" />
              </svg>
              <span>Open Projects</span>
            </>
          )}
        </span>
      </button>
    </div>
  )
}
