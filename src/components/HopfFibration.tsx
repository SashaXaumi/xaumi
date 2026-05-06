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

// Module-level scratch vectors. The frame computation in Fiber.update runs
// (pathSegments + 1) × fiberCount × 60 times per second; reusing scratches
// avoids allocating a few hundred thousand Vector3s per second.
const _T = new THREE.Vector3();
const _Tprev = new THREE.Vector3();
const _N = new THREE.Vector3();
const _B = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _scratch = new THREE.Vector3();

/**
 * One Hopf fiber rendered as a tube. Owns a stable BufferGeometry whose
 * indices and topology are computed once at construction; per-frame updates
 * only rewrite the position and normal Float32Arrays in place.
 *
 * Compared to building a new TubeGeometry per frame this avoids ~580 verts ×
 * fiberCount object allocations + the CatmullRom interpolation pass, which
 * dominated CPU time. Tube geometry math is inlined here (parallel-transport
 * frames + cross-section extrusion) — equivalent visual to TubeGeometry's
 * `closed: true` mode for our use case.
 */
class Fiber {
	readonly mesh: THREE.Mesh;
	private readonly geometry: THREE.BufferGeometry;
	private readonly positions: Float32Array;
	private readonly normals: Float32Array;
	private readonly positionAttr: THREE.BufferAttribute;
	private readonly normalAttr: THREE.BufferAttribute;
	private readonly path: THREE.Vector3[];

	constructor(material: THREE.Material) {
		const N = CONFIG.pathSegments;
		const M = CONFIG.tubeRadialSegments;
		const vertCount = (N + 1) * M;

		this.positions = new Float32Array(vertCount * 3);
		this.normals = new Float32Array(vertCount * 3);
		this.path = new Array(N + 1);
		for (let i = 0; i <= N; i++) this.path[i] = new THREE.Vector3();

		// Indices for closed-tube topology. Two triangles per quad face;
		// radial wraps via (j+1) % M; longitudinal seam handled by sampling
		// θ in [0, 2π] inclusive (path[N] coincides with path[0]).
		const indices = new Uint16Array(N * M * 6);
		let k = 0;
		for (let i = 0; i < N; i++) {
			for (let j = 0; j < M; j++) {
				const a = i * M + j;
				const b = (i + 1) * M + j;
				const jn = (j + 1) % M;
				const c = (i + 1) * M + jn;
				const d = i * M + jn;
				indices[k++] = a;
				indices[k++] = b;
				indices[k++] = c;
				indices[k++] = a;
				indices[k++] = c;
				indices[k++] = d;
			}
		}

		this.geometry = new THREE.BufferGeometry();
		this.positionAttr = new THREE.BufferAttribute(this.positions, 3);
		this.positionAttr.setUsage(THREE.DynamicDrawUsage);
		this.geometry.setAttribute("position", this.positionAttr);
		this.normalAttr = new THREE.BufferAttribute(this.normals, 3);
		this.normalAttr.setUsage(THREE.DynamicDrawUsage);
		this.geometry.setAttribute("normal", this.normalAttr);
		this.geometry.setIndex(new THREE.BufferAttribute(indices, 1));

		this.mesh = new THREE.Mesh(this.geometry, material);
		this.mesh.castShadow = true;
		this.mesh.receiveShadow = true;
		this.mesh.frustumCulled = false;
	}

