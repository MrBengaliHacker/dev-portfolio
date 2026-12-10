import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBadge({ shape = 'icosahedron', color = 0x34d399, title = 'Drag to spin 3D widget', className = 'w-14 h-14' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 3.3;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const size = container.clientWidth || 56;
    renderer.setSize(size, size);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    let geo;
    if (shape === 'torusKnot') geo = new THREE.TorusKnotGeometry(0.68, 0.23, 64, 12);
    else if (shape === 'octahedron') geo = new THREE.OctahedronGeometry(1.05, 0);
    else if (shape === 'dodecahedron') geo = new THREE.DodecahedronGeometry(1.0, 0);
    else if (shape === 'box') geo = new THREE.BoxGeometry(1.22, 1.22, 1.22);
    else if (shape === 'torus') geo = new THREE.TorusGeometry(0.78, 0.28, 14, 32);
    else geo = new THREE.IcosahedronGeometry(1.05, 0);

    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.32,
      metalness: 0.18,
      flatShading: true,
    });
    const mesh = new THREE.Mesh(geo, mat);

    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: 0x18201d })
    );

    group.add(mesh, wire);
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffffff, 0.88));
    const dirLight = new THREE.DirectionalLight(0xfacc15, 0.95);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);

    let dragging = false;
    let hovered = false;
    let prev = { x: 0, y: 0 };
    let animId;

    const onEnter = () => { hovered = true; };
    const onLeave = () => { hovered = false; };
    const onDown = (e) => { dragging = true; prev = { x: e.clientX, y: e.clientY }; };
    const onUp = () => { dragging = false; };
    const onMove = (e) => {
      if (!dragging) return;
      group.rotation.y += (e.clientX - prev.x) * 0.03;
      group.rotation.x += (e.clientY - prev.y) * 0.03;
      prev = { x: e.clientX, y: e.clientY };
    };

    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!dragging) {
        const speed = hovered ? 0.035 : 0.013;
        group.rotation.y += speed;
        group.rotation.x += speed * 0.55;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [shape, color]);

  return (
    <div
      ref={containerRef}
      title={title}
      className={`${className} overflow-hidden shrink-0 cursor-grab active:cursor-grabbing`}
    />
  );
}
