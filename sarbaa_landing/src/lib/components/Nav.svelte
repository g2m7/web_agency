<script lang="ts">
	let mobileOpen = $state(false);

	const links = [
		{ href: '#products', label: 'Products' },
		{ href: '#domains', label: 'Custom Apps' },
		{ href: '#web-services', label: 'Web Services' },
		{ href: '#process', label: 'Process' },
		{ href: '/contact', label: 'Contact' }
	];

	function close() {
		mobileOpen = false;
	}
</script>

<nav
	class="fixed top-0 right-0 left-0 z-50 h-16 border-b border-hairline-inverse bg-navy/95 backdrop-blur-sm"
>
	<div class="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
		<a href="/" class="text-[15px] font-semibold tracking-tight text-ink-inverse">Sarbaa</a>

		<div class="hidden items-center gap-7 lg:flex">
			{#each links as link}
				<a
					href={link.href}
					class="text-[13px] text-ink-inverse-muted transition-colors duration-150 hover:text-ink-inverse"
				>
					{link.label}
				</a>
			{/each}
		</div>

		<div class="hidden items-center gap-3 lg:flex">
			<a
				href="/login?redirect=/dashboard"
				class="text-[13px] text-ink-inverse-muted transition-colors duration-150 hover:text-ink-inverse"
			>
				Login
			</a>
			<a
				href="/contact"
				class="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-[13px] font-medium text-white shadow-md shadow-accent/20 transition-all duration-150 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/25"
			>
				Start a project
			</a>
		</div>

		<button
			class="flex h-11 w-11 items-center justify-center lg:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
		>
			{#if mobileOpen}
				<svg
					width="18"
					height="18"
					viewBox="0 0 18 18"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					class="text-ink-inverse"
				>
					<path d="M4 4l10 10M14 4L4 14" />
				</svg>
			{:else}
				<svg
					width="18"
					height="18"
					viewBox="0 0 18 18"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					class="text-ink-inverse"
				>
					<path d="M3 5h12M3 9h12M3 13h12" />
				</svg>
			{/if}
		</button>
	</div>

	{#if mobileOpen}
		<div class="border-t border-hairline-inverse bg-navy px-6 pt-4 pb-6 lg:hidden">
			<div class="flex flex-col gap-4">
				{#each links as link}
					<a
						href={link.href}
						class="text-[13px] text-ink-inverse-muted transition-colors duration-150 hover:text-ink-inverse"
						onclick={close}
					>
						{link.label}
					</a>
				{/each}
				<hr class="border-hairline-inverse" />
				<a
					href="/login?redirect=/dashboard"
					class="text-[13px] text-ink-inverse-muted transition-colors duration-150 hover:text-ink-inverse"
					onclick={close}
				>
					Login
				</a>
				<a
					href="/contact"
					class="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-[13px] font-medium text-white shadow-md shadow-accent/20 transition-all duration-150 hover:bg-accent-hover"
					onclick={close}
				>
					Start a project
				</a>
			</div>
		</div>
	{/if}
</nav>
