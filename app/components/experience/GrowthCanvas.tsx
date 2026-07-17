"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { scenes, sceneAt, scrollState } from "@/app/lib/scenes";

type Quality = "high" | "medium" | "low";

function SceneSystem({ range, children, rotation = 0 }: { range: [number, number]; children: React.ReactNode; rotation?: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    const midpoint = (range[0] + range[1]) / 2;
    const half = (range[1] - range[0]) * .85;
    const strength = THREE.MathUtils.smoothstep(1 - Math.min(1, Math.abs(scrollState.progress - midpoint) / half), 0, 1);
    group.current.visible = strength > .015;
    const scale = .72 + strength * .28;
    group.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 1 - Math.exp(-delta * 5));
    group.current.rotation.y += delta * rotation * strength;
  });
  return <group ref={group}>{children}</group>;
}

function DiagnosticSystem() {
  const pieces = [[-3,1,-1],[-2.5,-1.3,0],[2.8,1.4,-1],[3,-1,1],[-1.4,1.8,-2]] as [number,number,number][];
  return <SceneSystem range={[.10,.19]} rotation={-.04}>{pieces.map((position,index)=><group position={position} rotation={[index*.25,index*.4,index*.1]} key={index}><mesh><boxGeometry args={[1.05,.62,.05]} /><meshStandardMaterial color="#5a626c" wireframe opacity={.45} transparent /></mesh><mesh position={[0,-.42,0]}><boxGeometry args={[.7,.025,.025]} /><meshBasicMaterial color={index%2 ? "#a95048" : "#556c88"} /></mesh></group>)}</SceneSystem>;
}

function WebsiteSystem() {
  return <SceneSystem range={[.19,.31]} rotation={.025}><group position={[-1.8,0,-1.5]} rotation={[0,.2,0]}><mesh><boxGeometry args={[3.4,2.2,.08]} /><meshStandardMaterial color="#74879a" transparent opacity={.16} roughness={.25} metalness={.4} /></mesh><mesh position={[0,.78,.06]}><boxGeometry args={[2.8,.09,.02]} /><meshBasicMaterial color="#447dc3" /></mesh>{[-.72,0,.72].map((x)=><mesh key={x} position={[x,-.05,.08]}><boxGeometry args={[.58,.76,.025]} /><meshStandardMaterial color="#a6b2be" transparent opacity={.32} /></mesh>)}</group><group position={[2.3,-.5,-.5]} rotation={[0,-.25,.05]}>{[1.1,.82,.58].map((height,index)=><mesh key={height} position={[index*.65,0,0]}><boxGeometry args={[.48,height,.04]} /><meshStandardMaterial color="#6e8fb4" transparent opacity={.25} /></mesh>)}</group></SceneSystem>;
}

function CampaignSystem() {
  const nodes = [[-3,1,0],[-3,-1,0],[-1.6,.5,-1],[-1.4,-.7,0],[1.4,0,0],[3,0,-1]] as [number,number,number][];
  return <SceneSystem range={[.31,.43]} rotation={-.02}>{nodes.map((position,index)=><mesh position={position} key={index}><sphereGeometry args={[index === nodes.length - 1 ? .18 : .09,14,14]} /><meshStandardMaterial color={index===nodes.length-1?"#d5a459":"#4385d2"} emissive={index===nodes.length-1?"#6d431b":"#123b70"} emissiveIntensity={1} /></mesh>)}{nodes.slice(0,-1).map((position,index)=>{const end=nodes[index+1];const start=new THREE.Vector3(...position), finish=new THREE.Vector3(...end), mid=start.clone().add(finish).multiplyScalar(.5),length=start.distanceTo(finish);return <mesh key={`route-${index}`} position={mid} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),finish.clone().sub(start).normalize())}><cylinderGeometry args={[.012,.012,length,6]} /><meshBasicMaterial color="#315b88" transparent opacity={.55} /></mesh>})}</SceneSystem>;
}

function CreatorSystem() { return <SceneSystem range={[.43,.53]} rotation={.018}><group position={[0,0,-1]} rotation={[0,-.2,.05]}><mesh><boxGeometry args={[1.35,2.75,.12]} /><meshStandardMaterial color="#77899a" metalness={.65} roughness={.25} /></mesh><mesh position={[0,0,.07]}><planeGeometry args={[1.14,2.38]} /><meshStandardMaterial color="#132033" emissive="#173a62" emissiveIntensity={.45} /></mesh></group>{[-2.7,-1.55,1.8,3].map((x,index)=><group key={x} position={[x,index%2?.75:-.65,-1.5]} rotation={[0,index<2?.25:-.25,index*.04]}><mesh><boxGeometry args={[.86,1.35,.035]} /><meshStandardMaterial color="#7a8c9d" transparent opacity={.24} /></mesh><mesh position={[0,-.78,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.23,.012,6,24]} /><meshBasicMaterial color={index%2?"#d5a459":"#4b8fe8"} /></mesh></group>)}</SceneSystem>; }

