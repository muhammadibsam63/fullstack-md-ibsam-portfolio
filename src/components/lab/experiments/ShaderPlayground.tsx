"use client";

import { useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector2 } from "three";
import LabCanvas from "../LabCanvas";
import { LabControlGroup, RangeControl, ResetControl } from "../controls";
import useReducedMotion from "../useReducedMotion";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * A genuine per-pixel fragment shader. All motion is derived from uniforms, so
 * dragging a control changes the image immediately without recompiling.
 */
const fragmentShader = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uDistortion;
  uniform float uLight;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x *= 1.55;
    float t = uTime * uSpeed;
    float radius = length(uv);
    float angle = atan(uv.y, uv.x);

    float warp = sin(angle * 6.0 + t * 0.9) * 0.16 * uDistortion;
    warp += sin(radius * 13.0 - t * 1.6) * 0.07 * uDistortion;

    float field = noise(uv * 3.0 + vec2(t * 0.12, -t * 0.09));
    float bands = sin((radius + warp + field * 0.16) * 24.0 - t * 2.2) * 0.5 + 0.5;
    bands = smoothstep(0.35, 0.95, bands);

    float glow = smoothstep(0.78, 0.0, radius);
    vec3 gold = vec3(1.0, 0.84, 0.0);
    vec3 deep = vec3(0.016, 0.016, 0.018);

    vec3 color = mix(deep, gold, bands * glow * uLight);
    color += gold * glow * 0.22 * uLight;

    float cursor = smoothstep(0.34, 0.0, length(uv - uPointer * 0.9));
    color += vec3(0.92, 0.88, 0.7) * cursor * 0.18;

    float vignette = smoothstep(0.95, 0.2, radius);
    color *= 0.42 + vignette * 0.75;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderPlane({
  speed,
  distortion,
  light,
  still,
}: {
  speed: number;
  distortion: number;
  light: number;
  still: boolean;
}) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uDistortion: { value: distortion },
      uLight: { value: light },
      uPointer: { value: new Vector2(0, 0) },
    }),
    // The uniform objects are stable; values are pushed every frame below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((state, delta) => {
    uniforms.uSpeed.value = speed;
    uniforms.uDistortion.value = distortion;
    uniforms.uLight.value = light;
    if (!still) uniforms.uTime.value += delta;
    uniforms.uPointer.value.set(state.pointer.x, state.pointer.y);
  });

  return (
    <mesh scale={[16, 16, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
      />
    </mesh>
  );
}

/** 04 — Shader Playground. */
export default function ShaderPlayground() {
  const reduced = useReducedMotion();
  const [speed, setSpeed] = useState(1);
  const [distortion, setDistortion] = useState(0.45);
  const [light, setLight] = useState(0.9);

  return (
    <div>
      <LabCanvas
        label="Shader playground — a live GLSL fragment shader"
        height="h-[420px] sm:h-[540px]"
        camera={{ position: [0, 0, 4], fov: 50 }}
        interactive={false}
      >
        <ShaderPlane speed={speed} distortion={distortion} light={light} still={reduced} />
      </LabCanvas>
      <LabControlGroup>
        <RangeControl label="Speed" value={speed} min={0.1} max={3} step={0.05} suffix="×" onChange={setSpeed} />
        <RangeControl label="Distortion" value={distortion} min={0} max={1.4} step={0.02} onChange={setDistortion} />
        <RangeControl label="Light" value={light} min={0.2} max={1.6} step={0.05} onChange={setLight} />
        <ResetControl
          onReset={() => {
            setSpeed(1);
            setDistortion(0.45);
            setLight(0.9);
          }}
        />
      </LabControlGroup>
      <p className="border-t border-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        {reduced ? "Reduced motion — shader time is frozen" : "Move the pointer over the canvas to offset the light"}
      </p>
    </div>
  );
}
