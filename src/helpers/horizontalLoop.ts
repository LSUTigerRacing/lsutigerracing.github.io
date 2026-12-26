import gsap from "gsap";

// Slides a row of elements left forever: each one that leaves the left edge comes back in on the right.
// Positions are in xPercent (a % of the element's own width), so they still line up after a window resize.
// Trimmed from GSAP's horizontalLoop helper: https://gsap.com/docs/v3/HelperFunctions/helpers/seamlessLoop
//   speed: 1 is about 100 pixels per second
//   paddingRight: the gap between the last element and the first one coming round again
export function horizontalLoop(items: HTMLElement[], { speed, paddingRight }: { speed: number; paddingRight: number }) {
	const pixelsPerSecond = speed * 100;
	const last = items[items.length - 1];
	const startX = items[0].offsetLeft;
	const totalWidth = last.offsetLeft + last.offsetWidth - startX + paddingRight;
	const tl = gsap.timeline({ repeat: -1, defaults: { ease: "none" } });

	for (const item of items) {
		const width = parseFloat(String(gsap.getProperty(item, "width", "px")));
		const toPercent = (px: number) => Math.round((px / width) * 100);
		const distanceToLoop = item.offsetLeft - startX + width; // how far until it's fully off the left edge
		const distanceBack = totalWidth - distanceToLoop;        // how far from the right end to where it began

		tl.to(item, { xPercent: toPercent(-distanceToLoop), duration: distanceToLoop / pixelsPerSecond }, 0)
			.fromTo(item,
				{ xPercent: toPercent(distanceBack) },
				{ xPercent: 0, duration: distanceBack / pixelsPerSecond, immediateRender: false },
				distanceToLoop / pixelsPerSecond
			);
	}
	tl.progress(1, true).progress(0, true); // render it once up front so the first loop doesn't stutter
}