function PortalSystem() { return <SceneSystem range={[.62,.76]} rotation={.05}><mesh position={[0,0,-2]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[3,.035,8,100]} /><meshBasicMaterial color="#588fd0" transparent opacity={.55} /></mesh>{[-3.2,3.2].map((x,index)=><mesh key={x} position={[x,index?-.5:.5,-1]} rotation={[0,index?-.25:.25,0]}><boxGeometry args={[2.1,1.25,.06]} /><meshStandardMaterial color="#8294a8" transparent opacity={.16} /></mesh>)}</SceneSystem>; }

function ResultsSystem() { return <SceneSystem range={[.76,.82]}>{[-2.4,-.8,.8,2.4].map((x,index)=><group key={x} position={[x,index%2?.35:-.2,-1]}><mesh><boxGeometry args={[1.18,1.5,.08]} /><meshStandardMaterial color="#5f7083" metalness={.55} roughness={.35} transparent opacity={.28} /></mesh><mesh position={[0,.25,.08]}><torusGeometry args={[.28,.025,8,36,Math.PI*(1.2+index*.18)]} /><meshBasicMaterial color={index===3?"#d5a459":"#4b8fe8"} /></mesh></group>)}</SceneSystem>; }

function ProcessSystem() { return <SceneSystem range={[.82,.90]} rotation={.1}>{[0,1,2,3].map(index=>{const angle=index/4*Math.PI*2;return <group key={index} position={[Math.cos(angle)*2.9,Math.sin(angle)*1.7,-.6]}><mesh><octahedronGeometry args={[.22,0]} /><meshStandardMaterial color={index===0?"#d5a459":"#557ca8"} emissive="#183d68" emissiveIntensity={.7} /></mesh><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[.38,.012,6,30]} /><meshBasicMaterial color="#647383" /></mesh></group>})}</SceneSystem>; }

function LightRig() {
  const key = useRef<THREE.DirectionalLight>(null);
  const blue = useRef<THREE.PointLight>(null);
  useFrame((_, delta) => {
    if (!key.current || !blue.current) return;
    const scene = sceneAt(scrollState.progress);
    const warm = scene.lighting === "warning" || scene.lighting === "personal";
    key.current.color.lerp(new THREE.Color(warm ? "#ffd0a0" : "#dbe8ff"), 1 - Math.exp(-delta * 3));
    key.current.intensity = THREE.MathUtils.damp(key.current.intensity, scene.lighting === "calm" ? 1.4 : 2.2, 3, delta);
    blue.current.intensity = THREE.MathUtils.damp(blue.current.intensity, scene.lighting === "command" || scene.lighting === "social" ? 24 : 14, 3, delta);
  });
  return <><directionalLight ref={key} position={[4,5,4]} intensity={2.2} castShadow /><pointLight ref={blue} position={[-4,-2,3]} intensity={18} distance={9} color="#175dc0" /></>;
}

