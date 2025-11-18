'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  scrollProgress: number;
  projectId?: number;
}

export default function ThreeScene({ scrollProgress, projectId = 0 }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const geometriesRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0f0f0f);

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
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendererRef.current = renderer;
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd4af37, 1.5);
    pointLight.position.set(10, 10, 10);
    pointLight.castShadow = true;
    scene.add(pointLight);

    const geometries: THREE.Mesh[] = [];

    // Create rotating cube
    const cubeGeom = new THREE.BoxGeometry(1, 1, 1);
    const cubeMat = new THREE.MeshPhongMaterial({ 
      color: 0xd4af37,
      shininess: 100,
      wireframe: false
    });
    const cube = new THREE.Mesh(cubeGeom, cubeMat);
    cube.position.x = -2;
    cube.castShadow = true;
    cube.receiveShadow = true;
    scene.add(cube);
    geometries.push(cube);

    // Create rotating torus
    const torusGeom = new THREE.TorusGeometry(0.7, 0.2, 16, 32);
    const torusMat = new THREE.MeshPhongMaterial({ 
      color: 0x888888,
      shininess: 80
    });
    const torus = new THREE.Mesh(torusGeom, torusMat);
    torus.position.x = 2;
    torus.castShadow = true;
    torus.receiveShadow = true;
    scene.add(torus);
    geometries.push(torus);

    // Create icosphere
    const sphereGeom = new THREE.IcosahedronGeometry(0.6, 2);
    const sphereMat = new THREE.MeshPhongMaterial({ 
      color: 0xaaaaaa,
      shininess: 60
    });
    const sphere = new THREE.Mesh(sphereGeom, sphereMat);
    sphere.position.z = -2;
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    scene.add(sphere);
    geometries.push(sphere);

    geometriesRef.current = geometries;

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      geometries.forEach((geom, index) => {
        geom.rotation.x += 0.005;
        geom.rotation.y += 0.003 + scrollProgress * 0.02;
        geom.position.z = Math.sin(scrollProgress * Math.PI * 2) * 0.5;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [scrollProgress]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-96 rounded-lg overflow-hidden border border-border/50"
      style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 70%)' }}
    />
  );
}
