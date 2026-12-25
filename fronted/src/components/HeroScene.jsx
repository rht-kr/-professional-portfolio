import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import * as THREE from "three";

const FloatingGroup = ({ children, speed = 1, rotationIntensity = 1, floatIntensity = 1, ...props }) => {
    const ref = useRef(null);
    const elapsed = useRef(0);

    useFrame((_, delta) => {
        if (!ref.current) return;
        elapsed.current += delta * speed;
        const time = elapsed.current;
        ref.current.rotation.set(
            (Math.cos(time / 4) / 8) * rotationIntensity,
            (Math.sin(time / 4) / 8) * rotationIntensity,
            (Math.sin(time / 4) / 20) * rotationIntensity,
        );
        ref.current.position.y = (Math.sin(time / 4) / 10) * floatIntensity;
    });

    return <group {...props}><group ref={ref}>{children}</group></group>;
};

const SparkleField = ({ count }) => {
    const ref = useRef(null);
    const positions = useMemo(() => {
        const points = new Float32Array(count * 3);
        for (let index = 0; index < points.length; index += 1) {
            points[index] = THREE.MathUtils.randFloatSpread(5.5);
        }
        return points;
    }, [count]);

    useFrame((_, delta) => {
        if (!ref.current) return;
        ref.current.rotation.y += delta * 0.024;
        ref.current.rotation.x += delta * 0.008;
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial
                color="#9edbff"
                size={0.045}
                transparent
                opacity={0.68}
                sizeAttenuation
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

const GlassPanel = ({ position, rotation, label }) => {
    const frameGeometry = useMemo(() => {
        const panelGeometry = new THREE.BoxGeometry(1.38, 0.62, 0.045);
        const edges = new THREE.EdgesGeometry(panelGeometry, 15);
        panelGeometry.dispose();
        return edges;
    }, []);

    return (
        <FloatingGroup speed={1.2} rotationIntensity={0.12} floatIntensity={0.2}>
            <group position={position} rotation={rotation}>
                <mesh>
                    <boxGeometry args={[1.38, 0.62, 0.045]} />
                    <meshPhysicalMaterial
                        color="#111a35"
                        emissive="#334caa"
                        emissiveIntensity={0.28}
                        metalness={0.35}
                        roughness={0.16}
                        transparent
                        opacity={0.78}
                    />
                </mesh>
                <lineSegments geometry={frameGeometry}>
                    <lineBasicMaterial color="#9edbff" toneMapped={false} />
                </lineSegments>
                <mesh position={[-0.31, 0.1, 0.035]}>
                    <planeGeometry args={[0.55, 0.035]} />
                    <meshBasicMaterial color="#bea5ff" transparent opacity={0.88} />
                </mesh>
                <mesh position={[-0.23, -0.02, 0.035]}>
                    <planeGeometry args={[0.7, 0.018]} />
                    <meshBasicMaterial color="#9edbff" transparent opacity={0.62} />
                </mesh>
                <mesh position={[-0.34, -0.12, 0.035]}>
                    <planeGeometry args={[0.48, 0.018]} />
                    <meshBasicMaterial color="#9edbff" transparent opacity={0.38} />
                </mesh>
                <mesh position={[0.51, -0.2, 0.04]}>
                    <circleGeometry args={[0.035, 16]} />
                    <meshBasicMaterial color={label === "UI" ? "#bea5ff" : "#9edbff"} />
                </mesh>
            </group>
        </FloatingGroup>
    );
};

const HolographicAvatar = () => {
    const ref = useRef(null);
    const elapsed = useRef(0);

    useFrame((_, delta) => {
        if (!ref.current) return;
        elapsed.current += delta;
        ref.current.rotation.y = Math.sin(elapsed.current * 0.38) * 0.1;
        ref.current.position.y = -0.1 + Math.sin(elapsed.current * 0.7) * 0.035;
    });

    return (
        <group ref={ref} position={[0, -0.1, 1.38]} scale={0.67}>
            <mesh position={[0, 0.43, 0]}>
                <sphereGeometry args={[0.34, 28, 20]} />
                <meshPhysicalMaterial
                    color="#a8efff"
                    emissive="#2ecfff"
                    emissiveIntensity={0.65}
                    metalness={0.36}
                    roughness={0.18}
                    transparent
                    opacity={0.64}
                />
            </mesh>
            <mesh position={[0, 0.46, 0.25]}>
                <boxGeometry args={[0.43, 0.105, 0.035]} />
                <meshBasicMaterial color="#6eeaff" toneMapped={false} />
            </mesh>
            {[-0.11, 0.11].map((x) => (
                <mesh key={x} position={[x, 0.46, 0.274]}>
                    <sphereGeometry args={[0.027, 12, 8]} />
                    <meshBasicMaterial color="#ffffff" toneMapped={false} />
                </mesh>
            ))}
            <mesh position={[0, 0.43, 0]} rotation={[0, 0, 0.12]}>
                <torusGeometry args={[0.365, 0.012, 8, 48]} />
                <meshBasicMaterial color="#b6a0ff" transparent opacity={0.82} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.31, 0.43, 0.68, 8]} />
                <meshPhysicalMaterial
                    color="#4569c8"
                    emissive="#3158d5"
                    emissiveIntensity={0.5}
                    metalness={0.54}
                    roughness={0.2}
                    transparent
                    opacity={0.58}
                />
            </mesh>
            <mesh position={[0, 0.12, 0.23]}>
                <boxGeometry args={[0.36, 0.19, 0.04]} />
                <meshBasicMaterial color="#14234d" transparent opacity={0.92} />
            </mesh>
            {[-0.1, 0, 0.1].map((x, index) => (
                <mesh key={x} position={[x, 0.14 - index * 0.035, 0.255]}>
                    <planeGeometry args={[index === 1 ? 0.12 : 0.19, 0.012]} />
                    <meshBasicMaterial color={index === 1 ? "#b99cff" : "#71e8ff"} transparent opacity={0.9} />
                </mesh>
            ))}
            {[-1, 1].map((side) => (
                <group key={side} position={[side * 0.43, -0.03, 0]}>
                    <mesh rotation={[0, 0, side * -0.18]}>
                        <cylinderGeometry args={[0.095, 0.12, 0.52, 10]} />
                        <meshStandardMaterial color="#6e8fe2" emissive="#3271e8" emissiveIntensity={0.6} transparent opacity={0.62} />
                    </mesh>
                    <mesh position={[side * 0.045, -0.32, 0]}>
                        <sphereGeometry args={[0.12, 14, 10]} />
                        <meshStandardMaterial color="#83e9ff" emissive="#2ecfff" emissiveIntensity={0.8} transparent opacity={0.72} />
                    </mesh>
                </group>
            ))}
            <mesh position={[0, 0.82, 0]}>
                <cylinderGeometry args={[0.018, 0.025, 0.17, 8]} />
                <meshBasicMaterial color="#a5f3fc" />
            </mesh>
            <mesh position={[0, 0.92, 0]}>
                <sphereGeometry args={[0.045, 12, 10]} />
                <meshBasicMaterial color="#c4b5fd" toneMapped={false} />
            </mesh>
        </group>
    );
};

const SceneContents = ({ prefersReducedMotion }) => {
    const worldRef = useRef(null);
    const coreRef = useRef(null);
    const orbitRef = useRef(null);
    const lightRef = useRef(null);
    const beamRef = useRef(null);
    const cameraRef = useRef(null);
    const entranceProgress = useRef({ value: 0 });
    const scrollProgress = useRef(0);
    const camera = useThree((state) => state.camera);
    const particleCount = useMemo(() => (window.innerWidth < 640 ? 46 : 110), []);

    useEffect(() => {
        cameraRef.current = camera;
    }, [camera]);

    useEffect(() => {
        entranceProgress.current.value = prefersReducedMotion ? 1 : 0;
        if (prefersReducedMotion) return undefined;

        const entrance = gsap.to(entranceProgress.current, {
            value: 1,
            duration: 1.65,
            delay: 0.12,
            ease: "power3.out",
        });
        return () => entrance.kill();
    }, [prefersReducedMotion]);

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

        return () => trigger.kill();
    }, []);

    useFrame((state, delta) => {
        if (!worldRef.current || !coreRef.current || !orbitRef.current || !lightRef.current || !cameraRef.current) return;

        const { pointer } = state;
        const controlledCamera = cameraRef.current;
        const progress = scrollProgress.current;
        worldRef.current.rotation.x = THREE.MathUtils.damp(worldRef.current.rotation.x, pointer.y * 0.12, 3, delta);
        worldRef.current.rotation.y = THREE.MathUtils.damp(worldRef.current.rotation.y, pointer.x * 0.17, 3, delta);
        coreRef.current.rotation.y += delta * 0.22;
        coreRef.current.rotation.x = THREE.MathUtils.damp(coreRef.current.rotation.x, pointer.y * 0.1, 2, delta);
        orbitRef.current.rotation.y += delta * 0.08;
        if (beamRef.current) beamRef.current.rotation.z += delta * 0.08;
        controlledCamera.position.x = THREE.MathUtils.damp(controlledCamera.position.x, pointer.x * 0.28, 2.2, delta);
        controlledCamera.position.y = THREE.MathUtils.damp(controlledCamera.position.y, pointer.y * 0.2, 2.2, delta);
        const portalExitDepth = THREE.MathUtils.lerp(1.7, 6, entranceProgress.current.value);
        controlledCamera.position.z = THREE.MathUtils.damp(controlledCamera.position.z, portalExitDepth - progress * 0.65, 1.8, delta);
        controlledCamera.lookAt(0, 0, 0);
        lightRef.current.position.x = pointer.x * 2.1;
        lightRef.current.position.y = pointer.y * 1.8;
    });

    return (
        <>
            <ambientLight intensity={0.55} />
            <pointLight ref={lightRef} color="#9a7dff" intensity={18} distance={9} />
            <pointLight color="#61cfff" intensity={8} distance={7} position={[-3, -2, -2]} />
            <SparkleField count={particleCount} />
            <group ref={worldRef}>
                <group ref={orbitRef}>
                    <mesh ref={coreRef}>
                        <icosahedronGeometry args={[1.08, 4]} />
                        <meshPhysicalMaterial
                            color="#5541c8"
                            emissive="#543aff"
                            emissiveIntensity={0.48}
                            metalness={0.72}
                            roughness={0.19}
                            clearcoat={0.82}
                            clearcoatRoughness={0.18}
                        />
                    </mesh>
                    <mesh scale={1.17}>
                        <icosahedronGeometry args={[1.08, 2]} />
                        <meshBasicMaterial color="#a8cfff" wireframe transparent opacity={0.2} />
                    </mesh>
                    <mesh rotation={[0.8, 0.3, 0.2]}>
                        <torusGeometry args={[1.55, 0.009, 8, 128]} />
                        <meshBasicMaterial color="#9edbff" transparent opacity={0.72} />
                    </mesh>
                    <mesh rotation={[1.28, -0.5, 0.6]}>
                        <torusGeometry args={[1.82, 0.006, 8, 128]} />
                        <meshBasicMaterial color="#bea5ff" transparent opacity={0.5} />
                    </mesh>
                    <mesh rotation={[0.18, 0.26, 0.08]}>
                        <torusGeometry args={[1.22, 0.055, 16, 160]} />
                        <meshStandardMaterial
                            color="#9edbff"
                            emissive="#697df0"
                            emissiveIntensity={2.2}
                            metalness={0.7}
                            roughness={0.16}
                        />
                    </mesh>
                    <mesh rotation={[-0.2, -0.34, 0.16]}>
                        <torusGeometry args={[1.08, 0.012, 8, 160]} />
                        <meshBasicMaterial color="#bd9bff" toneMapped={false} />
                    </mesh>
                    <group position={[0, 0.05, 0.12]}>
                        <mesh scale={0.7}>
                            <icosahedronGeometry args={[1, 2]} />
                            <meshPhysicalMaterial
                                color="#9edbff"
                                emissive="#7660e9"
                                emissiveIntensity={0.38}
                                metalness={0.72}
                                roughness={0.2}
                                clearcoat={1}
                                clearcoatRoughness={0.15}
                            />
                        </mesh>
                        <mesh scale={0.83} rotation={[0.24, 0.2, 0]}>
                            <icosahedronGeometry args={[1, 1]} />
                            <meshBasicMaterial color="#83d7ff" wireframe transparent opacity={0.4} />
                        </mesh>
                        <mesh rotation={[0.5, 0.7, 0.2]}>
                            <torusGeometry args={[0.94, 0.012, 8, 128]} />
                            <meshBasicMaterial color="#decfff" transparent opacity={0.72} />
                        </mesh>
                    </group>
                    <group ref={beamRef} position={[0, 0, -0.72]}>
                        <mesh rotation={[0, 0, 0.28]}>
                            <cylinderGeometry args={[0.015, 0.075, 2.5, 8]} />
                            <meshBasicMaterial
                                color="#9a7dff"
                                transparent
                                opacity={0.13}
                                blending={THREE.AdditiveBlending}
                                depthWrite={false}
                            />
                        </mesh>
                        <mesh rotation={[0, 0, -0.48]}>
                            <cylinderGeometry args={[0.012, 0.055, 2.15, 8]} />
                            <meshBasicMaterial
                                color="#61cfff"
                                transparent
                                opacity={0.12}
                                blending={THREE.AdditiveBlending}
                                depthWrite={false}
                            />
                        </mesh>
                    </group>
                    <FloatingGroup speed={1.7} rotationIntensity={1.1} floatIntensity={0.35}>
                        <mesh position={[1.78, 0.72, 0.15]} scale={0.2}>
                            <octahedronGeometry args={[1, 0]} />
                            <meshStandardMaterial color="#9edbff" emissive="#697df0" emissiveIntensity={1.1} metalness={0.55} roughness={0.2} />
                        </mesh>
                    </FloatingGroup>
                    <FloatingGroup speed={1.3} rotationIntensity={0.8} floatIntensity={0.28}>
                        <mesh position={[-1.85, -0.62, 0.1]} scale={0.14}>
                            <icosahedronGeometry args={[1, 0]} />
                            <meshStandardMaterial color="#83d7ff" emissive="#4e6ee8" emissiveIntensity={1.1} metalness={0.45} roughness={0.2} />
                        </mesh>
                    </FloatingGroup>
                </group>
                <GlassPanel position={[-2.08, 1.45, -0.15]} rotation={[0.03, 0.22, -0.08]} label="UI" />
                <GlassPanel position={[2.02, -1.32, -0.25]} rotation={[-0.04, -0.24, 0.08]} label="API" />
            </group>
        </>
    );
};

const HeroScene = ({ active, prefersReducedMotion }) => (
    <Canvas
        camera={{ position: [0, 0, prefersReducedMotion ? 6 : 1.7], fov: 40 }}
        dpr={[1, 1.35]}
        frameloop={active ? "always" : "demand"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback">Interactive 3D preview unavailable in this browser.</div>}
        aria-hidden="true"
    >
        <SceneContents prefersReducedMotion={prefersReducedMotion} />
    </Canvas>
);

export default HeroScene;
