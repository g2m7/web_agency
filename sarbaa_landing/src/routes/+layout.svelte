<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header
	class="mx-auto flex max-w-6xl items-center justify-between border-b border-hairline px-5 py-5 sm:px-8"
>
	<a href="/" class="text-xl font-semibold tracking-tight">Sarbaa</a>
	<a href="/#grader" class="text-sm font-medium text-[#86caff]">Free website grader</a>
</header>
<main class="mx-auto max-w-6xl px-5 sm:px-8">
	{@render children()}
</main>
<footer
	class="mx-auto mt-12 flex max-w-6xl flex-wrap gap-x-6 gap-y-2 border-t border-hairline px-5 py-6 text-sm text-ink-muted sm:px-8"
>
	<span>Sarbaa</span>
	<a href="/privacy" class="underline underline-offset-4">Audit privacy</a>
</footer>
