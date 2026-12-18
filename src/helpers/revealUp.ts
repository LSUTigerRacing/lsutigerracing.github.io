import gsap from 'gsap';

// Slides an image up into place from the bottom of its box.
// Only the image moves, and only with a transform, so the GPU handles it
// and there's nothing else to keep in sync (no flicker or shimmer).
// The image's parent must have overflow: hidden.
export const revealUp = (selector: string, delay = 0) => {
    const img = document.querySelector<HTMLImageElement>(selector);
    if (!img) return;

    // Hide it right away (a paused tween wouldn't apply its start state yet).
    gsap.set(img, { yPercent: 100, force3D: true });
    const tween = gsap.to(img, { yPercent: 0, duration: 0.6, ease: 'power2.out', paused: true });

    // Decode first so the big image isn't being decoded mid-animation.
    img.decode()
        .catch(() => {})
        .then(() => gsap.delayedCall(delay, () => tween.play()));
};
