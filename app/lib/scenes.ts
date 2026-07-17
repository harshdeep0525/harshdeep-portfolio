export type SceneConfig = {
  id: string;
  start: number;
  end: number;
  camera: [number, number, number];
  target: [number, number, number];
  core: [number, number, number];
  rotation: [number, number, number];
  energy: number;
  environment: "void" | "diagnostic" | "studio" | "network" | "portal" | "calm";
  focalLength: number;
  lighting: "rim" | "warning" | "architectural" | "command" | "social" | "converged" | "vault" | "proof" | "personal" | "calm";
  particles: "low" | "medium" | "high";
};

export const scenes: SceneConfig[] = [
  { id: "hero", start: 0, end: .10, camera: [0, .2, 7.6], target: [0, 0, 0], core: [1.8, 0, 0], rotation: [.2, 0, 0], energy: .18, environment: "void", focalLength: 42, lighting: "rim", particles: "medium" },
  { id: "problem", start: .10, end: .19, camera: [-4.5, 1.2, 6], target: [0, 0, 0], core: [4, -.2, -2], rotation: [.5, 1.2, .2], energy: .12, environment: "diagnostic", focalLength: 46, lighting: "warning", particles: "low" },
  { id: "website-development", start: .19, end: .31, camera: [3.8, .4, 4.8], target: [-.4, 0, -1], core: [5, 0, -4], rotation: [.7, 2, .2], energy: .25, environment: "studio", focalLength: 48, lighting: "architectural", particles: "medium" },
  { id: "performance-marketing", start: .31, end: .43, camera: [-4.2, -.2, 5.1], target: [.3, 0, -1], core: [-5, .2, -4], rotation: [.3, 3, .5], energy: .35, environment: "network", focalLength: 45, lighting: "command", particles: "high" },
  { id: "creator-growth", start: .43, end: .53, camera: [1.8, 3.2, 5], target: [0, -.4, -1], core: [4, -2, -4], rotation: [.3, 3.5, .2], energy: .35, environment: "network", focalLength: 44, lighting: "social", particles: "high" },
  { id: "growth-system", start: .53, end: .62, camera: [0, 0, 5.5], target: [0, 0, 0], core: [0, 0, 0], rotation: [.2, 4, .1], energy: 1, environment: "calm", focalLength: 42, lighting: "converged", particles: "high" },
  { id: "work", start: .62, end: .76, camera: [2.8, .3, 5.7], target: [0, 0, 0], core: [3.5, 0, -2], rotation: [.1, 5, .1], energy: .5, environment: "portal", focalLength: 47, lighting: "vault", particles: "medium" },
  { id: "results", start: .76, end: .82, camera: [0, -.4, 6.2], target: [0, 0, -1], core: [0, -4, -3], rotation: [.1, 5.3, .1], energy: .45, environment: "calm", focalLength: 45, lighting: "proof", particles: "low" },
  { id: "process", start: .82, end: .90, camera: [-3.2, .5, 5.8], target: [0, 0, 0], core: [-3.5, 0, -2], rotation: [.5, 5.8, .2], energy: .55, environment: "network", focalLength: 46, lighting: "architectural", particles: "medium" },
  { id: "about", start: .90, end: .95, camera: [3.2, 0, 6.2], target: [0, 0, 0], core: [4, 0, -3], rotation: [.3, 6.3, 0], energy: .45, environment: "studio", focalLength: 48, lighting: "personal", particles: "low" },
  { id: "contact", start: .95, end: 1, camera: [0, 0, 5.2], target: [0, 0, 0], core: [0, 0, 0], rotation: [.2, 6.8, 0], energy: .95, environment: "calm", focalLength: 44, lighting: "calm", particles: "low" },
];

export const scrollState = { progress: 0, activeScene: "hero", reducedMotion: false };

export function sceneAt(progress: number) {
  return scenes.find((scene) => progress >= scene.start && progress <= scene.end) ?? scenes[scenes.length - 1];
}
