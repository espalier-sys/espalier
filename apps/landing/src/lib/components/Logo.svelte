<script lang="ts">
	import logoTile from '$lib/assets/brand/logo-tile.svg';
	import wordmark from '$lib/assets/brand/wordmark.svg';

	let { class: className = '', compact = false }: { class?: string; compact?: boolean } = $props();
</script>

<span class="flex items-center {className}">
	<img
		src={compact ? logoTile : wordmark}
		alt="Espalier"
		width={compact ? 36 : 251}
		height={compact ? 36 : 80}
		class={compact ? 'h-9 w-9' : 'h-10 w-auto'}
	/>
</span>
