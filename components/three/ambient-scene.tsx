"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const KNOT_VERTEX = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const KNOT_FRAGMENT = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.2);
    vec3 colorA = vec3(0.365, 0.169, 0.992);
    vec3 colorB = vec3(0.94, 0.67, 0.98);
    float mixFactor = sin(uTime * 0.4 + vPosition.y * 0.6) * 0.5 + 0.5;
    vec3 base = mix(colorA, colorB, mixFactor);
    gl_FragColor = vec4(base + fresnel * 0.5, 0.55 + fresnel * 0.35);
  }
`;

export default function AmbientScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height, false);

    const group = new THREE.Group();
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const light = new THREE.PointLight(0x8b5cf6, 14, 40);
    light.position.set(5, 4, 6);
    scene.add(light);

    // Alien glowing knot — fresnel shader instead of flat standard material
    const knotGeometry = new THREE.TorusKnotGeometry(1.6, 0.45, 180, 28);
    const knotUniforms = { uTime: { value: 0 } };
    const knotMaterial = new THREE.ShaderMaterial({
      uniforms: knotUniforms,
      vertexShader: KNOT_VERTEX,
      fragmentShader: KNOT_FRAGMENT,
      transparent: true,
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    knot.position.set(4.2, 2.4, -6);
    group.add(knot);

    // Orbiting shards
    type Orbiter = THREE.Mesh & { userData: { angle: number; radius: number; speed: number; yOffset: number } };
    const orbiters: Orbiter[] = [];
    const orbiterGeometry = new THREE.IcosahedronGeometry(0.35, 0);
    const orbiterColors = [0x8b5cf6, 0xa78bfa, 0xf0abfc];
    for (let i = 0; i < 9; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: orbiterColors[i % orbiterColors.length],
        metalness: 0.3,
        roughness: 0.35,
        emissive: 0x3d17b8,
        emissiveIntensity: 0.4,
      });
      const orbiter = new THREE.Mesh(orbiterGeometry, mat) as unknown as Orbiter;
      orbiter.userData = {
        angle: (i / 9) * Math.PI * 2,
        radius: 5.5 + Math.random() * 2.2,
        speed: 0.07 + Math.random() * 0.07,
        yOffset: (Math.random() - 0.5) * 4,
      };
      orbiters.push(orbiter);
      group.add(orbiter);
    }

    // Ambient star particles
    const particleCount = 550;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.05,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Fast streaking comets that occasionally fly across the void
    type Comet = THREE.Mesh & { userData: { life: number; maxLife: number; velocity: THREE.Vector3 } };
    const comets: Comet[] = [];
    const cometGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const cometCount = 5;
    for (let i = 0; i < cometCount; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xf5f3ff, transparent: true, opacity: 0 });
      const comet = new THREE.Mesh(cometGeometry, mat) as unknown as Comet;
      comet.userData = { life: Math.random() * 8, maxLife: 2 + Math.random() * 1.5, velocity: new THREE.Vector3() };
      comets.push(comet);
      scene.add(comet);
    }
    const resetComet = (c: Comet) => {
      const side = Math.random() > 0.5 ? -1 : 1;
      c.position.set(side * -16, 6 + Math.random() * 6, -12 - Math.random() * 8);
      c.userData.velocity.set(side * (8 + Math.random() * 4), -(5 + Math.random() * 3), 0);
      c.userData.life = 0;
      c.userData.maxLife = 1.4 + Math.random() * 1.2;
    };

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let scrollProgress = 0;
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();
    let lastTime = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const delta = elapsed - lastTime;
      lastTime = elapsed;

      knotUniforms.uTime.value = elapsed;
      knot.rotation.x = elapsed * 0.1;
      knot.rotation.y = elapsed * 0.14;

      orbiters.forEach((orbiter) => {
        const angle = orbiter.userData.angle + elapsed * orbiter.userData.speed;
        const radius = orbiter.userData.radius;
        orbiter.position.set(
          Math.cos(angle) * radius,
          orbiter.userData.yOffset + Math.sin(elapsed * 0.4 + angle) * 0.6,
          Math.sin(angle) * radius - 8
        );
        orbiter.rotation.x = elapsed * 0.3;
        orbiter.rotation.y = elapsed * 0.4;
      });

      comets.forEach((comet) => {
        comet.userData.life += delta;
        if (comet.userData.life > comet.userData.maxLife + Math.random() * 6) {
          resetComet(comet);
        }
        if (comet.userData.life < comet.userData.maxLife) {
          comet.position.addScaledVector(comet.userData.velocity, delta);
          const t = comet.userData.life / comet.userData.maxLife;
          const mat = comet.material as THREE.MeshBasicMaterial;
          mat.opacity = Math.sin(t * Math.PI) * 0.85;
        } else {
          (comet.material as THREE.MeshBasicMaterial).opacity = 0;
        }
      });

      group.rotation.y = scrollProgress * Math.PI * 0.6 + mouseX * 0.08;
      group.rotation.x = mouseY * 0.05;

      particles.rotation.y = elapsed * 0.015 + scrollProgress * 0.4;

      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 0.4 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, -4);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      knotGeometry.dispose();
      knotMaterial.dispose();
      orbiterGeometry.dispose();
      orbiters.forEach((o) => (o.material as THREE.Material).dispose());
      cometGeometry.dispose();
      comets.forEach((c) => (c.material as THREE.Material).dispose());
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 hidden h-full w-full opacity-60 sm:block dark:opacity-80"
    />
  );
}
