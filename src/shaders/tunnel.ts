import { simplexNoise3D } from "./noise.glsl";

export const tunnelVertexShader = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying float vWobble;

${simplexNoise3D}

void main() {
  vUv = uv;
  vec3 pos = position;
  float wobble = snoise(vec3(pos.x * 0.15, pos.y * 0.15, uTime * 0.3)) * 0.35;
  vWobble = wobble;
  pos += normal * wobble;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

export const tunnelFragmentShader = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec2 vUv;
varying float vWobble;

void main() {
  float speed = uTime * 1.6;

  float rings = sin((vUv.y * 36.0 - speed) * 3.14159265);
  rings = smoothstep(0.65, 1.0, rings);

  float spokes = sin(vUv.x * 48.0 + uMouse.x * 6.0);
  spokes = smoothstep(0.9, 1.0, spokes);

  float depthFade = smoothstep(0.0, 0.85, vUv.y);
  float energy = clamp(rings * 1.4 + spokes * 0.5 + vWobble * 0.6, 0.0, 1.8);

  vec3 base = mix(uColorA, uColorB, vUv.y);
  vec3 color = mix(base, uColorC, energy);
  color *= 0.35 + energy * 1.1;
  color *= depthFade;

  gl_FragColor = vec4(color, 1.0);
}
`;
