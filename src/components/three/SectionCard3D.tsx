import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Text, RoundedBox } from '@react-three/drei';

interface SectionCard3DProps {
  position: [number, number, number];
  title: string;
  description: string;
  onClick?: () => void;
  scale?: number;
}

export function SectionCard3D({ position, title, description, onClick, scale = 1 }: SectionCard3DProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.1 * scale : 1 * scale;
      meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.1;
      meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.1;
      meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.1;
      
      if (hovered) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      }
    }
  });

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[3, 2, 0.2]}
        radius={0.1}
        smoothness={4}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
      >
        <meshStandardMaterial
          color={hovered ? "#f97316" : "#1a1a1a"}
          emissive={hovered ? "#f97316" : "#f97316"}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      <Text
        position={[0, 0.4, 0.15]}
        fontSize={0.25}
        color={hovered ? "#000000" : "#f97316"}
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {title}
      </Text>

      <Text
        position={[0, -0.2, 0.15]}
        fontSize={0.12}
        color={hovered ? "#1a1a1a" : "#fb923c"}
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
        lineHeight={1.2}
      >
        {description}
      </Text>
    </group>
  );
}
