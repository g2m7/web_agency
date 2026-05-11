<script lang="ts">
	const domains = [
			{
				num: '01',
				title: 'Custom Applications',
				desc: 'Software shaped around your process — inventory, scheduling, client management, and workflows that spreadsheets were never meant to handle.',
				tags: ['Operations', 'Internal tools'],
				outputs: ['Workflow model', 'Role-based app', 'Reporting layer'],
				signal: 'Best when the business logic is too specific for off-the-shelf tools.'
			},
		{
			num: '02',
			title: 'Internal Dashboards',
			desc: 'One place to see what matters. Replace five spreadsheets, three WhatsApp groups, and the weekly report nobody trusts.',
				tags: ['Reporting', 'Visibility'],
				outputs: ['Live metrics', 'Decision views', 'Exportable reports'],
				signal: 'Best when teams need one version of operational truth.'
			},
		{
			num: '03',
			title: 'Automation Systems',
			desc: 'Lead capture, follow-ups, notifications, and scheduled operations that run without someone remembering to trigger them.',
				tags: ['Workflows', 'Integrations'],
				outputs: ['Triggers', 'Queues', 'Human review gates'],
				signal: 'Best when manual routing is slowing down the operation.'
			},
		{
			num: '04',
			title: 'Managed Websites',
			desc: 'Business websites for service companies — built for search, designed for conversion, maintained by the team that built them.',
				tags: ['Lead gen', 'SEO'],
				outputs: ['Service pages', 'Lead capture', 'Maintenance plan'],
				signal: 'Best when the site needs to keep improving after launch.'
			},
		{
			num: '05',
			title: 'Productized Software',
			desc: 'Focused products that solve one operational problem well. GardenSuite MIS is the first.',
				tags: ['Products', 'SaaS'],
				outputs: ['Product scope', 'Core workflows', 'Support loop'],
				signal: 'Best when one repeatable problem deserves its own product.'
			},
		{
			num: '06',
			title: 'Support & Improvement',
			desc: 'Systems that keep working after launch day. Scoped updates, human-reviewed deployments, and ongoing maintenance.',
				tags: ['Maintenance', 'Reliability'],
				outputs: ['Monitoring', 'Scoped releases', 'Issue response'],
				signal: 'Best when launch day is the start, not the handoff.'
			}
	];

	let selected = $state(0);
</script>

<section id="domains" class="bg-canvas py-24 lg:py-32">
	<div class="mx-auto max-w-7xl px-6">
		<span class="font-mono text-[11px] tracking-widest text-ink-subtle uppercase"
			>What we build</span
		>
		<h2 class="mt-3 text-[2rem] leading-[1.15] font-light text-ink lg:text-[2.75rem]">
			Six operating domains. One build discipline.
		</h2>

		<div class="mt-14 grid gap-0 lg:grid-cols-[0.95fr_1.25fr]">
			<div class="border-t border-hairline">
				{#each domains as domain, i}
					{@const isSelected = selected === i}
					<button
						class="w-full border-b border-l-2 border-hairline p-5 text-left transition-colors duration-150 {isSelected
							? 'border-l-accent bg-surface-1'
							: 'border-l-transparent hover:bg-surface-1/50'}"
						onclick={() => (selected = i)}
						aria-pressed={isSelected}
					>
						<span class="font-mono text-[11px] {isSelected ? 'text-accent' : 'text-ink-subtle'}"
							>{domain.num}</span
						>
						<h3 class="mt-1 text-[15px] font-medium {isSelected ? 'text-ink' : 'text-ink-muted'}">
							{domain.title}
						</h3>
					</button>
				{/each}
			</div>

			<div class="hidden border-t border-hairline bg-canvas-tinted p-8 lg:block">
				{#each domains as domain, i}
					{#if selected === i}
							<div class="grid min-h-[360px] gap-8 lg:grid-cols-[1fr_0.85fr]">
								<div>
									<span class="font-mono text-[11px] text-accent">{domain.num}</span>
									<h3 class="mt-2 text-[1.75rem] leading-[1.15] font-light text-ink">
										{domain.title}
									</h3>
									<p class="mt-4 max-w-md text-[15px] leading-[1.6] text-ink-muted">
										{domain.desc}
									</p>
									<p class="mt-6 border-l-2 border-accent pl-4 text-[14px] leading-[1.55] text-ink">
										{domain.signal}
									</p>
									<div class="mt-6 flex flex-wrap gap-2">
										{#each domain.tags as tag}
											<span
												class="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-subtle"
												>{tag}</span
											>
										{/each}
									</div>
								</div>

								<div class="border border-hairline bg-canvas p-5">
									<div class="flex items-center justify-between border-b border-hairline pb-3">
										<span class="font-mono text-[11px] text-ink-subtle">delivery.output</span>
										<span class="font-mono text-[11px] text-accent">selected</span>
									</div>
									<div class="mt-5 space-y-3">
										{#each domain.outputs as output, j}
											<div
												class="flex items-center gap-3 border-b border-hairline/60 pb-3 last:border-0"
											>
												<span class="font-mono text-[10px] text-accent">0{j + 1}</span>
												<span class="text-[13px] font-medium text-ink">{output}</span>
											</div>
										{/each}
									</div>
									<div class="mt-8 border border-hairline bg-surface-1 p-3">
										<div class="mb-3 flex items-center justify-between">
											<span class="font-mono text-[10px] text-ink-subtle">system.shape</span>
											<span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
										</div>
										<div class="grid grid-cols-4 gap-1.5">
											{#each Array(12) as _, cell}
												<div
													class="h-3 bg-accent/20 {cell === 1 || cell === 6 || cell === 10
														? 'bg-accent'
														: ''}"
												></div>
											{/each}
										</div>
									</div>
								</div>
							</div>
					{/if}
				{/each}
			</div>

			<div class="border-t border-hairline p-6 lg:hidden">
				{#each domains as domain, i}
					{#if selected === i}
						<p class="text-[14px] leading-[1.6] text-ink-muted">{domain.desc}</p>
						<div class="mt-4 flex flex-wrap gap-2">
							{#each domain.tags as tag}
								<span
									class="rounded-sm border border-hairline px-2 py-0.5 font-mono text-[10px] text-ink-subtle"
									>{tag}</span
								>
							{/each}
						</div>
					{/if}
				{/each}
			</div>
		</div>
	</div>
</section>
