<script lang="ts">
	import Grader from '$lib/components/Grader.svelte';
</script>

<svelte:head>
	<title>Website Grader for Local Service Businesses | Sarbaa</title>
	<meta
		name="description"
		content="Check your homepage for enquiry leaks, mobile setup problems and basic search signals. Get two findings before entering an email."
	/>
</svelte:head>

<div class="grid items-start gap-10 py-12 md:py-20 lg:grid-cols-[1fr_29rem] lg:gap-16">
	<section>
		<h1 class="max-w-2xl text-5xl leading-[1.05] font-semibold tracking-[-0.055em] sm:text-6xl">
			Can a visitor become your next customer?
		</h1>
		<p class="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
			Grade your local service website for mobile enquiry leaks and search-readiness signals. See
			your score and up to two fixes before sharing your email.
		</p>
		<p class="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
			The audit reads your public homepage and samples a few navigation links. Search checks cover
			signals like page titles, indexing directives and structured data.
		</p>
		<div class="mt-8 border-t border-hairline pt-5">
			<h2 class="text-xl font-semibold">Need a rebuild?</h2>
			<p class="mt-2 max-w-lg leading-relaxed text-ink-muted">
				Request a free homepage preview after the audit. Website setup is US$1,500–$2,500, split
				between deposit and launch. Care is US$150/month for hosting, SSL, uptime monitoring, two
				minor edits per month and quarterly AI visibility checks.
			</p>
		</div>
	</section>
	<Grader />
</div>
