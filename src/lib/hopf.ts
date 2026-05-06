// Hopf fibration math.
//
// The Hopf map sends each point of S³ ⊂ R⁴ to a point of S² ⊂ R³. Each fiber
// (preimage of a base point in S²) is a great circle in S³. We sample base
// points uniformly on S², trace each fiber as a closed loop in R⁴, optionally
// rotate the whole structure in the (z, w) plane to drive a "W-axis" animation,
// then stereographically project to R³ for rendering.
//
// References:
//   https://en.wikipedia.org/wiki/Hopf_fibration
//   Lyons, "An Elementary Introduction to the Hopf Fibration" (2003)

export type Vec3 = readonly [number, number, number];
export type Vec4 = readonly [number, number, number, number];

/**
 * Deterministic PRNG (LCG). Seeded so the same fiber set is reproducible
 * across reloads while still looking random.
 */
export function lcg(seed: number): () => number {
	let s = seed >>> 0;
	return () => {
		s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
		return s / 0x100000000;
	};
}

/**
 * `n` uniformly distributed points on the unit sphere S². Uses the inverse-CDF
 * method (uniform z, uniform azimuth) — uniform on S² because dA = dz · dφ in
 * spherical coordinates with z = cos(polar).
 */
export function randomS2Points(n: number, seed: number): Vec3[] {
	const rand = lcg(seed);
	const points: Vec3[] = [];
	for (let i = 0; i < n; i++) {
		const z = rand() * 2 - 1;
		const phi = rand() * Math.PI * 2;
		const r = Math.sqrt(Math.max(0, 1 - z * z));
		points.push([r * Math.cos(phi), r * Math.sin(phi), z]);
	}
	return points;
}

/**
 * A point on the Hopf fiber over `base` ∈ S², parameterized by θ ∈ [0, 2π].
 *
 * Inverse Hopf section (Lyons §4): for base (a, b, c) with c ≠ -1,
 *   η(θ) = (1 / √(2(1+c))) · ( (1+c)cos θ,  (1+c)sin θ,
 *                              a sin θ - b cos θ,  a cos θ + b sin θ )
 *
 * The c = -1 case (south pole) is handled by a degenerate fiber along the
 * (x, y) plane in R⁴ — a circle that doesn't blow up.
 */
export function hopfFiberPoint(base: Vec3, theta: number): Vec4 {
	const [a, b, c] = base;
	const denom = Math.sqrt(2 * (1 + c));
	if (denom < 1e-6) {
		return [Math.cos(theta), Math.sin(theta), 0, 0];
	}
	const cosT = Math.cos(theta);
	const sinT = Math.sin(theta);
	const k = 1 / denom;
	return [
		(1 + c) * cosT * k,
		(1 + c) * sinT * k,
		(a * sinT - b * cosT) * k,
		(a * cosT + b * sinT) * k,
	];
}

/** Rotate a 4-vector in the (z, w) plane by `angle` radians. */
export function rotateZW(p: Vec4, angle: number): Vec4 {
	const [x, y, z, w] = p;
	const c = Math.cos(angle);
	const s = Math.sin(angle);
	return [x, y, z * c - w * s, z * s + w * c];
}

/**
 * Stereographic projection S³ → R³ from the pole (0, 0, 0, 1).
 * Singular when w → 1; in practice we soft-clamp the projected magnitude.
 *
 * Returns `null` if the point is too close to the projection pole — caller
 * should skip or fade these.
 */
export function stereographic(p: Vec4, maxMagnitude = 80): Vec3 | null {
	const [x, y, z, w] = p;
	const k = 1 - w;
	if (Math.abs(k) < 1 / maxMagnitude) return null;
	const inv = 1 / k;
	return [x * inv, y * inv, z * inv];
}
