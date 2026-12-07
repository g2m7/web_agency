<script lang="ts">
	let {
		niche = '',
		city = '',
		country = 'US'
	} = $props<{
		niche?: string;
		city?: string;
		country?: string;
	}>();

	const api =
		import.meta.env.VITE_GRADER_API || (import.meta.env.DEV ? 'http://localhost:3006' : '');
	let result = $state<{ score: number; leaks: string[]; token: string }>();
	let unlocked = $state<{ checklist: string[]; previewRequested: boolean }>();
	let pending = $state(false);
	let ready = $state(false);
	let error = $state('');
	$effect(() => {
		ready = true;
	});

	async function submit(event: SubmitEvent, action: 'audit' | 'opt-in') {
		event.preventDefault();
		if (pending) return;
		const form = new FormData(event.currentTarget as HTMLFormElement);
		pending = true;
		error = '';
		if (action === 'audit') {
			result = undefined;
			unlocked = undefined;
		}

		try {
			if (!api) throw new Error('The grader is temporarily unavailable.');
			const payload =
				action === 'audit'
					? Object.fromEntries(form)
					: {
							...Object.fromEntries(form),
							token: result?.token,
							preview: form.has('preview'),
							consent: form.has('consent')
						};
			const response = await fetch(`${api.replace(/\/$/, '')}/grader/${action}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
				signal: AbortSignal.timeout(20_000)
			});
			const data = await response.json();
			if (!response.ok) throw new Error(data.error || 'Try again in a moment.');
			if (action === 'audit') result = data;
			else unlocked = data;
		} catch (failure) {
			error =
				failure instanceof TypeError || failure instanceof DOMException
					? 'Could not reach the grader. Try again in a moment.'
					: (failure as Error).message;
		} finally {
			pending = false;
		}
	}
</script>

<section id="grader" aria-label="Website grader" class="grader">
	<form method="post" onsubmit={(event) => submit(event, 'audit')}>
		<label class="full"
			>Website address <input
				name="url"
				required
				maxlength="500"
				placeholder="yourbusiness.com"
				inputmode="url"
			/></label
		>
		<label
			>Industry <input name="niche" required minlength="2" maxlength="80" value={niche} /></label
		>
		<label>City <input name="city" required minlength="2" maxlength="100" value={city} /></label>
		<label class="full">
			Country
			<select name="country" value={country}>
				<option value="US">United States</option>
				<option value="UK">United Kingdom</option>
				<option value="AU">Australia</option>
				<option value="CA">Canada</option>
				<option value="Other">Other</option>
			</select>
		</label>
		<button class="full" disabled={!ready || pending}>Grade my website</button>
	</form>

	{#if pending}
		<p role="status">{result ? 'Saving your request…' : 'Checking your homepage…'}</p>
	{/if}
	{#if error}<p role="alert" class="error">{error}</p>{/if}

	{#if result}
		<div class="result" aria-live="polite">
			<h2>Homepage score <strong>{result.score}<small>/100</small></strong></h2>
			<meter
				min="0"
				max="100"
				low="75"
				optimum="100"
				value={result.score}
				aria-label="Homepage score"
			></meter>
			{#if result.leaks.length}
				<ul>
					{#each result.leaks as leak}<li>{leak}</li>{/each}
				</ul>
			{:else}
				<p>Your homepage passed the checks we ran.</p>
			{/if}
		</div>
		{#if unlocked}
			<div class="result" aria-live="polite">
				<h2>Your fix checklist</h2>
				{#if unlocked.checklist.length}
					<ul>
						{#each unlocked.checklist as fix}<li>{fix}</li>{/each}
					</ul>
				{:else}
					<p>Test an enquiry on a phone to confirm visitors can reach you.</p>
				{/if}
				{#if unlocked.previewRequested}<p>Your homepage preview request was saved.</p>{/if}
			</div>
		{:else}
			<form method="post" class="result" onsubmit={(event) => submit(event, 'opt-in')}>
				<h2 class="full">Get your full fix checklist</h2>
				<label
					>Business name <input
						name="business"
						required
						minlength="2"
						maxlength="120"
						autocomplete="organization"
					/></label
				>
				<label
					>Your name <input
						name="name"
						required
						minlength="2"
						maxlength="100"
						autocomplete="name"
					/></label
				>
				<label class="full"
					>Work email <input
						name="email"
						type="email"
						required
						maxlength="254"
						autocomplete="email"
					/></label
				>
				<label class="choice full"
					><input name="preview" type="checkbox" /> I’d like a free homepage preview.</label
				>
				<label class="choice full"
					><input name="consent" type="checkbox" required /> Save my details and contact me about this
					audit or the preview I requested.</label
				>
				<button class="full" disabled={pending}>Show my fix checklist</button>
			</form>
		{/if}
	{/if}
</section>

<style>
	.grader {
		scroll-margin-top: 2rem;
		background: #15181e;
		border: 1px solid #3b3d45;
		border-top: 4px solid #86caff;
		border-radius: 1rem;
		padding: clamp(1.125rem, 3vw, 2rem);
	}
	form {
		display: grid;
		gap: 1rem;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	.full {
		grid-column: 1 / -1;
	}
	label {
		display: grid;
		gap: 0.45rem;
		color: #eaedf1;
		font-size: 0.9rem;
		font-weight: 600;
	}
	input:not([type='checkbox']),
	select {
		width: 100%;
		padding: 0.7rem;
		min-height: 2.75rem;
		background: #0d0f13;
		color: #fff;
		border: 1px solid #596170;
		border-radius: 0.4rem;
	}
	.choice {
		display: flex;
		align-items: flex-start;
		gap: 0.65rem;
		font-weight: 400;
	}
	.choice input {
		margin-block-start: 0.2rem;
		accent-color: #86caff;
	}
	button {
		min-height: 2.75rem;
		padding: 0.6rem 1rem;
		background: #86caff;
		color: #0d0f13;
		font-weight: 700;
		border-radius: 0.4rem;
		cursor: pointer;
	}
	button:disabled {
		opacity: 0.65;
		cursor: wait;
	}
	.result {
		border-top: 1px solid #3b3d45;
		margin-top: 1.5rem;
		padding-top: 1.25rem;
	}
	h2 {
		font-size: 1.15rem;
		font-weight: 600;
	}
	strong {
		display: block;
		font-size: 2.6rem;
		line-height: 1.2;
		font-variant-numeric: tabular-nums;
	}
	small {
		font-size: 1rem;
		color: #b2b6bd;
	}
	meter {
		width: 100%;
		accent-color: #86caff;
	}
	ul {
		list-style: disc;
		padding-left: 1.25rem;
		margin-top: 0.75rem;
	}
	li + li {
		margin-top: 0.4rem;
	}
	p {
		margin-top: 0.7rem;
		color: #b2b6bd;
	}
	.error {
		color: #ffb4ab;
	}
	@media (max-width: 36rem) {
		form {
			grid-template-columns: 1fr;
		}
	}
</style>
