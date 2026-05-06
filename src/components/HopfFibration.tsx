"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
	hopfFiberPoint,
	randomS2Points,
	rotateZW,
	stereographic,
	type Vec3,
} from "@/lib/hopf";

const CONFIG = {
	fiberCount: 100,
	pathSegments: 96, // points per fiber loop
	tubeRadius: 0.02,
	tubeRadialSegments: 6, // cross-section sides
	cameraDistance: 4.2,
	cameraFov: 45,
	rotationsPerScroll: -1, // full W revolutions over the page's scroll range; negative reverses direction
	seed: 7,
	// Skip-render fibers whose any point projects beyond this magnitude. Keeps
	// near-singular fibers (those close to the projection pole) from filling the
	// screen with giant tubes.
	cullMagnitude: 25,
	// Material — dark blue, slightly lighter than --bg #0A0A0F.
	fiberColor: 0x1a2240,
	ambientColor: 0x0c1024,
	directionalColor: 0xb0c0e0,
	ambientIntensity: 0.35,
	directionalIntensity: 0.55,
};

export function HopfFibration() {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		// --- Renderer / scene / camera ----------------------------------------
		const width = container.clientWidth || window.innerWidth;
		const height = container.clientHeight || window.innerHeight;

		const scene = new THREE.Scene();
		scene.background = null; // transparent — page bg shows through

		const camera = new THREE.PerspectiveCamera(
			CONFIG.cameraFov,
			width / height,
			0.1,
			200,
		);
		camera.position.set(0, 0, CONFIG.cameraDistance);
		camera.lookAt(0, 0, 0);

		const renderer = new THREE.WebGLRenderer({
			antialias: true,
			alpha: true,
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.setSize(width, height);
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFSoftShadowMap;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.0;
		container.appendChild(renderer.domElement);

		// --- Lighting ---------------------------------------------------------
		const ambient = new THREE.AmbientLight(
			CONFIG.ambientColor,
			CONFIG.ambientIntensity,
		);
		scene.add(ambient);

		const dir = new THREE.DirectionalLight(
			CONFIG.directionalColor,
			CONFIG.directionalIntensity,
		);
		dir.position.set(3, 4, 5);
		dir.castShadow = true;
		dir.shadow.mapSize.set(1024, 1024);
		dir.shadow.camera.near = 0.5;
		dir.shadow.camera.far = 20;
		dir.shadow.camera.left = -3;
		dir.shadow.camera.right = 3;
		dir.shadow.camera.top = 3;
		dir.shadow.camera.bottom = -3;
		dir.shadow.bias = -0.0005;
		scene.add(dir);

		// --- Geometry / material ---------------------------------------------
		const basePoints = randomS2Points(CONFIG.fiberCount, CONFIG.seed);

		const material = new THREE.MeshStandardMaterial({
			color: CONFIG.fiberColor,
			roughness: 0.55,
			metalness: 0.15,
		});

		// Group holds all fibers, rotated 90° on Y so the Hopf "axis" reads
		// horizontally rather than into the screen.
		const fiberGroup = new THREE.Group();
		fiberGroup.rotation.y = Math.PI / 2;
		scene.add(fiberGroup);

		const meshes: (THREE.Mesh | null)[] = new Array(CONFIG.fiberCount).fill(
			null,
		);
		for (let i = 0; i < CONFIG.fiberCount; i++) {
			const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
			mesh.castShadow = true;
			mesh.receiveShadow = true;
			mesh.frustumCulled = false;
			meshes[i] = mesh;
			fiberGroup.add(mesh);
		}

		// Reusable buffers for fiber path computation.
		const path: THREE.Vector3[] = [];
		for (let i = 0; i <= CONFIG.pathSegments; i++) {
			path.push(new THREE.Vector3());
		}

		const buildFiber = (
			base: Vec3,
			wAngle: number,
		): THREE.BufferGeometry | null => {
			let valid = true;
			for (let i = 0; i <= CONFIG.pathSegments; i++) {
				const theta = (i / CONFIG.pathSegments) * Math.PI * 2;
				const p4 = hopfFiberPoint(base, theta);
				const rotated = rotateZW(p4, wAngle);
				const projected = stereographic(rotated, CONFIG.cullMagnitude);
				if (!projected) {
					valid = false;
					break;
				}
				path[i].set(projected[0], projected[1], projected[2]);
			}
			if (!valid) return null;

			const curve = new THREE.CatmullRomCurve3(path, true);
			return new THREE.TubeGeometry(
				curve,
				CONFIG.pathSegments,
				CONFIG.tubeRadius,
				CONFIG.tubeRadialSegments,
				true,
			);
		};

		// --- Scroll → W angle -------------------------------------------------
		let scrollY = window.scrollY;
		const handleScroll = () => {
			scrollY = window.scrollY;
		};
		window.addEventListener("scroll", handleScroll, { passive: true });

		// --- Resize -----------------------------------------------------------
		const handleResize = () => {
			const w = container.clientWidth || window.innerWidth;
			const h = container.clientHeight || window.innerHeight;
			renderer.setSize(w, h);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
		};
		window.addEventListener("resize", handleResize);

		// --- Animation loop ---------------------------------------------------
		let raf = 0;

		const updateFibers = (wAngle: number) => {
			for (let i = 0; i < CONFIG.fiberCount; i++) {
				const mesh = meshes[i];
				if (!mesh) continue;
				const next = buildFiber(basePoints[i], wAngle);
				mesh.geometry.dispose();
				if (next) {
					mesh.geometry = next;
					mesh.visible = true;
				} else {
					mesh.geometry = new THREE.BufferGeometry();
					mesh.visible = false;
				}
			}
		};

		const animate = () => {
			const docHeight = Math.max(
				document.documentElement.scrollHeight - window.innerHeight,
				1,
			);
			const progress = scrollY / docHeight;
			const wAngle = progress * Math.PI * 2 * CONFIG.rotationsPerScroll;

			updateFibers(wAngle);
			renderer.render(scene, camera);

			if (!reduceMotion) {
				raf = requestAnimationFrame(animate);
			}
		};

		// Always render at least one frame, even with reduced motion.
		updateFibers(0);
		renderer.render(scene, camera);
		if (!reduceMotion) raf = requestAnimationFrame(animate);

		// --- Cleanup ----------------------------------------------------------
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleResize);
			for (const m of meshes) {
				if (m) m.geometry.dispose();
			}
			material.dispose();
			renderer.dispose();
			if (renderer.domElement.parentNode === container) {
				container.removeChild(renderer.domElement);
			}
		};
	}, []);

	return <div ref={containerRef} className="h-full w-full" />;
}
