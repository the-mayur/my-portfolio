import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface TracePath {
  points: [number, number][];
  color: number;
  speed: number;
  offset: number;
}

const BOARD_TRACES: TracePath[] = [
  { points: [[-0.4, 0.72], [-0.4, 1.35], [-0.9, 1.85], [-1.55, 1.85]], color: 0x00d4ff, speed: 0.45, offset: 0.0 },
  { points: [[0.4, 0.72], [0.4, 1.25], [1.1, 1.75], [1.9, 1.75]], color: 0x00f5d4, speed: 0.52, offset: 0.35 },
  { points: [[0.72, 0.25], [1.45, 0.25], [1.9, 0.65], [2.45, 0.65]], color: 0xd97736, speed: 0.4, offset: 0.18 },
  { points: [[0.72, -0.25], [1.45, -0.25], [1.85, -0.65], [2.4, -0.65]], color: 0x8b5cf6, speed: 0.48, offset: 0.62 },
  { points: [[-0.3, -0.72], [-0.3, -1.3], [-0.85, -1.75], [-1.6, -1.75]], color: 0x00f5d4, speed: 0.55, offset: 0.42 },
  { points: [[0.3, -0.72], [0.3, -1.3], [0.95, -1.75], [1.75, -1.75]], color: 0x00d4ff, speed: 0.44, offset: 0.8 },
  { points: [[-0.72, 0.22], [-1.35, 0.22], [-1.85, 0.72], [-2.45, 0.72]], color: 0xd97736, speed: 0.5, offset: 0.25 },
  { points: [[-0.72, -0.28], [-1.35, -0.28], [-1.8, -0.75], [-2.4, -0.75]], color: 0x00d4ff, speed: 0.46, offset: 0.7 },
];

