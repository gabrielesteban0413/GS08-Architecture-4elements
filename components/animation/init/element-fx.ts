import { $$ } from '@/utils/dom';

type ElementKind = 'earth' | 'water' | 'air' | 'fire';

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

function addParticles(layer: HTMLElement, element: ElementKind, count: number) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    const variant = i % 4;
    const minSize = element === 'water' || element === 'earth' ? 6 : 3;
    const maxSize = element === 'water' || element === 'earth' ? 16 : 9;
    particle.className = `fx-particle fx-particle-${element} fx-variant-${variant}`;
    particle.style.setProperty('--fx-left', `${randomBetween(4, 96)}%`);
    particle.style.setProperty('--fx-top', `${randomBetween(8, 92)}%`);
    particle.style.setProperty('--fx-size', `${randomBetween(minSize, maxSize)}px`);
    particle.style.setProperty('--fx-duration', `${randomBetween(10, element === 'air' ? 18 : 15)}s`);
    particle.style.setProperty('--fx-delay', `${randomBetween(-18, 0)}s`);
    particle.style.setProperty('--fx-drift', `${randomBetween(-90, 90)}px`);
    particle.style.setProperty('--fx-rotation', `${randomBetween(-170, 170)}deg`);
    fragment.append(particle);
  }

  layer.append(fragment);
}

function addWaves(layer: HTMLElement, element: ElementKind, count: number) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const wave = document.createElement('span');
    wave.className = `fx-wave fx-wave-${element}`;
    wave.style.setProperty('--fx-left', `${randomBetween(10, 90)}%`);
    wave.style.setProperty('--fx-top', `${randomBetween(25, 82)}%`);
    wave.style.setProperty('--fx-size', `${randomBetween(4, 12)}rem`);
    wave.style.setProperty('--fx-duration', `${randomBetween(8, 13)}s`);
    wave.style.setProperty('--fx-delay', `${randomBetween(-13, 0)}s`);
    fragment.append(wave);
  }

  layer.append(fragment);
}

function initializeLayer(layer: HTMLElement) {
  const element = layer.dataset.elementFx as ElementKind | undefined;
  if (!element || layer.dataset.ready) return;

  layer.dataset.ready = 'true';
  const entrySlash = document.createElement('span');
  entrySlash.className = 'fx-entry-slash';
  layer.append(entrySlash);
  const dense = layer.dataset.density === 'high';
  const count = dense ? 24 : 16;
  addParticles(layer, element, count);
  if (element === 'earth' || element === 'water') addWaves(layer, element, dense ? 5 : 3);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        layer.classList.add('is-active', 'is-entering');
        window.setTimeout(() => layer.classList.remove('is-entering'), 2200);
      } else {
        layer.classList.remove('is-active');
      }
    },
    { rootMargin: '10% 0px 10% 0px', threshold: 0.05 },
  );
  observer.observe(layer);
}

export default function init() {
  $$<HTMLElement>('[data-element-fx]').forEach(initializeLayer);
}
