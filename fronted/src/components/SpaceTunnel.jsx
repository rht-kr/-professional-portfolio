import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import * as THREE from "three";

const TunnelContents = () => {
    const tunnelRef = useRef(null);
    const starsRef = useRef(null);
    const scrollProgress = useRef(0);
    const pointer = useRef({ x: 0, y: 0 });
    const camera = useThree((state) => state.camera);
    const cameraRef = useRef(null);
    const width = useThree((state) => state.size.width);
    const particleCount = width < 640 ? 420 : 1500;

    const particleData = useMemo(() => {
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const cyan = new THREE.Color("#48dff6");
        const purple = new THREE.Color("#8d72ff");

        for (let index = 0; index < particleCount; index += 1) {
            const offset = index * 3;
            positions[offset] = THREE.MathUtils.randFloatSpread(36);
            positions[offset + 1] = THREE.MathUtils.randFloatSpread(22);
            positions[offset + 2] = THREE.MathUtils.randFloat(-58, 15);
            const color = index % 3 === 0 ? purple : cyan;
            colors[offset] = color.r;
            colors[offset + 1] = color.g;
            colors[offset + 2] = color.b;
        }

        return { positions, colors };
    }, [particleCount]);

    const rings = useMemo(() => Array.from({ length: 24 }, (_, index) => ({
        position: 10 - index * 2.8,
        radius: 4.7 + Math.sin(index * 0.72) * 0.7,
        color: index % 2 === 0 ? "#52dff5" : "#9775ff",
        rotation: (index % 2 === 0 ? 1 : -1) * index * 0.12,
        opacity: 0.2 + (index % 4) * 0.045,
    })), []);

    useEffect(() => {
        cameraRef.current = camera;
    }, [camera]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const trigger = ScrollTrigger.create({
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
                scrollProgress.current = self.progress;
            },
        });
        const handlePointerMove = (event) => {
            pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        return () => {
            trigger.kill();
            window.removeEventListener("pointermove", handlePointerMove);
        };
    }, []);

    useFrame((_, delta) => {
        const controlledCamera = cameraRef.current;
        if (!controlledCamera) return;
        controlledCamera.position.x = THREE.MathUtils.damp(controlledCamera.position.x, pointer.current.x * 0.42, 1.7, delta);
        controlledCamera.position.y = THREE.MathUtils.damp(controlledCamera.position.y, pointer.current.y * 0.28, 1.7, delta);
        controlledCamera.position.z = THREE.MathUtils.damp(controlledCamera.position.z, 12 - scrollProgress.current * 54, 2.1, delta);
        controlledCamera.lookAt(pointer.current.x * 0.3, pointer.current.y * 0.18, controlledCamera.position.z - 12);

        if (tunnelRef.current) {
            tunnelRef.current.rotation.z = THREE.MathUtils.damp(
                tunnelRef.current.rotation.z,
                pointer.current.x * 0.035 + scrollProgress.current * 0.14,
                1.4,
                delta,
            );
        }
        if (starsRef.current) {
            starsRef.current.rotation.z += delta * 0.003;
        }
    });

    return (
        <>
            <points ref={starsRef}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" args={[particleData.positions, 3]} />
                    <bufferAttribute attach="attributes-color" args={[particleData.colors, 3]} />
                </bufferGeometry>
                <pointsMaterial
                    vertexColors
                    size={0.04}
                    transparent
                    opacity={0.55}
                    sizeAttenuation
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>
            <group ref={tunnelRef}>
                {rings.map((ring, index) => (
                    <mesh
                        key={index}
                        position={[0, 0, ring.position]}
                        rotation={[0, 0, ring.rotation]}
                    >
                        <torusGeometry args={[ring.radius, 0.012, 6, 96]} />
                        <meshBasicMaterial
                            color={ring.color}
                            transparent
                            opacity={ring.opacity}
                            toneMapped={false}
                            depthWrite={false}
                            blending={THREE.AdditiveBlending}
                        />
                    </mesh>
                ))}
            </group>
        </>
    );
};

const SpaceTunnel = ({ active }) => (
    <Canvas
        className="space-tunnel-canvas"
        camera={{ position: [0, 0, 12], fov: 58, near: 0.1, far: 100 }}
        dpr={[1, 1.2]}
        frameloop={active ? "always" : "demand"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        aria-hidden="true"
    >
        <TunnelContents />
    </Canvas>
);

export default SpaceTunnel;
