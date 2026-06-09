import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function HeartMesh() {
  const meshRef = useRef()

  const heartShape = useMemo(() => {
    const shape = new THREE.Shape()
    const x = 0, y = 0

    shape.moveTo(x + 0.5, y + 0.5)
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y)
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7)
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9)
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7)
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y)
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5)

    return shape
  }, [])

  const geometry = useMemo(() => {
    const extrudeSettings = {
      depth: 0.4,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.1,
      bevelThickness: 0.1,
    }
    const geo = new THREE.ExtrudeGeometry(heartShape, extrudeSettings)
    geo.center()
    return geo
  }, [heartShape])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.6
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4) * 0.2
    meshRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.1
  })

  return (
    <mesh ref={meshRef} geometry={geometry} scale={0.9}>
      <MeshDistortMaterial
        color="#FF4D8D"
        emissive="#C084FC"
        emissiveIntensity={0.3}
        metalness={0.6}
        roughness={0.2}
        distort={0.15}
        speed={2}
      />
    </mesh>
  )
}

export function Heart3D({ size = 200 }) {
  return (
    <div style={{ width: size, height: size }} className="mx-auto">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#FF4D8D" />
        <pointLight position={[-5, -5, 5]} intensity={0.8} color="#C084FC" />
        <spotLight position={[0, 10, 0]} angle={0.3} intensity={1} />
        <HeartMesh />
      </Canvas>
    </div>
  )
}
