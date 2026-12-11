import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const skills = [
    { name: "React", color: "#61dafb" },
    { name: "JavaScript", color: "#f7df1e" },
    { name: "HTML5", color: "#f06529" },
    { name: "CSS3", color: "#4b8bbe" },
    { name: "Bootstrap", color: "#a78bfa" },
    { name: "Java", color: "#f89820" },
    { name: "SQL", color: "#67e8f9" },
    { name: "Node.js", color: "#83cd29" },
    { name: "Express", color: "#d7dce5" },
    { name: "MongoDB", color: "#4db33d" },
    { name: "Git", color: "#f05032" },
    { name: "GitHub", color: "#d8e1ff" },
];

const SkillObject = ({ skill, index, position, onHover, onSelect }) => {
    const ref = useRef(null);
    const time = useRef(index * 0.6);
    const hovered = useRef(false);
    const color = useMemo(() => new THREE.Color(skill.color), [skill.color]);

    useFrame((_, delta) => {
        if (!ref.current) return;
        time.current += delta;
        const t = time.current;
        ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.12;
        ref.current.rotation.x += delta * (0.18 + (index % 3) * 0.05);
        ref.current.rotation.y += delta * (0.22 + (index % 4) * 0.04);
        const targetScale = hovered.current ? 1.28 : 1;
        ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, targetScale, 8, delta));
    });

    const shape = index % 4;

    return (
        <mesh
            ref={ref}
            position={position}
            onPointerOver={(event) => {
                event.stopPropagation();
                hovered.current = true;
                onHover(skill.name);
            }}
            onPointerOut={() => {
                hovered.current = false;
                onHover("");
            }}
            onClick={(event) => {
                event.stopPropagation();
                onSelect(skill.name);
            }}
        >
            {shape === 0 && <icosahedronGeometry args={[0.25, 1]} />}
            {shape === 1 && <octahedronGeometry args={[0.29, 0]} />}
            {shape === 2 && <dodecahedronGeometry args={[0.25, 0]} />}
            {shape === 3 && <torusGeometry args={[0.2, 0.07, 12, 28]} />}
            <meshPhysicalMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.4}
                metalness={0.68}
                roughness={0.2}
                clearcoat={0.8}
                clearcoatRoughness={0.18}
            />
        </mesh>
    );
};

const SkillConstellation = ({ onHover, onSelect }) => {
    const group = useRef(null);
    const pointer = useRef({ x: 0, y: 0 });
    const positions = useMemo(() => {
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        return skills.map((_, index) => {
            const y = 1 - (index / (skills.length - 1)) * 2;
            const radius = Math.sqrt(1 - y * y);
            const angle = goldenAngle * index;
            return [
                Math.cos(angle) * radius * 2.05,
                y * 1.72,
                Math.sin(angle) * radius * 1.15,
            ];
        });
    }, []);

    useFrame((state, delta) => {
        pointer.current.x = THREE.MathUtils.damp(pointer.current.x, state.pointer.x, 2, delta);
        pointer.current.y = THREE.MathUtils.damp(pointer.current.y, state.pointer.y, 2, delta);
        if (!group.current) return;
        group.current.rotation.y += delta * 0.055;
        group.current.rotation.x = pointer.current.y * 0.12;
        group.current.rotation.z = -pointer.current.x * 0.08;
    });

    return (
        <>
            <ambientLight intensity={0.55} />
            <pointLight color="#9b7dff" intensity={28} distance={10} position={[3, 3, 4]} />
            <pointLight color="#4de4ff" intensity={18} distance={9} position={[-3, -2, 2]} />
            <group ref={group}>
                {skills.map((skill, index) => (
                    <SkillObject
                        key={skill.name}
                        skill={skill}
                        index={index}
                        position={positions[index]}
                        onHover={onHover}
                        onSelect={onSelect}
                    />
                ))}
            </group>
        </>
    );
};

const SkillsScene = ({ active, onHover, onSelect }) => (
    <Canvas
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[1, 1.2]}
        frameloop={active ? "always" : "demand"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        aria-hidden="true"
    >
        <SkillConstellation onHover={onHover} onSelect={onSelect} />
    </Canvas>
);

export default SkillsScene;
