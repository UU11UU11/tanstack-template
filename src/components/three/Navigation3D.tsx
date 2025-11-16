import { useState } from 'react';
import { Text, RoundedBox } from '@react-three/drei';

interface Navigation3DProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'info', label: 'School Info' },
  { id: 'sports', label: 'Sports' },
  { id: 'history', label: 'History' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'student-life', label: 'Student Life' },
];

export function Navigation3D({ onNavigate, currentSection }: Navigation3DProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <group position={[0, 5, -8]}>
      {navItems.map((item, index) => {
        const xPos = (index - navItems.length / 2 + 0.5) * 2.5;
        const isActive = currentSection === item.id;
        const isHovered = hoveredItem === item.id;

        return (
          <group key={item.id} position={[xPos, 0, 0]}>
            <RoundedBox
              args={[2, 0.6, 0.2]}
              radius={0.1}
              smoothness={4}
              onPointerOver={() => setHoveredItem(item.id)}
              onPointerOut={() => setHoveredItem(null)}
              onClick={() => onNavigate(item.id)}
            >
              <meshStandardMaterial
                color={isActive ? "#f97316" : isHovered ? "#fb923c" : "#1a1a1a"}
                emissive={isActive ? "#f97316" : "#f97316"}
                emissiveIntensity={isActive ? 0.5 : isHovered ? 0.3 : 0.1}
                metalness={0.8}
                roughness={0.2}
              />
            </RoundedBox>

            <Text
              position={[0, 0, 0.15]}
              fontSize={0.18}
              color={isActive || isHovered ? "#000000" : "#f97316"}
              anchorX="center"
              anchorY="middle"
            >
              {item.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
