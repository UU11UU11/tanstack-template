import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Text } from '@react-three/drei';

export function SchoolLogo3D() {
  const groupRef = useRef<any>();
  const cube1Ref = useRef<Mesh>(null);
  const cube2Ref = useRef<Mesh>(null);
  const torusRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
    if (cube1Ref.current) {
      cube1Ref.current.rotation.x += 0.01;
      cube1Ref.current.rotation.y += 0.01;
    }
    if (cube2Ref.current) {
      cube2Ref.current.rotation.x -= 0.008;
      cube2Ref.current.rotation.z += 0.008;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.005;
      torusRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Torus */}
      <mesh ref={torusRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.5, 0.3, 16, 100]} />
        <meshStandardMaterial 
          color="#f97316" 
          emissive="#f97316"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Rotating Cubes */}
      <mesh ref={cube1Ref} position={[-2, 1, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial 
          color="#fb923c" 
          emissive="#fb923c"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      <mesh ref={cube2Ref} position={[2, -1, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial 
          color="#ea580c" 
          emissive="#ea580c"
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* Spheres */}
      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color="#f97316" 
          emissive="#f97316"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh position={[0, -2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color="#fb923c" 
          emissive="#fb923c"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* School Name */}
      <Text
        position={[0, -3.5, 0]}
        fontSize={0.5}
        color="#f97316"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        SPRUCE CREEK
      </Text>
      
      <Text
        position={[0, -4.2, 0]}
        fontSize={0.35}
        color="#fb923c"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        HIGH SCHOOL
      </Text>
    </group>
  );
}
