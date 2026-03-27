import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const FabricMesh = () => {
    const mesh = useRef();

    useFrame((state) => {
        if (!mesh.current) return;
        const time = state.clock.getElapsedTime();
        mesh.current.rotation.x = Math.sin(time / 4) * 0.2;
        mesh.current.rotation.y = Math.sin(time / 2) * 0.2;
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={mesh}>
                <torusKnotGeometry args={[1, 0.3, 128, 32]} />
                <MeshDistortMaterial
                    color="#6F4E37"
                    speed={3}
                    distort={0.4}
                    radius={1}
                    metalness={0.5}
                    roughness={0.2}
                />
            </mesh>
        </Float>
    );
};

export const Hero3D = () => {
    return (
        <div className="absolute top-0 right-0 w-full h-full -z-10 opacity-30 pointer-events-none lg:opacity-60 xl:w-1/2">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
                <FabricMesh />
                <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
        </div>
    );
};
