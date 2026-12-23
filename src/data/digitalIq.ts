// Shared by the homepage scorecard and the Digital Strategy page.

export interface Pillar {
	num: string;
	id: string;
	name: string;
	question: string;
	/** Illustrative sample score shown on the scorecard card only. Not a client result. */
	sampleScore: number;
	/** What the assessment looks at for this pillar. */
	assesses: string[];
}

export const digitalIqTitle = 'SochWorx Digital IQ Scorecard';

export const pillars: Pillar[] = [
	{
		num: '01',
		id: 'technology',
		name: 'Technology',
		question: 'Does your organization have the right tools and infrastructure to support full-funnel, closed-loop digital marketing and measure success outcomes aligned to your business data?',
		sampleScore: 88,
		assesses: [
			'Fit of the current marketing and analytics stack to the full funnel',
			'Closed-loop connection between ad platforms, analytics and business data',
			'Cost, overlap and lock-in across tools and licenses',
			'How much reporting still depends on manual work'
		]
	},
	{
		num: '02',
		id: 'data',
		name: 'Data',
		question: 'Is your data collection, media measurement, consent management, data privacy, analytics, and data management stack up to standard to support your customer growth and analytics needs?',
		sampleScore: 72,
		assesses: [
			'Data collection and site tagging quality, client-side and server-side',
			'Media measurement and attribution against real revenue',
			'Consent management and data privacy compliance',
			'Analytics implementation and data management practices'
		]
	},
	{
		num: '03',
		id: 'process',
		name: 'Process',
		question: 'Do you have operational excellence across the key areas of your business, both in isolation and in concert with the rest of the organization?',
		sampleScore: 64,
		assesses: [
			'Performance review and reporting cadence',
			'Testing and optimization rhythm',
			'Hand-offs between marketing, product, engineering and finance',
			'Clear ownership of follow-through on decisions'
		]
	},
	{
		num: '04',
		id: 'people',
		name: 'People',
		question: 'Do your people possess the right skills, experience, and expertise to utilize data and technology to drive business success?',
		sampleScore: 79,
		assesses: [
			'Skills and experience against the work the roadmap requires',
			'Single points of failure where know-how sits with one person',
			'Data literacy across marketing and leadership',
			'Upskilling paths to reduce dependency on outside agencies'
		]
	}
];

export const sampleOverallScore = Math.round(pillars.reduce((sum, p) => sum + p.sampleScore, 0) / pillars.length);
