import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Site-wide background: a procedurally generated, correctly meshing gear train drawn
 * as blueprint linework. It turns on its own, spins faster as you scroll, and
 * tilts toward the pointer.
 */

const MODULE = 0.2 // tooth size; pitch radius = MODULE * teeth / 2

function gearGeometry(teeth: number, thickness: number) {
  const r = (MODULE * teeth) / 2
  const tip = r + MODULE
  const root = r - 1.25 * MODULE
  const pitch = (Math.PI * 2) / teeth
  const shape = new THREE.Shape()
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch
    const pts: [number, number][] = [
      [root, a - 0.3 * pitch],
      [tip, a - 0.14 * pitch],
      [tip, a + 0.14 * pitch],
      [root, a + 0.3 * pitch],
    ]
    pts.forEach(([rad, ang], j) => {
      const x = Math.cos(ang) * rad
      const y = Math.sin(ang) * rad
      if (i === 0 && j === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    })
  }
  shape.closePath()

  const hole = (x: number, y: number, rad: number) => {
    const h = new THREE.Path()
    h.absarc(x, y, rad, 0, Math.PI * 2, true)
    shape.holes.push(h)
  }
  hole(0, 0, Math.max(0.16, r * 0.16))
  if (teeth >= 16) {
    const n = teeth >= 30 ? 6 : 5
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      hole(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, r * 0.17)
    }
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 20 })
  geo.translate(0, 0, -thickness / 2)
  return geo
}

interface GearSpec {
  teeth: number
  /** Index of the gear this one meshes with (or is stacked on). */
  parent?: number
  /** Direction from the parent's centre, in degrees. Omit `angle` to stack coaxially. */
  angle?: number
  z?: number
  thickness?: number
}

const TRAIN: GearSpec[] = [
  { teeth: 24 },
  { teeth: 12, parent: 0, angle: 20 },
  { teeth: 36, parent: 1, angle: -55 },
  { teeth: 16, parent: 0, angle: 200 },
  { teeth: 10, parent: 3, angle: 110 },
  { teeth: 10, parent: 0, z: 0.45, thickness: 0.5 }, // stacked on gear 0
  { teeth: 14, parent: 2, z: 0.45, thickness: 0.5 }, // stacked on gear 2
  { teeth: 20, parent: 6, angle: 75, z: 0.45, thickness: 0.3 },
]

interface Placed extends GearSpec {
  x: number
  y: number
  theta: number
}

function layout(): Placed[] {
  const out: Placed[] = []
  TRAIN.forEach((g) => {
    if (g.parent === undefined) return void out.push({ ...g, x: 0, y: 0, theta: 0 })
    const p = out[g.parent]
    if (g.angle === undefined) return void out.push({ ...g, x: p.x, y: p.y, theta: 0 })
    const theta = (g.angle * Math.PI) / 180
    const d = (MODULE * (g.teeth + p.teeth)) / 2
    out.push({ ...g, x: p.x + Math.cos(theta) * d, y: p.y + Math.sin(theta) * d, theta })
  })
  return out
}

function GearTrain({ line, line2, fill }: { line: string; line2: string; fill: string }) {
  const placed = useMemo(layout, [])
  const geos = useMemo(
    () =>
      placed.map((g) => {
        const solid = gearGeometry(g.teeth, g.thickness ?? 0.3)
        return { solid, edges: new THREE.EdgesGeometry(solid, 25) }
      }),
    [placed],
  )
  const refs = useRef<(THREE.Group | null)[]>([])
  const group = useRef<THREE.Group>(null)
  const drive = useRef(0)
  const lastScroll = useRef(0)

  useFrame((state, delta) => {
    const scroll = window.scrollY
    const scrollVel = Math.abs(scroll - lastScroll.current)
    lastScroll.current = scroll
    drive.current += delta * 0.35 + scrollVel * 0.004

    const rot: number[] = []
    placed.forEach((g, i) => {
      if (g.parent === undefined) rot[i] = drive.current
      else if (g.angle === undefined) rot[i] = rot[g.parent]
      else {
        const p = placed[g.parent]
        // Keep a tooth of this gear in the gap of its parent along the line of centres.
        rot[i] = g.theta + Math.PI + Math.PI / g.teeth - (p.teeth / g.teeth) * (rot[g.parent] - g.theta)
      }
      const node = refs.current[i]
      if (node) node.rotation.z = rot[i]
    })

    if (group.current) {
      const targetY = -0.55 + state.pointer.x * 0.25
      const targetX = -0.45 - state.pointer.y * 0.18
      // Scroll path: the mechanism drifts from the right edge to the left and back,
      // turning to face the content as it goes. `p` is scroll distance in viewport heights.
      const p = scroll / window.innerHeight
      const swing = (1 - Math.cos(p * 0.8)) / 2
      const wide = state.viewport.width / 2
      const g = group.current
      g.rotation.y += (targetY + swing * 1.1 - g.rotation.y) * 0.04
      g.rotation.x += (targetX - g.rotation.x) * 0.04
      g.rotation.z += (0.08 + p * 0.12 - g.rotation.z) * 0.04
      g.position.x += (wide * 0.62 - swing * wide * 1.3 - g.position.x) * 0.05
      g.position.y += (Math.sin(p * 0.55) * 1.4 - g.position.y) * 0.05
    }
  })

  return (
    <group ref={group} position={[4.5, 0, 0]} scale={0.82} rotation={[-0.45, -0.55, 0.08]}>
      <group position={[-1.6, 1.2, 0]}>
        {placed.map((g, i) => (
          <group
            key={i}
            position={[g.x, g.y, g.z ?? 0]}
            ref={(n) => {
              refs.current[i] = n
            }}
          >
            <mesh geometry={geos[i].solid}>
              <meshBasicMaterial color={fill} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
            </mesh>
            <lineSegments geometry={geos[i].edges}>
              <lineBasicMaterial color={g.z ? line2 : line} transparent opacity={0.85} />
            </lineSegments>
          </group>
        ))}
      </group>
    </group>
  )
}

function Dust({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(500 * 3)
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = (Math.random() - 0.5) * 34
      arr[i + 1] = (Math.random() - 0.5) * 20
      arr[i + 2] = (Math.random() - 0.5) * 16 - 2
    }
    return arr
  }, [])
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.012
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.045} transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function HeroScene({ dark, animate }: { dark: boolean; animate: boolean }) {
  const line = dark ? '#35e0ff' : '#0b7f9c'
  const line2 = dark ? '#ff7a2f' : '#ea580c'
  const fill = dark ? '#07090c' : '#ffffff'
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 38 }}
      dpr={[1, 2]}
      frameloop={animate ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true }}
      // Listen on the window so the pointer still steers the scene through the page content.
      eventSource={document.body}
      eventPrefix="client"
    >
      <fog attach="fog" args={[fill, 12, 26]} />
      <GearTrain line={line} line2={line2} fill={fill} />
      <Dust color={line} />
    </Canvas>
  )
}
