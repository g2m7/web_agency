<script lang="ts">
	import Grader from '$lib/components/Grader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const market = $derived(data.market);
	const title = $derived(`Website audit for ${market.industry} in ${market.location}`);
</script>

<svelte:head>
	<title>{title} | Sarbaa</title>
	<meta
		name="description"
		content={`Check a ${market.industry} homepage in ${market.location} for mobile enquiry leaks and search-readiness signals.`}
	/>
</svelte:head>

<div class="grid items-start gap-10 py-12 md:py-20 lg:grid-cols-[1fr_29rem] lg:gap-16">
	<section>
		<h1 class="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">{title}</h1>
		<p class="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
			Open your homepage on a phone and look for the next step a customer in {market.location} would take
			when searching for {market.service}.
		</p>
		<h2 class="mt-8 border-t border-hairline pt-5 text-xl font-semibold">What to check</h2>
		<ol class="mt-3 list-decimal space-y-3 pl-5 leading-relaxed text-ink-muted">
			<li>Put a tap-to-call or quote action next to the {market.service} description.</li>
			<li>
				Say which parts of {market.location} you actually serve before visitors open the enquiry form.
			</li>
			<li>
				Use consistent service and location details in the page title, visible copy and structured
				business data.
			</li>
		</ol>
		<figure class="mt-6 border-l-2 border-[#86caff] pl-4 text-sm leading-relaxed text-ink-muted">
			<figcaption class="font-semibold text-white">Example mobile enquiry path</figcaption>
			<p class="mt-2">Before &nbsp; Homepage → Menu → Contact → Call</p>
			<p>After &nbsp; Homepage → Call</p>
			<p class="mt-2">
				Count the steps on your own site before and after moving your primary action.
			</p>
		</figure>
	</section>
	<Grader niche={market.industry} city={market.location} country={market.country} />
</div>
