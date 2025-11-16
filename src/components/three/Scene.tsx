import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense, useState, useEffect } from 'react';
import { SchoolLogo3D } from './SchoolLogo3D';
import { Navigation3D } from './Navigation3D';
import { SectionCard3D } from './SectionCard3D';
import { SportIcon3D } from './SportIcon3D';
import { Timeline3D } from './Timeline3D';
import { Achievement3D } from './Achievement3D';
import { ClubCard3D } from './ClubCard3D';
import { Particles } from './Particles';
import { schoolData } from '../../data/schoolData';

export function Scene() {
  const [currentSection, setCurrentSection] = useState('home');
  const [cameraPosition, setCameraPosition] = useState<[number, number, number]>([0, 0, 15]);

  useEffect(() => {
    // Smooth camera transitions based on section
    switch (currentSection) {
      case 'home':
        setCameraPosition([0, 0, 15]);
        break;
      case 'info':
        setCameraPosition([0, -10, 12]);
        break;
      case 'sports':
        setCameraPosition([0, -25, 12]);
        break;
      case 'history':
        setCameraPosition([0, -45, 12]);
        break;
      case 'achievements':
        setCameraPosition([0, -70, 12]);
        break;
      case 'student-life':
        setCameraPosition([0, -95, 12]);
        break;
    }
  }, [currentSection]);

  return (
    <div className="w-full h-screen bg-black">
      <Canvas>
        <Suspense fallback={null}>
          {/* Camera */}
          <PerspectiveCamera makeDefault position={cameraPosition} />
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            maxDistance={30}
            minDistance={5}
            target={[0, cameraPosition[1], 0]}
          />

          {/* Lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#f97316" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#fb923c" />
          <spotLight
            position={[0, 15, 0]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#f97316"
            castShadow
          />

          {/* Environment */}
          <Environment preset="night" />
          <Particles count={150} />

          {/* Navigation */}
          <Navigation3D onNavigate={setCurrentSection} currentSection={currentSection} />

          {/* HOME SECTION */}
          <group position={[0, 0, 0]}>
            <SchoolLogo3D />
          </group>

          {/* SCHOOL INFO SECTION */}
          <group position={[0, -15, 0]}>
            <SectionCard3D
              position={[0, 3, 0]}
              title="Our Mission"
              description={schoolData.info.mission.substring(0, 100) + '...'}
              scale={1.2}
            />

            {schoolData.info.values.map((value, index) => (
              <SectionCard3D
                key={index}
                position={[
                  (index % 2 === 0 ? -4 : 4),
                  1 - Math.floor(index / 2) * 2.5,
                  0
                ]}
                title={value.title}
                description={value.description.substring(0, 80) + '...'}
              />
            ))}

            <SectionCard3D
              position={[0, -5, 0]}
              title={`Established ${schoolData.info.overview.established}`}
              description={`${schoolData.info.overview.students} students • ${schoolData.info.overview.staff} staff • ${schoolData.info.overview.campus} campus`}
              scale={1.1}
            />
          </group>

          {/* SPORTS SECTION */}
          <group position={[0, -30, 0]}>
            {schoolData.sports.map((sport, index) => {
              const row = Math.floor(index / 3);
              const col = index % 3;
              const sportType = sport.name.toLowerCase() as any;
              
              return (
                <SportIcon3D
                  key={index}
                  position={[
                    (col - 1) * 4,
                    2 - row * 3,
                    0
                  ]}
                  sportName={sport.name}
                  type={sportType}
                />
              );
            })}
          </group>

          {/* HISTORY SECTION */}
          <group position={[0, -50, 0]}>
            <Timeline3D events={schoolData.history} startPosition={[0, 0, 0]} />
          </group>

          {/* ACHIEVEMENTS SECTION */}
          <group position={[0, -75, 0]}>
            {schoolData.achievements.map((achievement, index) => {
              const row = Math.floor(index / 4);
              const col = index % 4;
              
              return (
                <Achievement3D
                  key={index}
                  position={[
                    (col - 1.5) * 2.5,
                    3 - row * 2.5,
                    0
                  ]}
                  title={achievement.title}
                  category={achievement.category}
                  year={achievement.year}
                />
              );
            })}
          </group>

          {/* STUDENT LIFE SECTION */}
          <group position={[0, -100, 0]}>
            {schoolData.studentLife.clubs.map((club, index) => {
              const row = Math.floor(index / 4);
              const col = index % 4;
              
              return (
                <ClubCard3D
                  key={index}
                  position={[
                    (col - 1.5) * 2.8,
                    4 - row * 2.5,
                    0
                  ]}
                  name={club.name}
                  category={club.category}
                  description={club.description}
                />
              );
            })}
          </group>
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div className="fixed top-8 left-8 z-10 pointer-events-none">
        <h1 className="text-4xl font-bold text-orange-500 mb-2">
          {schoolData.name}
        </h1>
        <p className="text-orange-400 text-lg">
          {schoolData.tagline}
        </p>
      </div>

      {/* Section indicator */}
      <div className="fixed bottom-8 right-8 z-10 pointer-events-none">
        <div className="bg-black/80 border-2 border-orange-500 rounded-lg px-6 py-3">
          <p className="text-orange-500 font-bold text-lg capitalize">
            {currentSection.replace('-', ' ')}
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="fixed bottom-8 left-8 z-10 pointer-events-none">
        <div className="bg-black/80 border border-orange-500/50 rounded-lg px-4 py-2 text-sm">
          <p className="text-orange-400">
            🖱️ Drag to rotate • Scroll to zoom • Click navigation to jump
          </p>
        </div>
      </div>
    </div>
  );
}