	/**
	 * Rebuild the tube along the Hopf fiber over `base` with the whole S³
	 * rotated by `wAngle` in (z, w). Returns false if the fiber crosses the
	 * stereographic projection pole — caller should hide the mesh in that
	 * case.
	 */
	update(base: Vec3, wAngle: number): boolean {
		const N = CONFIG.pathSegments;
		const M = CONFIG.tubeRadialSegments;
		const radius = CONFIG.tubeRadius;
		const cullMag = CONFIG.cullMagnitude;

		// 1. Sample the fiber in R⁴, rotate, project to R³.
		for (let i = 0; i <= N; i++) {
			const theta = (i / N) * Math.PI * 2;
			const p4 = hopfFiberPoint(base, theta);
			const rotated = rotateZW(p4, wAngle);
			const projected = stereographic(rotated, cullMag);
			if (!projected) return false;
			this.path[i].set(projected[0], projected[1], projected[2]);
		}

		// 2. Walk the path with a parallel-transport frame (T, N, B).
		// Initial normal: any unit vector perpendicular to T[0].
		_T.subVectors(this.path[1], this.path[0]).normalize();
		if (Math.abs(_T.x) < 0.9) _N.set(1, 0, 0);
		else _N.set(0, 1, 0);
		_scratch.copy(_T).multiplyScalar(_N.dot(_T));
		_N.sub(_scratch).normalize();
		_B.crossVectors(_T, _N).normalize();
		_Tprev.copy(_T);

		for (let i = 0; i <= N; i++) {
			// Update tangent: forward at start, backward at end, central interior.
			if (i === 0) {
				_T.subVectors(this.path[1], this.path[0]).normalize();
			} else if (i === N) {
				_T.subVectors(this.path[N], this.path[N - 1]).normalize();
			} else {
				_T.subVectors(this.path[i + 1], this.path[i - 1]).normalize();
			}

			// Parallel-transport _N from previous tangent to current tangent
			// (skipped on first iteration — initial frame stands).
			if (i > 0) {
				_axis.crossVectors(_Tprev, _T);
				const axisLen = _axis.length();
				if (axisLen > 1e-6) {
					const angle = Math.atan2(axisLen, _Tprev.dot(_T));
					_axis.divideScalar(axisLen);
					_N.applyAxisAngle(_axis, angle);
					// Re-orthogonalize against new T.
					_scratch.copy(_T).multiplyScalar(_N.dot(_T));
					_N.sub(_scratch).normalize();
				}
				_B.crossVectors(_T, _N).normalize();
			}
			_Tprev.copy(_T);

			// 3. Emit M cross-section vertices.
			const px = this.path[i].x;
			const py = this.path[i].y;
			const pz = this.path[i].z;
			const nXa = _N.x;
			const nYa = _N.y;
			const nZa = _N.z;
			const bXa = _B.x;
			const bYa = _B.y;
			const bZa = _B.z;
			const base3 = i * M * 3;
			for (let j = 0; j < M; j++) {
				const a = (j / M) * Math.PI * 2;
				const ca = Math.cos(a);
				const sa = Math.sin(a);
				const nx = ca * nXa + sa * bXa;
				const ny = ca * nYa + sa * bYa;
				const nz = ca * nZa + sa * bZa;
				const idx = base3 + j * 3;
				this.positions[idx] = px + radius * nx;
				this.positions[idx + 1] = py + radius * ny;
				this.positions[idx + 2] = pz + radius * nz;
				this.normals[idx] = nx;
				this.normals[idx + 1] = ny;
				this.normals[idx + 2] = nz;
			}
		}

		this.positionAttr.needsUpdate = true;
		this.normalAttr.needsUpdate = true;
		return true;
	}

	dispose() {
		this.geometry.dispose();
	}
}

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

		const fibers: Fiber[] = [];
		for (let i = 0; i < CONFIG.fiberCount; i++) {
			const f = new Fiber(material);
			fibers.push(f);
			fiberGroup.add(f.mesh);
		}

		// --- Scroll → W angle -------------------------------------------------
		// We read window.scrollY directly in the rAF loop rather than caching
		// it from a `scroll` event handler. iOS Safari throttles scroll events
		// aggressively (sometimes deferring them until momentum-scroll ends),
		// which would freeze the rotation during a finger drag if we relied on
		// the event. Reading the live property each frame is one ~free
		// property access and works identically across browsers.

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
				const ok = fibers[i].update(basePoints[i], wAngle);
				fibers[i].mesh.visible = ok;
			}
		};

		const animate = () => {
			const docHeight = Math.max(
				document.documentElement.scrollHeight - window.innerHeight,
				1,
			);
			const progress = window.scrollY / docHeight;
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
			window.removeEventListener("resize", handleResize);
			for (const f of fibers) f.dispose();
			material.dispose();
			renderer.dispose();
			if (renderer.domElement.parentNode === container) {
				container.removeChild(renderer.domElement);
			}
		};
	}, []);

	return <div ref={containerRef} className="h-full w-full" />;
}
