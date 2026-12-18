import gsap from 'gsap';

// Wipes an image in from the bottom up while the image itself stays still.
// Same look as animating clip-path: inset(100% 0 0 0) -> 0, but Safari repaints
// the whole image every frame for clip-path. Instead, a cover the color of the
// page background shrinks upward off the image. That's one transform on one
// element, which every browser runs on the GPU.
// The image's parent must be position: relative.
export const revealUp = (selector: string, delay = 0) => {
    const img = document.querySelector<HTMLImageElement>(selector);
    if (!img?.parentElement) return;

    const cover = document.createElement('div');
    cover.style.cssText = 'position:absolute;inset:0;background:white;pointer-events:none';
    img.parentElement.appendChild(cover);

    const tween = gsap.to(cover, {
        scaleY: 0,
        transformOrigin: 'top',
        force3D: true,
        duration: 0.45,
        ease: 'power2.out',
        paused: true,
        onComplete: () => cover.remove()
    });

    // Decode first so the big image isn't being decoded mid-animation.
    img.decode()
        .catch(() => {})
        .then(() => gsap.delayedCall(delay, () => tween.play()));

    // Remove the cover if the page unmounts before the reveal finishes.
    return () => cover.remove();
};
