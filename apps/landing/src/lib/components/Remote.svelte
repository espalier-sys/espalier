<script lang="ts">
	import { ArrowUpRight, Check, Cloud, Github, Terminal } from 'lucide-svelte';
	import { hover, reveal } from '$lib/motion.svelte';
	import logo from '$lib/assets/brand/espalier-mark.svg';
	import { links } from '$lib/links';

	const channels = [
		{
			icon: Cloud,
			title: 'Web console',
			body: 'Deploy, inspect logs and recover a release from any browser.'
		},
		{
			icon: Terminal,
			title: 'CLI and API',
			body: 'Automate the same operations without a second control plane.'
		},
		{
			icon: Check,
			title: 'iPhone app',
			body: 'Notifications, project health and safe recovery actions are in development.'
		}
	];
</script>

<section id="mobile" class="relative scroll-mt-24 overflow-x-clip pb-[clamp(5rem,9vw,136px)]">
	<div class="shell grid grid-cols-1 items-center gap-y-16 lg:grid-cols-12 lg:gap-x-16">
		<div class="lg:col-span-5">
			<div
				{@attach reveal()}
				class="mb-5 inline-flex items-center gap-2 rounded-full border border-crimson/12 bg-white/55 px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-crimson-deep uppercase"
			>
				<span class="size-1.5 rounded-full bg-rose"></span>
				Remote management
			</div>
			<h2
				{@attach reveal({ index: 1 })}
				class="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-crimson"
			>
				The platform follows you.
			</h2>
			<p
				{@attach reveal({ index: 2 })}
				class="mt-5 max-w-[48ch] text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.55] font-medium text-pretty text-crimson-deep"
			>
				Check a rollout from the train. Read the failing log. Roll back before the meeting. Espalier
				keeps the same permissions and audit trail across the Web console and the coming iPhone
				client.
			</p>
			<div class="mt-8 grid gap-3">
				{#each channels as channel, i (channel.title)}
					<div
						{@attach reveal({ index: 3 + i })}
						class="flex items-start gap-3 rounded-2xl border border-crimson/10 bg-white/45 p-4"
					>
						<div class="grid size-9 shrink-0 place-items-center rounded-xl bg-crimson text-cream">
							<channel.icon size={17} strokeWidth={2} aria-hidden="true" />
						</div>
						<div>
							<h3 class="font-semibold text-crimson">{channel.title}</h3>
							<p class="mt-1 text-sm leading-5 text-crimson-deep">{channel.body}</p>
						</div>
					</div>
				{/each}
			</div>
			<a
				{@attach reveal({ index: 6 })}
				{@attach hover()}
				href={links.github}
				class="pill-solid mt-8 px-5 py-3 font-semibold"
			>
				Follow development <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
			</a>
		</div>

		<div {@attach reveal({ index: 2 })} class="relative mx-auto w-full max-w-[510px] lg:col-span-7">
			<div class="phone">
				<div class="phone-bar">
					<span>9:41</span>
					<span class="phone-island"></span>
					<span>5G</span>
				</div>
				<div class="phone-body">
					<div class="flex items-center justify-between">
						<img src={logo} alt="Espalier" class="size-9" />
						<div class="flex size-9 items-center justify-center rounded-full bg-white/10">
							<Github size={15} aria-hidden="true" />
						</div>
					</div>
					<p class="mt-6 text-xs font-medium text-white/45">Production</p>
					<h3 class="mt-1 text-2xl font-semibold tracking-[-0.03em] text-cream">Projects</h3>
					<div
						class="mt-4 rounded-[20px] bg-cream p-4 text-crimson shadow-[0_20px_50px_-30px_rgb(0_0_0/0.75)]"
					>
						<div class="flex items-center justify-between">
							<span class="font-semibold">espalier.systems</span>
							<span class="status">Healthy</span>
						</div>
						<p class="mt-1 font-mono text-[11px] text-crimson-deep/65">v1.8.4 · 3 replicas</p>
						<div class="mt-4 grid grid-cols-3 gap-2">
							<div class="metric"><strong>18ms</strong><span>latency</span></div>
							<div class="metric"><strong>0.0%</strong><span>errors</span></div>
							<div class="metric"><strong>42%</strong><span>memory</span></div>
						</div>
					</div>
					<div class="mt-3 rounded-[18px] border border-white/10 bg-white/[0.055] p-4">
						<div class="flex items-center justify-between">
							<span class="font-medium text-cream">api.espalier.systems</span>
							<span class="status status-building">Building</span>
						</div>
						<div class="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
							<div class="h-full w-[68%] rounded-full bg-rose"></div>
						</div>
					</div>
					<div
						class="mt-5 flex items-center justify-between rounded-[18px] bg-rose px-4 py-3 font-semibold text-crimson"
					>
						<span>Deploy a new release</span>
						<ArrowUpRight size={17} aria-hidden="true" />
					</div>
				</div>
			</div>
			<div class="glow"></div>
		</div>
	</div>
</section>

<style>
	.phone {
		position: relative;
		z-index: 1;
		margin-inline: auto;
		width: min(340px, 78vw);
		overflow: hidden;
		border: 8px solid #08090b;
		border-radius: 54px;
		background:
			radial-gradient(circle at 40% 0%, rgb(91 192 222 / 0.22), transparent 38%),
			var(--color-crimson);
		box-shadow:
			0 1px 0 rgb(255 255 255 / 0.16) inset,
			0 50px 100px -45px rgb(0 0 0 / 0.7);
		rotate: 2deg;
	}

	.phone-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 46px;
		padding-inline: 24px;
		color: rgb(238 241 251 / 0.8);
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 700;
	}

	.phone-island {
		width: 82px;
		height: 22px;
		border-radius: 999px;
		background: #08090b;
	}

	.phone-body {
		padding: 12px 18px 32px;
		color: var(--color-cream);
	}

	.status {
		border-radius: 999px;
		background: #dff8ee;
		padding: 4px 8px;
		color: #176a4b;
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 700;
		text-transform: uppercase;
	}

	.status-building {
		background: #fff2cf;
		color: #76530a;
	}

	.metric {
		border-radius: 12px;
		background: #f5f5f5;
		padding: 9px 7px;
	}

	.metric strong,
	.metric span {
		display: block;
	}

	.metric strong {
		font-family: var(--font-mono);
		font-size: 12px;
	}

	.metric span {
		margin-top: 2px;
		color: #6b6b6b;
		font-size: 9px;
	}

	.glow {
		position: absolute;
		inset: 12% 4% -8%;
		z-index: 0;
		border-radius: 50%;
		background: rgb(91 192 222 / 0.28);
		filter: blur(70px);
	}

	@media (prefers-reduced-motion: reduce) {
		.phone {
			rotate: none;
		}
	}
</style>
