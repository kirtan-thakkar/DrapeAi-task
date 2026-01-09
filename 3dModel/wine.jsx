import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function Model(props) {
  const { nodes, materials } = useGLTF('/3d_wine_bottle_model.glb')
  return (
    <group {...props} dispose={null}>
      <group position={[0.019, 1.452, 0]} scale={[0.468, 1.258, 0.468]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_4.geometry}
          material={materials.Glass}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_5.geometry}
          material={materials.material}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_6.geometry}
          material={materials.Label}
        />
      </group>
    </group>
  )
}

useGLTF.preload('/3d_wine_bottle_model.glb')

