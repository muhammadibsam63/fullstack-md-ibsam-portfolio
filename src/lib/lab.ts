/**
 * The Lab is a reviewed set of WebGL / DOM experiments. The CMS can publish,
 * reorder, hide and describe them — but the implementation behind each `key`
 * lives in application code on purpose. The database never injects shader
 * strings or scene graphs.
 */

export const LAB_CATEGORIES = [
  "Particles",
  "3D Objects",
  "Shaders",
  "Interaction",
  "Typography",
] as const;

export type LabCategory = (typeof LAB_CATEGORIES)[number];

export type LabExperimentDefinition = {
  key: string;
  title: string;
  description: string;
  category: LabCategory;
  controls: string;
  order: number;
};

export const labCatalog: LabExperimentDefinition[] = [
  {
    key: "particle-universe",
    title: "Particle Universe",
    description:
      "Thousands of individual golden points arranged on a sphere. The field rotates continuously and leans toward the pointer, and the formation can be rebuilt live.",
    category: "Particles",
    controls: "Formation, density, spread, rotation speed",
    order: 0,
  },
  {
    key: "liquid-metal",
    title: "Liquid Metallic World",
    description:
      "A high-poly torus knot lit by three coloured lights and rendered with a fully metallic surface. Roughness and rotation are adjustable, and the camera can be orbited.",
    category: "3D Objects",
    controls: "Roughness, rotation, orbit, lighting",
    order: 1,
  },
  {
    key: "orbital-geometry",
    title: "Orbital Geometry",
    description:
      "Three nested orbital rings carrying metallic satellites, drawn with gold guide lines and independent angular speeds. Pause the system and inspect it from any angle.",
    category: "3D Objects",
    controls: "Orbital speed, tilt, pause, orbit",
    order: 2,
  },
  {
    key: "shader-playground",
    title: "Shader Playground",
    description:
      "A hand-written GLSL fragment shader evaluated per pixel. Speed, distortion, light and pointer influence are passed in as uniforms and update the image immediately.",
    category: "Shaders",
    controls: "Speed, distortion, light, pointer",
    order: 3,
  },
  {
    key: "object-studio",
    title: "3D Object Studio",
    description:
      "An inspectable object viewer with geometry, material and light controls. Drag to rotate, scroll to zoom, and reset the camera whenever the composition gets away from you.",
    category: "3D Objects",
    controls: "Geometry, material, light, reset view",
    order: 4,
  },
  {
    key: "magnetic-type",
    title: "Magnetic Typography",
    description:
      "Display type that reacts to the pointer. Each character is displaced toward or away from the cursor using a distance field, without re-rendering React on every frame.",
    category: "Typography",
    controls: "Field strength, radius, reset",
    order: 5,
  },
  {
    key: "spatial-grid",
    title: "Spatial Grid",
    description:
      "A perspective lattice of instanced cubes that ripples in a travelling wave. Density and speed are adjustable, and the camera can be tilted for a flatter composition.",
    category: "Interaction",
    controls: "Density, wave speed, amplitude, tilt",
    order: 6,
  },
  {
    key: "golden-field",
    title: "Golden Particle Field",
    description:
      "A volumetric particle field with depth-based size and opacity. The camera drifts through it automatically and the pointer steers the drift.",
    category: "Particles",
    controls: "Count, drift speed, depth, reset",
    order: 7,
  },
];

export const labKeys = labCatalog.map((experiment) => experiment.key);

export function isLabKey(value: string): boolean {
  return labKeys.includes(value);
}

export function labDefinition(key: string) {
  return labCatalog.find((experiment) => experiment.key === key) ?? null;
}
