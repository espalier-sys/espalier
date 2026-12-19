<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import FloatingNav from '$lib/components/FloatingNav.svelte';
	import Kubernetes from '$lib/components/Kubernetes.svelte';
	import HowItWorks from '$lib/components/HowItWorks.svelte';
	import Agents from '$lib/components/Agents.svelte';
	import Platform from '$lib/components/Platform.svelte';
	import SelfHost from '$lib/components/SelfHost.svelte';
	import Remote from '$lib/components/Remote.svelte';
	import Closing from '$lib/components/Closing.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Seo from '$lib/components/Seo.svelte';

	import { links } from '$lib/links';
	import { SITE } from '$lib/site';

	const title = 'Espalier · Your sites, your cluster, your terms';
	const description =
		'Espalier is an open-source, self-hosted platform for deploying and operating sites you own. It runs on Kubernetes with Postgres, HTTPS, logs, rollbacks and an API designed for Web and iPhone clients.';

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': `${SITE}/#org`,
				name: 'Espalier',
				url: SITE,
				sameAs: ['https://github.com/espalier-sys']
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE}/#site`,
				url: SITE,
				name: 'Espalier',
				alternateName: 'Espalier PaaS',
				publisher: { '@id': `${SITE}/#org` }
			},
			{
				'@type': 'SoftwareApplication',
				'@id': `${SITE}/#app`,
				name: 'Espalier',
				alternateName: 'Espalier PaaS',
				description,
				applicationCategory: 'DeveloperApplication',
				operatingSystem: 'Linux',
				url: SITE,
				downloadUrl: links.install,
				softwareHelp: links.docs,
				license: 'https://www.gnu.org/licenses/agpl-3.0.html',
				isAccessibleForFree: true,
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
				publisher: { '@id': `${SITE}/#org` },
				sameAs: [links.github]
			}
		]
	};
</script>

<Seo {title} {description} {jsonLd} />

<Hero />
<FloatingNav />

<main>
	<HowItWorks />
	<Kubernetes />
	<Platform />
	<Agents />
	<SelfHost />
	<Remote />
</main>

<div class="bg-crimson pt-12">
	<hr class="h-1 border-0 bg-blush" />
	<Closing />
	<hr class="h-1 border-0 bg-blush" />
	<Footer />
</div>
