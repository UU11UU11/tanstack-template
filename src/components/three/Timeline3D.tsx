import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

interface Timeline3DProps {
  events: TimelineEvent[];
  startPosition?: [number, number, number];
}

export function Timeline3D({ events, startPosition = [0, 0, 0] }: Timeline3DProps) {
  const groupRef = useRef<any>();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={startPosition}>
      {/* Main timeline line */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, events.length * 2, 16]} />
        <meshStandardMaterial
          color="#f97316"
          emissive="#f97316"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Timeline events */}
      {events.map((event, index) => {
        const yPos = (events.length - 1 - index) * 2 - (events.length - 1);
        const xOffset = index % 2 === 0 ? 2 : -2;

        return (
          <group key={index} position={[xOffset, yPos, 0]}>
            {/* Connection line */}
            <mesh position={[-xOffset / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.02, 0.02, Math.abs(xOffset), 8]} />
              <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={0.2} />
            </mesh>

            {/* Event marker */}
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color="#f97316"
                emissive="#f97316"
                emissiveIntensity={0.5}
                metalness={0.9}
                roughness={0.1}
              />
            </mesh>

            {/* Year */}
            <Text
              position={[0, 0.4, 0]}
              fontSize={0.2}
              color="#f97316"
              anchorX="center"
              anchorY="middle"
            >
              {event.year}
            </Text>

            {/* Title */}
            <Text
              position={[0, 0.1, 0]}
              fontSize={0.15}
              color="#fb923c"
              anchorX="center"
              anchorY="middle"
              maxWidth={1.8}
            >
              {event.title}
            </Text>

            {/* Description */}
            <Text
              position={[0, -0.3, 0]}
              fontSize={0.1}
              color="#ea580c"
              anchorX="center"
              anchorY="middle"
              maxWidth={1.8}
              lineHeight={1.2}
            >
              {event.description}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
