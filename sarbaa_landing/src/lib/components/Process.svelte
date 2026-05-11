<section id="process" class="bg-surface-1 py-24 lg:py-32">
	<div class="mx-auto max-w-7xl px-6">
		<span class="font-mono text-[11px] tracking-widest text-ink-subtle uppercase"
			>Engagement model</span
		>
		<h2 class="mt-3 text-[2rem] leading-[1.15] font-light text-ink lg:text-[2.75rem]">
			Map. Build. Maintain.
		</h2>

		<div class="mt-14 grid gap-0 border-t border-hairline lg:grid-cols-3">
			{#each [{ n: '01', title: 'Map the operation', desc: 'Not the manual. The actual process — the spreadsheets, the WhatsApp groups, the things someone has to remember every morning. We document the real workflow first.' }, { n: '02', title: 'Build the first useful version', desc: 'Not a prototype. A working system with real data and real users, scoped to solve one problem well from day one. Shipped, reviewed, and deployed through a human review gate.' }, { n: '03', title: 'Deploy, maintain, improve', desc: 'Systems that keep working after launch. Scoped updates, ongoing support, and a team that maintains what it built. Because rebuilding next year is not a plan.' }] as step, i}
				<div class="border-b border-hairline p-8 lg:border-r lg:border-b-0 lg:last:border-r-0">
					<div class="flex items-center gap-3">
						<span class="font-mono text-[13px] text-accent">{step.n}</span>
						{#if i < 2}
							<span class="hidden font-mono text-[11px] text-ink-subtle lg:inline">→</span>
						{/if}
					</div>
					<h3 class="mt-4 text-[18px] font-medium text-ink">{step.title}</h3>
					<p class="mt-3 text-[14px] leading-[1.6] text-ink-muted">{step.desc}</p>
				</div>
			{/each}
		</div>

		<div class="mt-10 grid gap-px border-t border-hairline bg-hairline lg:grid-cols-2">
			<div class="bg-canvas p-8">
				<span class="font-mono text-[11px] text-accent">Project delivery</span>
				<h4 class="mt-3 text-[15px] font-medium text-ink">Scoped builds with clear milestones</h4>
				<p class="mt-2 text-[13px] leading-[1.5] text-ink-muted">
					Defined scope, timeline, and deliverables. Every release passes a human review gate before
					going live.
				</p>
			</div>
			<div class="bg-canvas p-8">
				<span class="font-mono text-[11px] text-accent">Embedded support</span>
				<h4 class="mt-3 text-[15px] font-medium text-ink">Ongoing maintenance and improvement</h4>
				<p class="mt-2 text-[13px] leading-[1.5] text-ink-muted">
					After launch, the team stays. Scoped updates, monitoring, and iterative improvements to
					keep the system working.
				</p>
			</div>
		</div>
	</div>
</section>
