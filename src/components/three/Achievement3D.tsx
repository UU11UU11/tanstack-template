import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { Mesh } from 'three';

interface Achievement3DProps {
  position: [number, number, number];
  title: string;
  category: string;
  year: string;
}

export function Achievement3D({ position, title, category, year }: Achievement3DProps) {
  const groupRef = useRef<any>();
  const trophyRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current && hovered) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    } else if (groupRef.current) {
      groupRef.current.position.y += (position[1] - groupRef.current.position.y) * 0.1;
    }
    
    if (trophyRef.current) {
      trophyRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Trophy base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 0.2, 16]} />
        <meshStandardMaterial
          color="#1a1a1a"
          emissive="#f97316"
          emissiveIntensity={0.2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Trophy stem */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 0.4, 16]} />
        <meshStandardMaterial
          color="#f97316"
          emissive="#f97316"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Trophy cup */}
      <mesh ref={trophyRef} position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.3, 0.2, 0.5, 16]} />
        <meshStandardMaterial
          color="#fb923c"
          emissive="#fb923c"
          emissiveIntensity={hovered ? 0.6 : 0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Trophy handles */}
      <mesh position={[-0.35, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.15, 0.03, 8, 16]} />
        <meshStandardMaterial
          color="#ea580c"
          emissive="#ea580c"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh position={[0.35, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.15, 0.03, 8, 16]} />
        <meshStandardMaterial
          color="#ea580c"
          emissive="#ea580c"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Category badge */}
      <Text
        position={[0, 1.2, 0]}
        fontSize={0.12}
        color="#f97316"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {category}
      </Text>

      {/* Year */}
      <Text
        position={[0, 1.05, 0]}
        fontSize={0.15}
        color="#fb923c"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {year}
      </Text>

      {/* Title */}
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.13}
        color="#ea580c"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.5}
        font="/fonts/inter-regular.woff"
        lineHeight={1.2}
      >
        {title}
      </Text>
    </group>
  );
}
