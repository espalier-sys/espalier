<script lang="ts">
	import mark from '$lib/assets/brand/espalier-mark.svg';

	let { secret = $bindable(false), class: className = '' }: { secret?: boolean; class?: string } =
		$props();

	let angle = $state(0);
	let turning = $state(false);
	let hideTimer: ReturnType<typeof setTimeout> | undefined;

	function spin() {
		angle += 360;
		turning = true;
		secret = true;
		clearTimeout(hideTimer);
		hideTimer = setTimeout(() => {
			turning = false;
			secret = false;
		}, 1800);
	}
</script>

<button
	type="button"
	onclick={spin}
	aria-label="Rotate the Espalier mark"
	class="spin-mark block {className}"
	class:turning
>
	<img
		src={mark}
		alt=""
		class="size-full transition-transform duration-[1800ms] ease-[cubic-bezier(.65,0,.35,1)]"
		style:transform="rotate({angle}deg)"
	/>
</button>

<style>
	.spin-mark {
		cursor: pointer;
	}

	.spin-mark:focus-visible {
		outline: 3px solid var(--color-rose);
		outline-offset: 6px;
	}

	@media (prefers-reduced-motion: reduce) {
		.spin-mark img {
			transition-duration: 1ms;
		}
	}
</style>
