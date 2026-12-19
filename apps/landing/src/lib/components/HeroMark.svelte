<script lang="ts">
	import heroMark from '$lib/assets/brand/espalier-mark-360.svg';

	let { class: className = '' }: { class?: string } = $props();
</script>

<div class="aspect-square {className}" aria-hidden="true">
	<img
		src={heroMark}
		alt=""
		class="size-full object-contain drop-shadow-[0_40px_80px_rgb(0_0_0/0.35)]"
	/>
</div>
