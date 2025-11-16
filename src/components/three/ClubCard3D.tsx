import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import { Mesh } from 'three';

interface ClubCard3DProps {
  position: [number, number, number];
  name: string;
  category: string;
  description: string;
}

export function ClubCard3D({ position, name, category, description }: ClubCard3DProps) {
  const cardRef = useRef<Mesh>(null);
  const iconRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (cardRef.current) {
      const targetScale = hovered ? 1.05 : 1;
      cardRef.current.scale.x += (targetScale - cardRef.current.scale.x) * 0.1;
      cardRef.current.scale.y += (targetScale - cardRef.current.scale.y) * 0.1;
      cardRef.current.scale.z += (targetScale - cardRef.current.scale.z) * 0.1;
    }
    
    if (iconRef.current) {
      iconRef.current.rotation.y += 0.02;
      if (hovered) {
        iconRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 3) * 0.2;
      }
    }
  });

  const getIconGeometry = () => {
    switch (category) {
      case 'Leadership':
        return <octahedronGeometry args={[0.3, 0]} />;
      case 'Academic':
        return <boxGeometry args={[0.4, 0.4, 0.4]} />;
      case 'STEM':
        return <icosahedronGeometry args={[0.3, 0]} />;
      case 'Arts':
        return <torusKnotGeometry args={[0.2, 0.08, 64, 8]} />;
      case 'Service':
        return <sphereGeometry args={[0.3, 16, 16]} />;
      case 'Media':
        return <cylinderGeometry args={[0.3, 0.3, 0.4, 8]} />;
      case 'Career':
        return <coneGeometry args={[0.3, 0.5, 6]} />;
      default:
        return <dodecahedronGeometry args={[0.3, 0]} />;
    }
  };

  return (
    <group position={position}>
      <RoundedBox
        ref={cardRef}
        args={[2, 1.8, 0.15]}
        radius={0.08}
        smoothness={4}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={hovered ? "#f97316" : "#1a1a1a"}
          emissive="#f97316"
          emissiveIntensity={hovered ? 0.4 : 0.15}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Icon */}
      <mesh ref={iconRef} position={[0, 0.5, 0.15]}>
        {getIconGeometry()}
        <meshStandardMaterial
          color={hovered ? "#000000" : "#fb923c"}
          emissive={hovered ? "#000000" : "#fb923c"}
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Category */}
      <Text
        position={[0, 0, 0.12]}
        fontSize={0.1}
        color={hovered ? "#1a1a1a" : "#ea580c"}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {category}
      </Text>

      {/* Name */}
      <Text
        position={[0, -0.2, 0.12]}
        fontSize={0.15}
        color={hovered ? "#000000" : "#f97316"}
        anchorX="center"
        anchorY="middle"
        maxWidth={1.8}
        font="/fonts/inter-bold.woff"
      >
        {name}
      </Text>

      {/* Description */}
      <Text
        position={[0, -0.6, 0.12]}
        fontSize={0.08}
        color={hovered ? "#1a1a1a" : "#fb923c"}
        anchorX="center"
        anchorY="middle"
        maxWidth={1.7}
        font="/fonts/inter-regular.woff"
        lineHeight={1.2}
      >
        {description}
      </Text>
    </group>
  );
}
