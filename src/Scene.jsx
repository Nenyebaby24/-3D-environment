import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from './store';
import { Float, ContactShadows } from '@react-three/drei';

function Shape({ type, position, id }) {
  const meshRef = useRef();
  const activeId = useStore((state) => state.activeId);
  const select = useStore((state) => state.select);
  
  const isActive = activeId === id;

  useFrame((state, delta) => {
    // Smooth scaling animation (Lerp)
    const targetScale = isActive ? 1.5 : 1;
    meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale }, 0.1);
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onClick={(e) => (e.stopPropagation(), select(id))}
      >
        {type === 'box' && <boxGeometry />}
        {type === 'sphere' && <sphereGeometry args={[0.7, 32, 32]} />}
        {type === 'torus' && <torusGeometry args={[0.5, 0.2, 16, 100]} />}
        
        <meshStandardMaterial 
          color={isActive ? '#22d3ee' : '#6366f1'} 
          wireframe={isActive} 
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <>
      <color attach="background" args={['#111827']} /> 
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <Shape id="Cube" type="box" position={[-2, 0, 0]} />
      <Shape id="Sphere" type="sphere" position={[0, 0, 0]} />
      <Shape id="Torus" type="torus" position={[2, 0, 0]} />
      <ContactShadows position={[0, -1.5, 0]} blur={2.5} far={1.6} />
    </>
  );
}