import scorecard from '../../../../data/niche-city-scorecard.csv?raw';
import { NICHE_LIBRARY } from '../../../../app-lite/src/data/niche-library';
import { US_CITIES } from '../../../../app-lite/src/data/us-cities';

const slug = (value: string) =>
	value
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
const industries = [
	'hvac',
	'plumbing',
	'roofing',
	'pool services',
	'pest control',
	'auto detailing',
	'dog grooming',
	'landscaping'
];
const scorecardRows = scorecard
	.trim()
	.split(/\r?\n/)
	.slice(1)
	.map((line) => {
		const match = line.match(/^("[^"]+"|[^,]+),([A-Z]{2}),("[^"]+"|[^,]+),/);
		return match ? match.slice(1).map((field) => field.replace(/^"|"$/g, '')) : [];
	});
const markets = new Map<
	string,
	{
		niche: string;
		city: string;
		industry: string;
		location: string;
		country: string;
		service: string;
	}
>();

function add(industry: string, name: string, region: string, country: string) {
	const entry = NICHE_LIBRARY.find((item) => item.name === industry);
	if (!entry) return;
	const niche = slug(industry);
	const city = slug(`${name}-${region}`);
	markets.set(`${niche}/${city}`, {
		niche,
		city,
		industry,
		location: `${name}, ${region}`,
		country,
		service: entry.searchTerms[1] ?? entry.searchTerms[0]
	});
}

for (const [name, state, industry] of scorecardRows) {
	if (industry) add(industry, name, state, 'US');
}

const uk = [
	'Manchester',
	'Leeds',
	'Bristol',
	'Birmingham',
	'Liverpool',
	'Newcastle',
	'Sheffield',
	'Nottingham'
];
const au = [
	'Brisbane,QLD',
	'Perth,WA',
	'Adelaide,SA',
	'Melbourne,VIC',
	'Sydney,NSW',
	'Hobart,TAS',
	'Canberra,ACT',
	'Newcastle,NSW'
];
const cities = US_CITIES.slice(0, 24).flatMap(({ city, state }, index) => {
	const primary = { name: city, region: state, country: 'US' };
	if (!uk[index]) return [primary];
	const [name, region] = au[index].split(',');
	return [
		primary,
		{ name: uk[index], region: 'UK', country: 'UK' },
		{ name, region, country: 'AU' }
	];
});
for (const { name, region, country } of cities) {
	for (const industry of industries) {
		if (country === 'UK' && industry === 'pool services') continue;
		add(industry, name, region, country);
	}
	if (markets.size >= 250) break;
}

export const auditMarkets = [...markets.values()].slice(0, 250);
