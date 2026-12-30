import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping, AnimationMixer, Box3, DirectionalLight, Group,
  HemisphereLight, LoopOnce, OrthographicCamera, PMREMGenerator, Scene,
  Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function disposeModel(model) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  model.traverse((object) => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    for (const material of [object.material].flat()) materials.add(material);
  });
  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value?.isTexture) textures.add(value);
    }
    material.dispose();
  }
  for (const texture of textures) texture.dispose();
  for (const geometry of geometries) geometry.dispose();
}

export default function RooAvatar({ modelUrl, animation, revealed }) {
  const hostRef = useRef(null);
  const playRef = useRef(null);
  const animationRef = useRef(animation);
  const revealedRef = useRef(revealed);
  const [loadedModel, setLoadedModel] = useState(null);

  useEffect(() => {
    animationRef.current = animation;
    playRef.current?.(animation);
  }, [animation]);

  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  useEffect(() => {
    const host = hostRef.current;
    let renderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.set(0.26, 0.1, 8);
    camera.lookAt(0, 0, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    const environment = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    const environmentMap = pmrem.fromScene(environment, 0.05);
    scene.environment = environmentMap.texture;
    environment.dispose();
    pmrem.dispose();
    scene.add(new HemisphereLight(0xe4f3ff, 0x375186, 1.45));
    const keyLight = new DirectionalLight(0xffffff, 3);
    keyLight.position.set(-3, 5, 6);
    scene.add(keyLight);

    const group = new Group();
    scene.add(group);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let model;
    let mixer;
    let currentAction;
    let lastFrame = 0;
    let needsRender = true;
    let halfHeight = 2;
    let halfWidth = 1.5;
    let aspect = 1;

    function updateCamera() {
      const fitHeight = Math.max(halfHeight, halfWidth / aspect);
      camera.left = -fitHeight * aspect;
      camera.right = fitHeight * aspect;
      camera.top = fitHeight;
      camera.bottom = -fitHeight;
      camera.updateProjectionMatrix();
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = host;
      if (!width || !height) return;
      aspect = width / height;
      updateCamera();
      renderer.setSize(width, height, false);
      needsRender = true;
    }

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    function contextLost() {
      renderer.setAnimationLoop(null);
      setLoadedModel(null);
    }
    renderer.domElement.addEventListener("webglcontextlost", contextLost);

    new GLTFLoader().load(modelUrl, (gltf) => {
      if (cancelled) {
        disposeModel(gltf.scene);
        return;
      }

      model = gltf.scene;
      const bounds = new Box3().setFromObject(model);
      const size = bounds.getSize(new Vector3());
      const bodyCenter = bounds.getCenter(new Vector3());
      const head = model.getObjectByName("Head");
      const headBounds = head ? new Box3().setFromObject(head) : bounds;
      const headCenter = headBounds.getCenter(new Vector3());
      const headSize = headBounds.getSize(new Vector3());
      const bodyParts = [];
      for (let part = head; part && part !== model; part = part.parent) {
        bodyParts.push(...part.parent.children.filter((sibling) => sibling !== part));
      }
      group.add(model);
      let reveal = revealedRef.current ? 1 : 0;
      const center = new Vector3();

      function frameAvatar() {
        const progress = reveal * reveal * (3 - 2 * reveal);
        center.lerpVectors(headCenter, bodyCenter, progress);
        group.position.copy(center).negate();
        halfHeight = headSize.y * 1.27 + (size.y * 0.62 - headSize.y * 1.27) * progress;
        halfWidth = headSize.x * 0.62 + (size.x * 0.72 - headSize.x * 0.62) * progress;
        for (const part of bodyParts) part.visible = progress > 0.18;
        updateCamera();
      }

      frameAvatar();
      resize();

      mixer = new AnimationMixer(model);
      const clips = new Map(gltf.animations.map((clip) => [clip.name, clip]));

      function play(name) {
        const clip = clips.get(reduceMotion.matches ? "Idle" : name) || clips.get("Idle");
        if (!clip) return;
        const action = mixer.clipAction(clip);
        if (action === currentAction) return;
        if (currentAction) currentAction.fadeOut(0.18);
        action.reset().setEffectiveWeight(1).setEffectiveTimeScale(1);
        if (clip.name === "Hello") {
          action.setLoop(LoopOnce, 1);
          action.clampWhenFinished = true;
        }
        action.play();
        if (currentAction) action.fadeIn(0.18);
        currentAction = action;
        needsRender = true;
      }

      mixer.addEventListener("finished", () => play("Idle"));
      playRef.current = play;
      play(animationRef.current);
      renderer.render(scene, camera);
      setLoadedModel(modelUrl);

      renderer.setAnimationLoop((time) => {
        const target = revealedRef.current ? 1 : 0;
        if (reduceMotion.matches && !needsRender && reveal === target) return;
        if (lastFrame && time - lastFrame < 30 && !needsRender) return;
        const delta = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
        lastFrame = time;
        if (reveal !== target) {
          reveal = reduceMotion.matches ? target : reveal + Math.sign(target - reveal) * Math.min(delta / 0.38, Math.abs(target - reveal));
          frameAvatar();
        }
        mixer.update(reduceMotion.matches ? 0 : delta);
        renderer.render(scene, camera);
        needsRender = false;
      });
    }, undefined, () => {
      if (!cancelled) setLoadedModel(null);
    });

    return () => {
      cancelled = true;
      playRef.current = null;
      observer.disconnect();
      renderer.setAnimationLoop(null);
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      if (model) {
        mixer.stopAllAction();
        mixer.uncacheRoot(model);
        disposeModel(model);
      }
      environmentMap.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [modelUrl]);

  return <div ref={hostRef} className="roo-avatar" data-ready={loadedModel === modelUrl} />;
}
