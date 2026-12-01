/** Optional about-page widgets: fill these with your own information. */
export const aboutTechGroups: {
	label: string;
	icon: string;
	items: {
		name: string;
		desc: string;
		icon: string;
		color: string;
		darkColor?: string;
		url: string;
	}[];
}[] = [
	{
		label: "aboutTechGroup-label",
		items: [
			{
				desc: "",
				icon: "material-symbols:code-rounded",
				color: "var(--primary)",
				url: "",
				name: "Example",
			},
		],
		icon: "material-symbols:code-rounded",
	},
];
export const aboutMilestones: {
	date: string;
	title: string;
	tag?: string;
	desc: string;
}[] = [
	{
		date: "2026-10-24",
		title: "aboutMilestone-title",
		desc: "aboutMilestone-desc",
	},
];
export const aboutSocialLinks: {
	brand: string;
	href: string;
	platform: string;
	handle: string;
	icon: string;
	note?: string;
}[] = [
	{
		href: "https://example.com/",
		platform: "aboutSocialLink-platform",
		brand: "",
		handle: "",
		icon: "material-symbols:link-rounded",
	},
];
