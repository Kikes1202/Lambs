'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Center } from '@react-three/drei'
import * as THREE from 'three'

interface TShirtModelProps {
  rotationRef: React.MutableRefObject<{ x: number; y: number }>
  isDragging: React.MutableRefObject<boolean>
  variantColor: string
}

useGLTF.preload('/assets/tshirt_mockup.glb')

export default function TShirtModel({ rotationRef, isDragging, variantColor }: TShirtModelProps) {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/assets/tshirt_mockup.glb')

  // Clone scene so color changes don't bleed between renders
  const cloned = useMemo(() => scene.clone(true), [scene])

  // Scale model to fit inside ~2 units regardless of original GLB size
  const scale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(cloned)
    const size = new THREE.Vector3()
    box.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z)
    return maxDim > 0 ? 2.0 / maxDim : 1
  }, [cloned])

  // Apply variant color
  cloned.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      mats.forEach((mat) => {
        const m = mat as THREE.MeshStandardMaterial
        if (m.color) m.color.set(variantColor)
      })
    }
  })

  // Only rotate when user is dragging — fully static otherwise
  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.x = rotationRef.current.x
    groupRef.current.rotation.y = rotationRef.current.y
  })

  return (
    <group ref={groupRef} scale={[scale, scale, scale]}>
      <Center>
        <primitive object={cloned} />
      </Center>
    </group>
  )
}
