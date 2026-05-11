<section class="relative overflow-hidden bg-canvas text-ink">
	<div class="mx-auto max-w-7xl px-6 pt-24 pb-8 lg:pt-32 lg:pb-12">
		<div class="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
			<div>
				<div class="mb-6 flex items-center gap-3">
					<span class="h-2 w-2 rounded-full bg-accent"></span>
					<span class="font-mono text-[11px] tracking-widest text-accent uppercase"
						>Custom software for real operations</span
					>
				</div>

				<h1
					class="text-[2.8rem] leading-[1.05] font-semibold tracking-tight md:text-[3.6rem] lg:text-[4rem]"
				>
					Stop running your business on spreadsheets and&nbsp;WhatsApp.
				</h1>

				<p class="mt-6 max-w-lg text-[17px] leading-[1.65] text-ink-muted">
					Custom apps, managed websites, and workflow automation for teams that have outgrown manual
					processes. Built and maintained by the same team&nbsp;&mdash; no handoffs, no rebuilds.
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-4">
					<a
						href="/contact"
						class="inline-flex min-h-12 items-center rounded-xl bg-accent px-6 py-3.5 text-[15px] font-medium text-white shadow-lg shadow-accent/25 transition-all duration-150 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30"
					>
						Tell us what needs fixing
					</a>
					<a
						href="#products"
						class="inline-flex min-h-12 items-center rounded-xl border border-hairline-strong px-6 py-3.5 text-[15px] text-ink shadow-sm transition-all duration-150 hover:border-accent hover:text-accent hover:shadow-md"
					>
						See what we've built
					</a>
				</div>
			</div>

			<div class="relative">
				<div
					class="aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-surface-1 shadow-2xl shadow-black/40"
				>
					<div class="flex h-full flex-col items-center justify-center gap-3 text-ink-subtle">
						<svg
							class="h-12 w-12"
							viewBox="0 0 48 48"
							fill="none"
							stroke="currentColor"
							stroke-width="1.5"
						>
							<rect x="6" y="6" width="36" height="36" rx="4" />
							<polygon points="20,16 32,24 20,32" fill="currentColor" opacity="0.4" stroke="none" />
						</svg>
						<span class="font-mono text-[11px] tracking-wider uppercase">Product demo video</span>
						<span class="font-mono text-[10px] text-ink-subtle/60"
							>16:9 &middot; 30s loop &middot; MP4 or WebM</span
						>
					</div>
				</div>
				<div
					class="pointer-events-none absolute -inset-px bg-gradient-to-br from-accent/5 via-transparent to-transparent"
				></div>
			</div>
		</div>

		<div class="mt-16 border-t border-hairline pt-6">
			<div class="flex flex-col items-center gap-5 md:flex-row">
				<span class="font-mono text-[10px] tracking-widest text-ink-subtle uppercase"
					>Trusted by teams in</span
				>
				<div
					class="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[12px] text-ink-muted"
				>
					{#each ['Healthcare', 'Field services', 'Education', 'Hospitality', 'Professional services'] as niche}
						<span class="flex items-center gap-2">
							<span class="h-1 w-1 rounded-full bg-accent"></span>
							{niche}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
