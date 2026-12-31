import * as THREE from "three";
import { CartPole, STEP } from "./cartPole";
import outlines from "./letters.json";

type Point = number[];
type Glyph = { o: Point[][]; h: Point[][]; w: number };
const glyphs = outlines as unknown as Record<string, Glyph>;

export type LampScene = {
  push: (direction: 1 | -1) => void;
  play: (on: boolean) => void;
  destroy: () => void;
};

type Options = {
  canvas: HTMLCanvasElement;
  root: HTMLElement;
  /** Whether the camera drifts with the pointer. */
  follow: boolean;
  onSay: (text: string) => void;
  onTick: (seconds: number, survived: number) => void;
};

const POLE = 2.35;
const NIGHT = 0x0b1f2a;

const paint = (color: number, roughness = 0.8, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function glow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,222,170,.7)");
  gradient.addColorStop(0.35, "rgba(255,205,145,.2)");
  gradient.addColorStop(1, "rgba(255,200,140,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export function startLampScene({ canvas, root, follow, onSay, onTick }: Options): LampScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NIGHT);
  const fog = new THREE.Fog(NIGHT, 13, 30);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const game = new CartPole(onSay);

  function add(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    [x, y, z]: [number, number, number],
    parent: THREE.Object3D = scene,
  ) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  /* Room */
  const floor = add(
    new THREE.PlaneGeometry(80, 40),
    new THREE.MeshLambertMaterial({ color: 0x2b6480 }),
    [0, 0, 8],
  );
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  add(new THREE.PlaneGeometry(80, 24), paint(0x2a647f, 1), [0, 12, -3.4]).castShadow = false;
  const plinth = add(new THREE.BoxGeometry(6.4, 1.3, 0.9), paint(0x347089, 0.9), [0, 0.65, -2.1]);

  /* Track, cart, pole and lamp */
  const steel = paint(0xb9c4c2, 0.35, 0.7);
  const dark = paint(0x18211f, 0.5, 0.3);
  const coral = paint(0xe2603f, 0.45);
  for (const z of [-0.2, 0.2]) {
    add(new THREE.CylinderGeometry(0.028, 0.028, 5.6, 12), steel, [0, 0.1, z]).rotation.z = Math.PI / 2;
  }
  for (const x of [-2.8, 2.8]) add(new THREE.BoxGeometry(0.1, 0.34, 0.62), coral, [x, 0.17, 0]);

  const cart = new THREE.Group();
  scene.add(cart);
  add(new THREE.BoxGeometry(0.78, 0.26, 0.5), coral, [0, 0.36, 0], cart);
  add(new THREE.BoxGeometry(0.3, 0.1, 0.3), dark, [0, 0.52, 0], cart);
  for (const x of [-0.24, 0.24]) {
    for (const z of [-0.2, 0.2]) {
      add(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 20), dark, [x, 0.2, z], cart).rotation.x =
        Math.PI / 2;
    }
  }

  const pole = new THREE.Group();
  pole.position.y = 0.55;
  cart.add(pole);
  add(new THREE.CylinderGeometry(0.026, 0.036, POLE, 14), steel, [0, POLE / 2, 0], pole).castShadow = false;
  add(new THREE.CylinderGeometry(0.075, 0.05, 0.13, 18), dark, [0, POLE - 0.02, 0], pole).castShadow = false;
  const bulb = add(
    new THREE.SphereGeometry(0.17, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff4de, toneMapped: false }),
    [0, POLE + 0.17, 0],
    pole,
  );
  bulb.castShadow = bulb.receiveShadow = false;

  const lamp = new THREE.PointLight(0xffcf99, 66, 0, 1.75);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(1024, 1024);
  lamp.shadow.bias = -0.002;
  lamp.shadow.normalBias = 0.03;
  lamp.shadow.radius = 5;
  lamp.shadow.camera.near = 0.25;
  lamp.shadow.camera.far = 24;
  bulb.add(lamp);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glow(), depthWrite: false, toneMapped: false }),
  );
  halo.scale.setScalar(1.9);
  bulb.add(halo);

  scene.add(new THREE.HemisphereLight(0xa9d8e6, 0x0d2529, 0.6));
  const fill = new THREE.DirectionalLight(0xffe9d2, 0.75);
  fill.position.set(-3, 2.5, 9);
  scene.add(fill);

  /* The name, cut from the site's own typeface */
  const plaster = paint(0xf3eee2, 0.72);
  function word(text: string, height: number) {
    const group = new THREE.Group();
    const scale = height / 0.7;
    const outline = (points: Point[]) => points.map(([a, b]) => new THREE.Vector2(a * scale, b * scale));
    let x = 0;
    for (const letter of text) {
      const glyph = glyphs[letter];
      for (const points of glyph.o) {
        const shape = new THREE.Shape(outline(points));
        glyph.h.forEach((hole) => shape.holes.push(new THREE.Path(outline(hole))));
        const solid = new THREE.ExtrudeGeometry(shape, {
          depth: 0.34 * height,
          bevelEnabled: true,
          bevelSize: 0.012,
          bevelThickness: 0.012,
          bevelSegments: 2,
        });
        add(solid, plaster, [x, 0.012, 0], group);
      }
      x += (glyph.w + 0.012) * scale;
    }
    scene.add(group);
    return { group, width: x };
  }

  /* One line on wide screens, two on narrow ones */
  let wide: boolean | null = null;
  let words: THREE.Group[] = [];
  let span = 9;
  function arrange(nowWide: boolean) {
    if (nowWide === wide) return;
    wide = nowWide;
    words.forEach((group) => {
      group.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
      scene.remove(group);
    });
    plinth.visible = !wide;
    if (wide) {
      const first = word("SAI", 1.3);
      const last = word("GHANTA", 1.3);
      const gap = 0.55;
      span = first.width + gap + last.width;
      first.group.position.set(-span / 2, 0, -1.9);
      last.group.position.set(-span / 2 + first.width + gap, 0, -1.9);
      words = [first.group, last.group];
    } else {
      const first = word("SAI", 1.15);
      const last = word("GHANTA", 0.92);
      span = last.width;
      last.group.position.set(-span / 2, 0, -1.2);
      first.group.position.set(-span / 2, 1.3, -2.3);
      words = [first.group, last.group];
    }
  }

  /* Camera */
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  let distance = 11;
  function resize() {
    const { clientWidth: w, clientHeight: h } = root;
    const ratio = w / h;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    arrange(ratio > 0.95);
    const half = wide ? span / 2 + 1.1 : Math.max(3.05, span / 2 + 0.35);
    const fit = half / (Math.tan((camera.fov * Math.PI) / 360) * ratio);
    distance = wide ? Math.max(fit, 9.6) : fit + 0.6;
    camera.aspect = ratio;
    camera.updateProjectionMatrix();
    fog.near = distance + 3;
    fog.far = distance + 20;
  }

  function draw() {
    eased.x += (pointer.x - eased.x) * 0.05;
    eased.y += (pointer.y - eased.y) * 0.05;
    camera.position.set(eased.x * 0.9 + (wide ? 0.5 : 0), 1.9 + eased.y * 0.35, distance);
    camera.lookAt(eased.x * 0.15, wide ? 1.12 : 0.5, 0);
    cart.position.x = game.state[0];
    pole.rotation.z = -game.state[2];
    renderer.render(scene, camera);
  }

  /* Input */
  const listeners = new AbortController();
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      const box = canvas.getBoundingClientRect();
      const lampAt = bulb.getWorldPosition(new THREE.Vector3()).project(camera);
      game.push((event.clientX - box.left) / box.width < (lampAt.x + 1) / 2 ? 1 : -1);
    },
    { signal: listeners.signal },
  );
  if (follow) {
    addEventListener(
      "pointermove",
      (event) => {
        pointer.x = (event.clientX / innerWidth) * 2 - 1;
        pointer.y = 1 - (event.clientY / innerHeight) * 2;
      },
      { passive: true, signal: listeners.signal },
    );
  }

  /* Loop: physics at a fixed 50 steps a second, drawing only while on screen */
  let playing = false;
  let visible = true;
  let last = 0;
  let owed = 0;
  let shown = "";
  let request = 0;
  function frame(now: number) {
    request = requestAnimationFrame(frame);
    const elapsed = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || !playing) return;
    for (owed += elapsed; owed >= STEP; owed -= STEP) game.step();
    draw();
    const seconds = Math.floor(game.upright);
    const tick = `${seconds}/${game.survived}`;
    if (tick !== shown) {
      shown = tick;
      onTick(seconds, game.survived);
    }
  }

  const resizer = new ResizeObserver(() => {
    resize();
    draw();
  });
  resizer.observe(root);
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  watcher.observe(root);
  resize();
  draw();
  request = requestAnimationFrame(frame);

  return {
    push: (direction) => game.push(direction),
    play: (on) => {
      playing = on;
    },
    destroy: () => {
      cancelAnimationFrame(request);
      listeners.abort();
      resizer.disconnect();
      watcher.disconnect();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}
