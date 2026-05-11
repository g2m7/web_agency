<section class="bg-navy py-24 lg:py-32">
	<div class="mx-auto max-w-7xl px-6">
		<span class="font-mono text-[11px] tracking-widest text-ink-inverse-muted uppercase"
			>How it works</span
		>
		<h2 class="mt-3 text-[2rem] leading-[1.15] font-light text-ink-inverse lg:text-[2.75rem]">
			From spreadsheet to working system.
		</h2>
		<p class="mt-4 max-w-xl text-[15px] leading-[1.6] text-ink-inverse-muted">
			Most businesses already know what needs to be fixed. The gap between "we know the process" and
			"we have working software" is where Sarbaa operates.
		</p>

		<div class="mt-14 grid gap-4 lg:grid-cols-4">
			<div class="rounded-sm border border-hairline-inverse bg-navy-2 p-5">
				<div class="flex items-center gap-2 border-b border-hairline-inverse pb-3">
					<span class="font-mono text-[11px] text-cyan">01</span>
					<span class="text-[12px] font-medium text-ink-inverse">Intake</span>
				</div>
				<div class="mt-3 space-y-2 font-mono text-[11px]">
					<div class="text-ink-inverse-muted">
						client: <span class="text-ink-inverse">Tea Estate Co.</span>
					</div>
					<div class="text-ink-inverse-muted">
						pain: <span class="text-ink-inverse">attendance tracking</span>
					</div>
					<div class="text-ink-inverse-muted">
						scope: <span class="text-ink-inverse">250 workers, 6 fields</span>
					</div>
					<div class="text-ink-inverse-muted">
						status: <span class="text-cyan">documented</span>
					</div>
				</div>
			</div>

			<div class="rounded-sm border border-hairline-inverse bg-navy-2 p-5">
				<div class="flex items-center gap-2 border-b border-hairline-inverse pb-3">
					<span class="font-mono text-[11px] text-cyan">02</span>
					<span class="text-[12px] font-medium text-ink-inverse">Schema</span>
				</div>
				<div class="mt-3 space-y-1.5 font-mono text-[11px]">
					<div class="text-ink-inverse-muted">{'workers { id, name, role }'}</div>
					<div class="text-ink-inverse-muted">{'attendance { date, worker_id, status }'}</div>
					<div class="text-ink-inverse-muted">{'field_rounds { field, supervisor, date }'}</div>
					<div class="mt-2 text-ink-inverse-muted/50">→ 8 tables mapped</div>
				</div>
			</div>

			<div class="rounded-sm border border-hairline-inverse bg-navy-2 p-5">
				<div class="flex items-center gap-2 border-b border-hairline-inverse pb-3">
					<span class="font-mono text-[11px] text-cyan">03</span>
					<span class="text-[12px] font-medium text-ink-inverse">Job Queue</span>
				</div>
				<div class="mt-3 space-y-2">
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">build_v1</span>
						<span class="text-ink-inverse">done</span>
					</div>
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">deploy.staging</span>
						<span class="text-ink-inverse">done</span>
					</div>
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">review.gate</span>
						<span class="text-cyan">in progress</span>
					</div>
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">deploy.production</span>
						<span class="text-ink-inverse-muted/50">pending</span>
					</div>
				</div>
			</div>

			<div class="rounded-sm border border-hairline-inverse bg-navy-2 p-5">
				<div class="flex items-center gap-2 border-b border-hairline-inverse pb-3">
					<span class="font-mono text-[11px] text-cyan">04</span>
					<span class="text-[12px] font-medium text-ink-inverse">Reporting</span>
				</div>
				<div class="mt-3 space-y-2">
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">daily_summary</span>
						<span class="text-ink-inverse">auto</span>
					</div>
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">weekly_report</span>
						<span class="text-ink-inverse">auto</span>
					</div>
					<div class="flex items-center justify-between font-mono text-[11px]">
						<span class="text-ink-inverse-muted">maintenance</span>
						<span class="text-ink-inverse">scheduled</span>
					</div>
				</div>
				<div
					class="mt-3 border-t border-hairline-inverse pt-2 font-mono text-[10px] text-ink-inverse-muted/40"
				>
					loop: maintain → improve → repeat
				</div>
			</div>
		</div>
	</div>
</section>
