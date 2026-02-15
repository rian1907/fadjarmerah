import type { gsap } from 'gsap';

export type AnimationPreset = {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
};

export const fadeUp: AnimationPreset = {
  from: { opacity: 0, y: 60 },
  to: { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
};

export const fadeDown: AnimationPreset = {
  from: { opacity: 0, y: -40 },
  to: { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
};

export const fadeLeft: AnimationPreset = {
  from: { opacity: 0, x: -60 },
  to: { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
};

export const fadeRight: AnimationPreset = {
  from: { opacity: 0, x: 60 },
  to: { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
};

export const fadeIn: AnimationPreset = {
  from: { opacity: 0 },
  to: { opacity: 1, duration: 0.6, ease: 'power2.out' },
};

export const scaleUp: AnimationPreset = {
  from: { opacity: 0, scale: 0.8 },
  to: { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
};

export const scaleX: AnimationPreset = {
  from: { scaleX: 0 },
  to: { scaleX: 1, duration: 0.8, ease: 'power3.inOut' },
};

export const staggerUp = {
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.15 },
};

export const staggerLeft = {
  from: { opacity: 0, x: -40 },
  to: { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out', stagger: 0.15 },
};
