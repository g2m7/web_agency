import { error } from '@sveltejs/kit';
import { auditMarkets } from '$lib/server/audit-markets';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	auditMarkets.map(({ niche, city }) => ({ niche, city }));

export const load: PageServerLoad = ({ params }) => {
	const market = auditMarkets.find(
		({ niche, city }) => niche === params.niche && city === params.city
	);
	if (!market) error(404, 'Audit market not found');
	return { market };
};