function GrowthCore({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const nodes = useMemo(() => Array.from({ length: quality === "high" ? 12 : 7 }, (_, index) => {
    const angle = (index / (quality === "high" ? 12 : 7)) * Math.PI * 2;
    return [Math.cos(angle) * 2.05, Math.sin(angle * 1.7) * .7, Math.sin(angle) * 2.05] as [number, number, number];
  }), [quality]);

  useFrame((state, delta) => {
    if (!group.current || !rings.current || !inner.current) return;
    const scene = sceneAt(scrollState.progress);
    const nextIndex = Math.min(scenes.length - 1, scenes.indexOf(scene) + 1);
    const next = scenes[nextIndex];
    const local = Math.max(0, Math.min(1, (scrollState.progress - scene.start) / Math.max(.001, scene.end - scene.start)));
    const ease = THREE.MathUtils.smoothstep(local, 0, 1);
    const targetPosition = new THREE.Vector3(...scene.core).lerp(new THREE.Vector3(...next.core), ease);
    group.current.position.lerp(targetPosition, 1 - Math.exp(-delta * 4));
    const pointerX = scrollState.reducedMotion ? 0 : state.pointer.x * .06;
    const pointerY = scrollState.reducedMotion ? 0 : state.pointer.y * .04;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, THREE.MathUtils.lerp(scene.rotation[0], next.rotation[0], ease) - pointerY, 4, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, THREE.MathUtils.lerp(scene.rotation[1], next.rotation[1], ease) + state.clock.elapsedTime * .035 + pointerX, 4, delta);
    rings.current.rotation.z += delta * (.035 + scene.energy * .04);
    const material = inner.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = THREE.MathUtils.damp(material.emissiveIntensity, .25 + scene.energy * 1.4, 4, delta);
  });

  return <Float speed={quality === "low" ? .35 : .7} rotationIntensity={.08} floatIntensity={.2}>
    <group ref={group}>
      <mesh castShadow={quality === "high"}><icosahedronGeometry args={[.82, quality === "high" ? 4 : 2]} /><meshStandardMaterial color="#777d83" metalness={.92} roughness={.23} /></mesh>
      <mesh ref={inner}><sphereGeometry args={[.55, 32, 32]} /><meshStandardMaterial color="#0a1d39" emissive="#1769dd" emissiveIntensity={.5} metalness={.4} roughness={.18} /></mesh>
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2, .2, 0]}><torusGeometry args={[1.35, .035, 8, 110, Math.PI * 1.72]} /><meshStandardMaterial color="#b8c0c8" metalness={.9} roughness={.25} /></mesh>
        <mesh rotation={[.35, .2, Math.PI / 2]}><torusGeometry args={[1.63, .055, 8, 110, Math.PI * 1.52]} /><meshStandardMaterial color="#444b53" metalness={.88} roughness={.34} /></mesh>
        <mesh rotation={[.8, 0, .3]}><torusGeometry args={[1.88, .022, 8, 110, Math.PI * 1.82]} /><meshStandardMaterial color="#2370d8" emissive="#0b3c8c" emissiveIntensity={.8} metalness={.65} roughness={.3} /></mesh>
      </group>
      {nodes.map((position, index) => <mesh position={position} key={index}><sphereGeometry args={[index % 3 === 0 ? .075 : .035, 10, 10]} /><meshBasicMaterial color={index % 3 === 0 ? "#d5a459" : "#4f86c6"} /></mesh>)}
      {[-1, 1].map((side) => <mesh key={side} position={[side * 1.1, side * .18, .4]} rotation={[0, side * .4, side * .2]}><boxGeometry args={[.48, .75, .045]} /><meshPhysicalMaterial color="#7790a8" transparent opacity={.18} roughness={.15} metalness={.1} transmission={quality === "high" ? .6 : 0} /></mesh>)}
    </group>
  </Float>;
}

function CameraRig() {
  const { camera } = useThree();
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const target = useRef(new THREE.Vector3());
  useEffect(() => { cameraRef.current = camera as THREE.PerspectiveCamera; }, [camera]);
  useFrame((_, delta) => {
    const activeCamera = cameraRef.current;
    if (!activeCamera) return;
    const scene = sceneAt(scrollState.progress);
    const next = scenes[Math.min(scenes.length - 1, scenes.indexOf(scene) + 1)];
    const local = THREE.MathUtils.smoothstep((scrollState.progress - scene.start) / Math.max(.001, scene.end - scene.start), 0, 1);
    const position = new THREE.Vector3(...scene.camera).lerp(new THREE.Vector3(...next.camera), local);
    activeCamera.position.lerp(position, 1 - Math.exp(-delta * 3.2));
    target.current.lerp(new THREE.Vector3(...scene.target).lerp(new THREE.Vector3(...next.target), local), 1 - Math.exp(-delta * 4));
    activeCamera.fov = THREE.MathUtils.damp(activeCamera.fov, THREE.MathUtils.lerp(scene.focalLength, next.focalLength, local), 3, delta);
    activeCamera.updateProjectionMatrix();
    activeCamera.lookAt(target.current);
  });
  return null;
}

function Scene({ quality, onReady }: { quality: Quality; onReady: () => void }) {
  const { setFrameloop } = useThree();
  useEffect(() => { onReady(); const handle = () => setFrameloop(document.hidden ? "never" : "always"); document.addEventListener("visibilitychange", handle); return () => document.removeEventListener("visibilitychange", handle); }, [onReady, setFrameloop]);
  return <>
    <fog attach="fog" args={["#050608", 7, 20]} />
    <ambientLight intensity={.45} color="#8aa5c8" />
    <LightRig />
    <pointLight position={[3, 1, 2]} intensity={7} distance={6} color="#d29a4b" />
    <Stars radius={15} depth={20} count={quality === "high" ? 900 : quality === "medium" ? 420 : 120} factor={1.2} saturation={0} fade speed={.2} />
    <DiagnosticSystem /><WebsiteSystem /><CampaignSystem /><CreatorSystem /><PortalSystem /><ResultsSystem /><ProcessSystem />
    <GrowthCore quality={quality} /><CameraRig />
  </>;
}

export default function GrowthCanvas({ quality, onReady }: { quality: Quality; onReady: () => void }) {
  return <Canvas dpr={quality === "high" ? [1, 1.65] : quality === "medium" ? [1, 1.25] : 1} camera={{ fov: 42, position: [0, 0, 7.2] }} gl={{ antialias: quality !== "low", alpha: true, powerPreference: quality === "high" ? "high-performance" : "low-power" }} shadows={quality === "high"} fallback={<div className="webgl-fallback" />}>
    <Scene quality={quality} onReady={onReady} />
  </Canvas>;
}
