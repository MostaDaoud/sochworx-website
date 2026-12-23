export const booking = 'https://www.sochworx.com/booking-calendar/introductory-consultation';
export const marketing = '/services/performance-marketing';
export const services = [
	{ label: 'Performance Marketing', href: marketing, description: 'Manage campaigns against revenue and profit.' },
	{ label: 'Media Measurement', href: '/services/media-measurement', description: 'Track conversions and check data quality.' },
	{ label: 'Digital Analytics', href: '/services/digital-analytics', description: 'Find what drives sales and forecast demand.' },
	{ label: 'Digital Strategy & Capabilities', href: '/services/digital-strategy', description: 'Prioritize investments and build team skills.' },
];
export const channels = [
	{ label: 'Search Engine Marketing (SEM)', href: `${marketing}#sem` },
	{ label: 'Paid Social', href: `${marketing}#paid-social` },
	{ label: 'Owned Media (SEO, AEO/GEO)', href: `${marketing}#owned-media` },
];
export const nav = [
	{ label: 'Services', services: true, links: services },
	{ label: 'Our Approach', links: [
		{ label: 'How We Work', href: '/#how-we-work' },
		{ label: 'Digital IQ Scorecard', href: '/#digital-iq' },
	] },
	{ label: 'Results', href: '/#results' },
	{ label: 'Resources', links: [
		{ label: 'Blog', href: '/blog' },
		{ label: 'Podcast', href: '/podcast' },
		{ label: 'Downloads', href: '/downloads' },
		{ label: 'Tools', href: '/tools' },
	] },
	{ label: 'About', href: '/about' },
	{ label: 'Contact', href: '/contact' },
];
