import gsap from 'gsap';

// Wipes an image in from the bottom up. Same look as animating
// clip-path: inset(100% 0 0 0) -> 0, but done with transforms so the GPU
// moves it instead of the browser repainting the image every frame.
// The image's parent must have overflow: hidden.
export const revealUp = (selector: string, delay = 0) => {
    const img = document.querySelector<HTMLImageElement>(selector);
    if (!img?.parentElement) return;

    // The parent (the visible window) starts one full height below and slides up,
    // while the image counter-slides so it looks like it never moves.
    // Hide it right away (a paused timeline wouldn't apply its start state yet).
    gsap.set(img.parentElement, { yPercent: 100 });
    gsap.set(img, { yPercent: -100 });

    const tl = gsap.timeline({ paused: true, defaults: { duration: 0.6, ease: 'power3.out' } })
        .to([img.parentElement, img], { yPercent: 0 }, 0);

    // Decode first so the big image isn't being decoded mid-animation.
    img.decode()
        .catch(() => {})
        .then(() => gsap.delayedCall(delay, () => tl.play()));
};
