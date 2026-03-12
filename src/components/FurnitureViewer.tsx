import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Float, MeshDistortMaterial, PresentationControls } from '@react-three/drei';

const AbstractChair = () => {
  return (
    <group>
      {/* Seat */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[1, 0.1, 1]} />
        <meshStandardMaterial color="#C5A059" roughness={0.3} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.3, -0.45]}>
        <boxGeometry args={[1, 1, 0.1]} />
        <meshStandardMaterial color="#C5A059" roughness={0.3} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.4, -0.7, -0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 1]} />
        <meshStandardMaterial color="#141414" />
      </mesh>
      <mesh position={[0.4, -0.7, -0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 1]} />
        <meshStandardMaterial color="#141414" />
      </mesh>
      <mesh position={[-0.4, -0.7, 0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 1]} />
        <meshStandardMaterial color="#141414" />
      </mesh>
      <mesh position={[0.4, -0.7, 0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 1]} />
        <meshStandardMaterial color="#141414" />
      </mesh>
    </group>
  );
};

const AbstractTable = () => {
  return (
    <group>
      {/* Top */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[1, 1, 0.1, 32]} />
        <meshStandardMaterial color="#F5F5F0" roughness={0.1} metalness={0.2} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.2, 0.5, 1.4, 32]} />
        <meshStandardMaterial color="#141414" />
      </mesh>
    </group>
  );
};

export const FurnitureViewer = ({ type = 'chair' }: { type?: 'chair' | 'table' }) => {
  return (
    <div className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
        <Suspense fallback={null}>
          <PresentationControls
            global
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <Stage environment="city" intensity={0.5}>
              <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                {type === 'chair' ? <AbstractChair /> : <AbstractTable />}
              </Float>
            </Stage>
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  );
};
