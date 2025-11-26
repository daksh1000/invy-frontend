import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Box } from '@mui/material';

/**
 * Animated 3D sphere that rotates and distorts
 */
function AnimatedSphere({ position, color, speed }) {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += speed;
            meshRef.current.rotation.y += speed * 0.5;
            // Subtle floating animation
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
        }
    });

    return (
        <Sphere ref={meshRef} args={[1, 100, 200]} position={position} scale={2}>
            <MeshDistortMaterial
                color={color}
                attach="material"
                distort={0.3}
                speed={2}
                roughness={0.2}
                metalness={0.8}
            />
        </Sphere>
    );
}

/**
 * 3D Background component with floating geometric shapes
 */
const ThreeBackground = () => {
    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            }}
        >
            <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
                {/* Ambient light for overall scene illumination */}
                <ambientLight intensity={0.5} />

                {/* Directional light for highlights */}
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#667eea" />

                {/* Animated spheres */}
                <AnimatedSphere position={[-3, 0, 0]} color="#667eea" speed={0.01} />
                <AnimatedSphere position={[3, 0, -2]} color="#764ba2" speed={0.008} />
                <AnimatedSphere position={[0, -2, -1]} color="#f093fb" speed={0.012} />

                {/* Orbit controls for subtle mouse interaction */}
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
            </Canvas>
        </Box>
    );
};

export default ThreeBackground;
