import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Text } from '@react-three/drei';

interface SportIcon3DProps {
  position: [number, number, number];
  sportName: string;
  type: 'football' | 'basketball' | 'track' | 'soccer' | 'swimming' | 'volleyball';
}

export function SportIcon3D({ position, sportName, type }: SportIcon3DProps) {
  const groupRef = useRef<any>();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
      if (hovered) {
        groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      } else {
        groupRef.current.position.y += (position[1] - groupRef.current.position.y) * 0.1;
      }
    }
  });

  const renderIcon = () => {
    switch (type) {
      case 'football':
        return (
          <>
            <mesh>
              <sphereGeometry args={[0.5, 16, 16]} />
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.3} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <torusGeometry args={[0.6, 0.05, 8, 16]} />
              <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={0.4} />
            </mesh>
          </>
        );
      case 'basketball':
        return (
          <>
            <mesh>
              <sphereGeometry args={[0.5, 32, 32]} />
              <meshStandardMaterial color="#ea580c" emissive="#ea580c" emissiveIntensity={0.3} />
            </mesh>
            <mesh rotation={[0, 0, 0]}>
              <torusGeometry args={[0.55, 0.03, 8, 32]} />
              <meshStandardMaterial color="#000000" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.55, 0.03, 8, 32]} />
              <meshStandardMaterial color="#000000" />
            </mesh>
          </>
        );
      case 'track':
        return (
          <>
            <mesh>
              <torusGeometry args={[0.5, 0.15, 16, 32]} />
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[0.3, 0, 0]}>
              <coneGeometry args={[0.15, 0.4, 8]} />
              <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={0.3} />
            </mesh>
          </>
        );
      case 'soccer':
        return (
          <>
            <mesh>
              <icosahedronGeometry args={[0.5, 1]} />
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.3} wireframe />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.45, 16, 16]} />
              <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={0.2} />
            </mesh>
          </>
        );
      case 'swimming':
        return (
          <>
            <mesh>
              <torusGeometry args={[0.4, 0.1, 16, 32]} />
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <torusGeometry args={[0.3, 0.08, 16, 32]} />
              <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={0.3} />
            </mesh>
            <mesh position={[0, -0.3, 0]}>
              <torusGeometry args={[0.3, 0.08, 16, 32]} />
              <meshStandardMaterial color="#ea580c" emissive="#ea580c" emissiveIntensity={0.3} />
            </mesh>
          </>
        );
      case 'volleyball':
        return (
          <>
            <mesh>
              <sphereGeometry args={[0.5, 32, 32]} />
              <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={0.3} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.8, 0.05, 0.05]} />
              <meshStandardMaterial color="#000000" />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.8, 0.05, 0.05]} />
              <meshStandardMaterial color="#000000" />
            </mesh>
          </>
        );
    }
  };

  return (
    <group position={position}>
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {renderIcon()}
      </group>
      <Text
        position={[0, -1, 0]}
        fontSize={0.2}
        color="#f97316"
        anchorX="center"
        anchorY="middle"
      >
        {sportName}
      </Text>
    </group>
  );
}
