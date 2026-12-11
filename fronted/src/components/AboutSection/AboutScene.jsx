import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ProfileFrame = () => {
    const frameRef = useRef(null);
    const portalRef = useRef(null);
    const coreRef = useRef(null);
    const elapsed = useRef(0);

    const edgeGeometry = useMemo(() => {
        const geometry = new THREE.BoxGeometry(1.55, 1.12, 0.1);
        const edges = new THREE.EdgesGeometry(geometry, 12);
        geometry.dispose();
        return edges;
    }, []);

    useFrame((state, delta) => {
        const { pointer } = state;
        elapsed.current += delta;
        if (frameRef.current) {
            frameRef.current.rotation.y = THREE.MathUtils.damp(
                frameRef.current.rotation.y,
                pointer.x * 0.16,
                3,
                delta,
            );
            frameRef.current.rotation.x = THREE.MathUtils.damp(
                frameRef.current.rotation.x,
                -pointer.y * 0.1,
                3,
                delta,
            );
        }
        if (portalRef.current) portalRef.current.rotation.z += delta * 0.28;
        if (coreRef.current) {
            coreRef.current.rotation.y += delta * 0.32;
            coreRef.current.position.y = Math.sin(elapsed.current * 0.7) * 0.06;
        }
    });

    return (
        <>
            <ambientLight intensity={0.65} />
            <pointLight color="#6eeaff" intensity={18} distance={7} position={[2, 1.5, 3]} />
            <pointLight color="#8b5cf6" intensity={12} distance={6} position={[-2, -1, 2]} />
            <group ref={frameRef}>
                <mesh>
                    <boxGeometry args={[1.55, 1.12, 0.1]} />
                    <meshPhysicalMaterial
                        color="#151a38"
                        emissive="#172d60"
                        emissiveIntensity={0.18}
                        metalness={0.28}
                        roughness={0.22}
                        transparent
                        opacity={0.24}
                        side={THREE.DoubleSide}
                    />
                </mesh>
                <lineSegments geometry={edgeGeometry}>
                    <lineBasicMaterial color="#83ebff" toneMapped={false} />
                </lineSegments>
                <mesh position={[0, 0, 0.16]} ref={portalRef}>
                    <torusGeometry args={[0.38, 0.025, 12, 88]} />
                    <meshStandardMaterial
                        color="#a78bfa"
                        emissive="#815bff"
                        emissiveIntensity={1.8}
                        metalness={0.62}
                        roughness={0.18}
                    />
                </mesh>
                <mesh ref={coreRef} position={[0, 0, 0.12]}>
                    <icosahedronGeometry args={[0.21, 2]} />
                    <meshStandardMaterial
                        color="#5e53e8"
                        emissive="#573bff"
                        emissiveIntensity={0.85}
                        metalness={0.72}
                        roughness={0.2}
                    />
                </mesh>
                <mesh position={[-0.57, 0.39, 0.12]} scale={0.055}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshBasicMaterial color="#77efff" toneMapped={false} />
                </mesh>
                <mesh position={[0.57, -0.39, 0.12]} scale={0.045}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshBasicMaterial color="#b49cff" toneMapped={false} />
                </mesh>
            </group>
        </>
    );
};

const AboutScene = ({ active }) => (
    <Canvas
        camera={{ position: [0, 0, 3.8], fov: 36 }}
        dpr={[1, 1.15]}
        frameloop={active ? "always" : "demand"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        aria-hidden="true"
    >
        <ProfileFrame />
    </Canvas>
);

export default AboutScene;
