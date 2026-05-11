<section id="products" class="bg-canvas-tinted py-24 lg:py-32">
	<div class="mx-auto max-w-7xl px-6">
		<div class="flex items-center gap-3">
			<span class="font-mono text-[11px] tracking-widest uppercase" style="color: var(--color-gs);"
				>Flagship product</span
			>
			<span class="h-px flex-1 bg-hairline"></span>
		</div>

		<div class="mt-8 grid gap-12 lg:grid-cols-2 lg:items-start">
			<div>
				<h2 class="text-[2rem] leading-[1.15] font-light text-ink lg:text-[2.75rem]">
					GardenSuite MIS
				</h2>
				<p class="mt-5 max-w-lg text-[15px] leading-[1.6] text-ink-muted">
					A management information system for estate operations — attendance, labour, field rounds,
					spraying schedules, and operational reporting. Designed, built, and maintained by Sarbaa.
				</p>

				<div class="mt-8 flex flex-wrap gap-2">
					{#each ['Product', 'Estate operations', 'Attendance', 'Labour', 'Field rounds', 'Reports'] as tag}
						<span
							class="rounded-sm border border-hairline px-2.5 py-1 font-mono text-[11px] text-ink-subtle"
							>{tag}</span
						>
					{/each}
				</div>

				<div class="mt-8">
					<a
						href="/products/gardensuite"
						class="gs-cta inline-flex items-center gap-2 rounded-sm border px-5 py-2.5 text-[14px] font-medium transition-colors duration-150"
					>
						View GardenSuite
						<svg
							width="14"
							height="14"
							viewBox="0 0 14 14"
							fill="none"
							stroke="currentColor"
							stroke-width="1.5"
						>
							<path d="M1 7h12M8 2l5 5-5 5" />
						</svg>
					</a>
				</div>
			</div>

			<div id="gardensuite" class="border border-hairline bg-canvas p-5">
				<div class="border border-hairline bg-navy p-4">
					<div class="flex items-center justify-between border-b border-hairline pb-3">
						<div class="flex items-center gap-2">
							<span class="h-2 w-2 rounded-full" style="background: var(--color-gs);"></span>
							<span class="font-mono text-[11px] text-ink-inverse-muted">GardenSuite MIS</span>
						</div>
						<span class="font-mono text-[11px] text-ink-inverse-muted">live</span>
					</div>
					<div class="mt-4 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
						<div class="space-y-3">
							<div class="flex items-center justify-between border-b border-hairline-inverse pb-2.5">
								<span class="text-[13px] text-ink-inverse-muted">Attendance today</span>
								<span class="font-mono text-[13px] text-ink-inverse">247 / 260</span>
							</div>
							<div class="flex items-center justify-between border-b border-hairline-inverse pb-2.5">
								<span class="text-[13px] text-ink-inverse-muted">Active field rounds</span>
								<span class="font-mono text-[13px] text-ink-inverse">12</span>
							</div>
							<div class="flex items-center justify-between border-b border-hairline-inverse pb-2.5">
								<span class="text-[13px] text-ink-inverse-muted">Spraying status</span>
								<span class="font-mono text-[13px]" style="color: var(--color-gs);">in progress</span>
							</div>
							<div class="flex items-center justify-between">
								<span class="text-[13px] text-ink-inverse-muted">Reports pending</span>
								<span class="font-mono text-[13px] text-ink-inverse">3</span>
							</div>
						</div>
						<div class="border border-hairline-inverse bg-navy-2 p-3">
							<div class="mb-3 flex items-center justify-between">
								<span class="font-mono text-[10px] text-ink-inverse-muted">weekly.output</span>
								<span class="font-mono text-[10px]" style="color: var(--color-gs);">+18%</span>
							</div>
							<div class="flex h-24 items-end gap-1.5">
								{#each [28, 42, 34, 52, 47, 68, 74, 58, 82, 71] as height}
									<div
										class="flex-1"
										style={`height: ${height}%; background: linear-gradient(180deg, var(--color-gs), rgba(61, 125, 44, 0.25));`}
									></div>
								{/each}
							</div>
						</div>
					</div>
					<div class="mt-4 border-t border-hairline-inverse pt-3">
						<div class="grid grid-cols-3 gap-3">
							<div>
								<div class="font-mono text-[10px] text-ink-inverse-muted">Labour</div>
								<div class="mt-0.5 text-[14px] font-medium text-ink-inverse">189</div>
							</div>
							<div>
								<div class="font-mono text-[10px] text-ink-inverse-muted">Plucking</div>
								<div class="mt-0.5 text-[14px] font-medium text-ink-inverse">1,420 kg</div>
							</div>
							<div>
								<div class="font-mono text-[10px] text-ink-inverse-muted">Irrigation</div>
								<div class="mt-0.5 text-[14px] font-medium text-ink-inverse">4 zones</div>
							</div>
						</div>
					</div>
					<div class="mt-4 grid gap-2 border-t border-hairline-inverse pt-3 sm:grid-cols-3">
						{#each ['attendance locked', 'rounds synced', 'reports queued'] as event}
							<div class="border border-hairline-inverse bg-navy-2 px-3 py-2">
								<div class="font-mono text-[10px] text-ink-inverse-muted">{event}</div>
							</div>
						{/each}
					</div>
				</div>
				<p class="mt-3 text-center font-mono text-[10px] text-ink-subtle">
					Recreated dashboard view
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.gs-cta {
		border-color: var(--color-gs);
		color: var(--color-gs);
	}
	.gs-cta:hover {
		background: var(--color-gs);
		color: white;
	}
</style>
