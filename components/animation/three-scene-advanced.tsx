'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeSceneAdvancedProps {
  scrollProgress: number;
  audioReactive?: boolean;
  audioFrequency?: number;
}

export default function ThreeSceneAdvanced({ 
  scrollProgress, 
  audioReactive = false,
  audioFrequency = 0
}: ThreeSceneAdvancedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const geometriesRef = useRef<THREE.Mesh[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!containerRef.current || isInitialized) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0f0f0f);
    scene.fog = new THREE.Fog(0x0f0f0f, 20, 50);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    cameraRef.current = camera;
    camera.position.z = 5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance'
    });
    rendererRef.current = renderer;
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap; // ✅ Fixed constant
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd4af37, 2);
    pointLight.position.set(10, 10, 10);
    pointLight.castShadow = true;
    pointLight.shadow.mapSize.width = 2048;
    pointLight.shadow.mapSize.height = 2048;
    scene.add(pointLight);

    // Particle system
    const particleCount = 1000;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 20;
      particlePositions[i + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i + 2] = (Math.random() - 0.5) * 20;

      particleVelocities[i] = (Math.random() - 0.5) * 0.05;
      particleVelocities[i + 1] = (Math.random() - 0.5) * 0.05;
      particleVelocities[i + 2] = (Math.random() - 0.5) * 0.05;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.1,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    // Rotating geometries
    const geometries: THREE.Mesh[] = [];

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshPhongMaterial({ color: 0xd4af37, shininess: 100, emissive: 0x663300, emissiveIntensity: 0.3 })
    );
    cube.position.x = -2;
    cube.castShadow = true;
    cube.receiveShadow = true;
    scene.add(cube);
    geometries.push(cube);

    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.2, 16, 100),
      new THREE.MeshPhongMaterial({ color: 0x888888, shininess: 80 })
    );
    torus.position.x = 2;
    torus.castShadow = true;
    torus.receiveShadow = true;
    scene.add(torus);
    geometries.push(torus);

    const sphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.6, 4),
      new THREE.MeshPhongMaterial({ color: 0xaaaaaa, shininess: 60, emissive: 0x333333, emissiveIntensity: 0.2 })
    );
    sphere.position.z = -2;
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    scene.add(sphere);
    geometries.push(sphere);

    const octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.5),
      new THREE.MeshPhongMaterial({ color: 0xd4af37, emissive: 0x442200, emissiveIntensity: 0.2 })
    );
    octa.position.y = 2;
    octa.castShadow = true;
    octa.receiveShadow = true;
    scene.add(octa);
    geometries.push(octa);

    geometriesRef.current = geometries;

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animate
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      geometries.forEach((geom, index) => {
        geom.rotation.x += 0.005 + (audioReactive ? audioFrequency * 0.0001 : 0); // ✅ Fixed precedence
        geom.rotation.y += 0.003 + scrollProgress * 0.02;
        geom.rotation.z += 0.001;
        geom.position.z = Math.sin(scrollProgress * Math.PI * 2 + index) * 0.5;
      });

      if (particlesRef.current) {
        const positions = particleGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount * 3; i += 3) {
          positions[i] += particleVelocities[i];
          positions[i + 1] += particleVelocities[i + 1];
          positions[i + 2] += particleVelocities[i + 2];

          if (Math.abs(positions[i]) > 10) particleVelocities[i] *= -1;
          if (Math.abs(positions[i + 1]) > 10) particleVelocities[i + 1] *= -1;
          if (Math.abs(positions[i + 2]) > 10) particleVelocities[i + 2] *= -1;
        }
        particleGeometry.attributes.position.needsUpdate = true;
        particlesRef.current.rotation.y += 0.001;
      }

      camera.position.y = scrollProgress * 2 - 1;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
    setIsInitialized(true);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [isInitialized, audioReactive, audioFrequency, scrollProgress]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-96 rounded-lg overflow-hidden border border-border/50"
      style={{ 
        background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
      }}
    />
  );
}
