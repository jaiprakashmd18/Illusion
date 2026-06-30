import { simplexNoise3D } from "./noise.glsl";

export const auroraVertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const auroraFragmentShader = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uIntensity;
varying vec2 vUv;

${simplexNoise3D}

void main() {
  vec2 uv = vUv;
  vec2 aspectUv = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0) + 0.5;

  float t = uTime * 0.045;
  vec2 mouseInfluence = (uMouse - 0.5) * 0.15;

  float flow1 = snoise(vec3(aspectUv * 1.6 + mouseInfluence, t));
  float flow2 = snoise(vec3(aspectUv * 3.1 - mouseInfluence * 0.5, t * 1.4 + 12.3));
  float flow3 = snoise(vec3(aspectUv * 5.0, t * 0.7 + 44.1));

  float bands = sin((aspectUv.y + flow1 * 0.4 + flow2 * 0.15) * 6.0 - uTime * 0.15) * 0.5 + 0.5;
  bands = pow(bands, 2.2);

  float energy = smoothstep(0.15, 0.9, flow1 * 0.5 + 0.5) * bands;
  float shimmer = flow3 * 0.08;

  vec3 color = mix(uColorA, uColorB, smoothstep(0.0, 1.0, aspectUv.y + flow2 * 0.25));
  color = mix(color, uColorC, energy * 0.6 + shimmer);

  float vignette = smoothstep(1.15, 0.2, length(aspectUv - 0.5));
  float glow = energy * uIntensity;

  vec3 finalColor = color * (0.18 + glow * 0.9) * vignette;

  float grain = snoise(vec3(uv * uResolution * 0.5, uTime * 2.0)) * 0.015;
  finalColor += grain;

  gl_FragColor = vec4(finalColor, 1.0);
}
`;