export function HeroMotherboard3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.4, 5.4);
    camera.lookAt(0, 0.1, 0);

    scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));

    const keyLight = new THREE.DirectionalLight(0x00d4ff, 2.2);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const copperLight = new THREE.DirectionalLight(0xd97736, 1.5);
    copperLight.position.set(-5, 4, -3);
    scene.add(copperLight);

    const coreLight = new THREE.PointLight(0x00f5d4, 2.2, 7);
    coreLight.position.set(0, 1.1, 0);
    scene.add(coreLight);

    const boardGroup = new THREE.Group();
    boardGroup.rotation.x = 0.08;
    boardGroup.rotation.y = -0.22;
    scene.add(boardGroup);

    // PCB Substrate
    const boardGeo = new THREE.BoxGeometry(5.6, 0.14, 4.2);
    const boardMesh = new THREE.Mesh(
      boardGeo,
      new THREE.MeshStandardMaterial({ color: 0x07101c, roughness: 0.42, metalness: 0.35 })
    );
    boardGroup.add(boardMesh);

    boardGroup.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(boardGeo),
        new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.45 })
      )
    );

    const gridHelper = new THREE.GridHelper(5.2, 16, 0x0f2744, 0x0b1c30);
    gridHelper.position.y = 0.073;
    gridHelper.scale.z = 4.0 / 5.2;
    boardGroup.add(gridHelper);

    // Floating Microcontroller
    const mcuGroup = new THREE.Group();
    mcuGroup.position.set(0, 0.36, 0);
    boardGroup.add(mcuGroup);

    mcuGroup.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(1.28, 0.18, 1.28),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.5 })
      )
    );

    const mcuCoreDie = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.03, 0.48),
      new THREE.MeshBasicMaterial({ color: 0x00f5d4 })
    );
    mcuCoreDie.position.y = 0.1;
    mcuGroup.add(mcuCoreDie);

    const leadGeo = new THREE.BoxGeometry(0.05, 0.04, 0.16);
    const leadMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.2 });
    for (let i = -3; i <= 3; i++) {
      const offset = i * 0.16;
      const pinN = new THREE.Mesh(leadGeo, leadMat);
      pinN.position.set(offset, -0.04, -0.71);
      mcuGroup.add(pinN);

      const pinS = new THREE.Mesh(leadGeo, leadMat);
      pinS.position.set(offset, -0.04, 0.71);
      mcuGroup.add(pinS);

      const pinW = new THREE.Mesh(leadGeo, leadMat);
      pinW.rotation.y = Math.PI / 2;
      pinW.position.set(-0.71, -0.04, offset);
      mcuGroup.add(pinW);

      const pinE = new THREE.Mesh(leadGeo, leadMat);
      pinE.rotation.y = Math.PI / 2;
      pinE.position.set(0.71, -0.04, offset);
      mcuGroup.add(pinE);
    }

    // Crystal & Capacitors & Inductor
    const xtal = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.14, 0.26),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.22 })
    );
    xtal.position.set(2.15, 0.14, 0.65);
    boardGroup.add(xtal);

    const inductor = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.26, 0.55),
      new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.75, roughness: 0.3 })
    );
    inductor.position.set(2.1, 0.2, -0.65);
    boardGroup.add(inductor);

    const capGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.28, 20);
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 });
    [
      [-1.75, -1.2],
      [-2.15, -1.2],
      [1.85, -1.1],
    ].forEach(([x, z]) => {
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(x, 0.21, z);
      boardGroup.add(cap);
    });

    // PCB Traces + Traveling Signal Packets
    interface Packet {
      mesh: THREE.Mesh;
      vectors: THREE.Vector3[];
      totalLen: number;
      segmentLens: number[];
      speed: number;
      offset: number;
    }
    const packetGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const packets: Packet[] = [];

    BOARD_TRACES.forEach((trace) => {
      const vectors = trace.points.map(([x, z]) => new THREE.Vector3(x, 0.085, -z));
      boardGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(vectors),
          new THREE.LineBasicMaterial({ color: trace.color, transparent: true, opacity: 0.7 })
        )
      );

      const segmentLens: number[] = [];
      let totalLen = 0;
      for (let i = 0; i < vectors.length - 1; i++) {
        const d = vectors[i].distanceTo(vectors[i + 1]);
        segmentLens.push(d);
        totalLen += d;
      }

      const mesh = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
      boardGroup.add(mesh);
      packets.push({ mesh, vectors, totalLen, segmentLens, speed: trace.speed, offset: trace.offset });
    });

    let targetRotX = 0.08;
    let targetRotY = -0.22;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = -0.22 + nx * 0.24;
      targetRotX = 0.08 + ny * 0.14;
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        boardGroup.position.y = Math.sin(elapsed * 1.15) * 0.07;
        mcuGroup.position.y = 0.36 + Math.sin(elapsed * 2.0) * 0.05;
        boardGroup.rotation.y += (targetRotY - boardGroup.rotation.y) * 0.05;
        boardGroup.rotation.x += (targetRotX - boardGroup.rotation.x) * 0.05;

        packets.forEach((p) => {
          const t = (elapsed * p.speed + p.offset) % 1;
          let targetDist = t * p.totalLen;
          for (let i = 0; i < p.segmentLens.length; i++) {
            const segLen = p.segmentLens[i];
            if (targetDist <= segLen || i === p.segmentLens.length - 1) {
              const localT = segLen > 0 ? targetDist / segLen : 0;
              p.mesh.position.lerpVectors(p.vectors[i], p.vectors[i + 1], localT);
              break;
            }
            targetDist -= segLen;
          }
        });
      }

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer?.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-[320px] items-center justify-center rounded-2xl bg-[#07101C] sm:h-[400px]">
        <span className="font-mono text-xs text-[#00F5D4]">PCB_CORE // READY</span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[320px] w-full sm:h-[400px] lg:h-[440px]"
      aria-label="Interactive 3D PCB centerpiece"
    />
  );
}
