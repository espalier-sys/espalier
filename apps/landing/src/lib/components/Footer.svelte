<script lang="ts">
	import { fade } from 'svelte/transition';
	import SpinMark from './SpinMark.svelte';
	import { links } from '$lib/links';

	const PAGES = [
		{ href: links.readme, label: 'About' },
		{ href: links.license, label: 'License' },
		{ href: links.templates, label: 'Templates' },
		{ href: links.extensions, label: 'Extensions' },
		{ href: links.selfHostedPaas, label: 'Self-hosted PaaS' },
		{ href: links.compare, label: 'Compare' },
		{ href: links.credits, label: 'Credits' },
		{ href: links.docs, label: 'Documentation' },
		{ href: links.changelog, label: 'Changelog' },
		{ href: links.security, label: 'Security' }
	];

	const PROJECT = [
		{ href: links.github, label: 'GitHub' },
		{ href: links.issues, label: 'Issues' },
		{ href: links.conduct, label: 'Code of Conduct' },
		{ href: links.upstream, label: 'Upstream Espalier' }
	];

	const year = new Date().getFullYear();

	let secret = $state(false);
</script>

<footer class="flex min-h-[340px] text-base text-white">
	<div class="w-[80px] shrink-0 border-r-4 border-blush pt-6 pl-4 sm:w-[136px]">
		<SpinMark bind:secret class="size-12 sm:size-24" />
	</div>
	<div class="min-w-0 pt-8 pr-6 pb-12 pl-4">
		<div class="leading-8">
			{#key secret}
				<span class="block" in:fade={{ duration: 260 }}>
					{#if secret}
						Rooted in infrastructure you control.
					{:else}
						Built for the people who own the stack.
					{/if}
				</span>
			{/key}
			<p>Espalier is independent, open source, and licensed under AGPL-3.0.</p>
		</div>
		<div class="mt-16 flex flex-wrap gap-x-16 gap-y-5">
			<ul class="flex flex-col">
				{#each PAGES as page (page.label)}
					<li><a class="link" href={page.href}>{page.label}</a></li>
				{/each}
			</ul>
			<ul class="flex flex-col">
				{#each PROJECT as page (page.label)}
					<li><a class="link" href={page.href}>{page.label}</a></li>
				{/each}
			</ul>
		</div>
		<p class="mt-12 max-w-[70ch] text-sm text-pretty text-white/65">
			© {year} Espalier contributors. Espalier is based on Orchard by Hack Club. The original project
			and its contributors remain credited in the repository history and license notices.
		</p>
	</div>
</footer>

<style>
	.link {
		text-decoration: underline;
		text-underline-offset: 2px;
		transition: color 0.2s ease;
	}

	.link:hover,
	.link:focus-visible {
		color: var(--color-rose);
	}

	.link:focus-visible {
		outline: 2px solid var(--color-cream);
		outline-offset: 2px;
		border-radius: 2px;
	}
</style>
