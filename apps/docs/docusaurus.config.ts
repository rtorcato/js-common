import type * as Preset from '@docusaurus/preset-classic'
import { readFileSync } from 'node:fs'
import type { Config } from '@docusaurus/types'
import {
	footerAbout,
	footerCopyright,
	GITHUB_PROFILE,
	projectFamilyItems,
	versionChip,
} from '@rtorcato/shared-docs'
import { fetchMonthlyDownloads } from '@rtorcato/shared-docs/npm'
import { themes as prismThemes } from 'prism-react-renderer'

// The @rtorcato open-source family, from the single source of truth in
// @rtorcato/shared-docs. Surfaced as a navbar "Projects" dropdown (Docusaurus
// renders navbar items in the mobile menu too) and in the footer, so every
// sibling site cross-links to the rest.
const PROJECT_FAMILY = projectFamilyItems()

// The published package's version, for the navbar chip and the intro's meta pills.
const { version: PACKAGE_VERSION } = JSON.parse(
	readFileSync(new URL('../../package.json', import.meta.url), 'utf8')
) as { version: string }

// The html-valued helpers (version chip, footer about) bypass Docusaurus's link
// rewriting, so they need the base URL spelled out.
const BASE_URL = '/js-common/'

const config = async (): Promise<Config> => ({
	title: 'js-common',
	tagline: 'Tree-shakeable TypeScript utilities — tiny bundles, full type safety, CLI included.',
	favicon: 'img/favicon.svg',

	url: 'https://docs.torcato.dev',
	baseUrl: BASE_URL,

	organizationName: 'rtorcato',
	projectName: 'js-common',

	// Build-time npm figure for the intro's downloads pill; null (pill hidden) on any failure.
	customFields: {
		version: PACKAGE_VERSION,
		downloads: await fetchMonthlyDownloads('@rtorcato/js-common'),
	},

	onBrokenLinks: 'warn',

	markdown: {
		format: 'detect',
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},

	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},

	headTags: [
		{
			// Docusaurus emits only the `favicon` link on its own. Unlike `favicon`,
			// headTags hrefs are raw — the baseUrl prefix is NOT added for you.
			tagName: 'link',
			attributes: {
				rel: 'apple-touch-icon',
				sizes: '512x512',
				href: '/js-common/img/favicon-512.png',
			},
		},
		{
			tagName: 'link',
			attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
		},
		{
			tagName: 'link',
			attributes: {
				rel: 'preconnect',
				href: 'https://fonts.gstatic.com',
				crossorigin: 'anonymous',
			},
		},
	],

	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
					// Moved from '/' to '/docs' so the marketing landing (src/pages/index.tsx) owns '/'.
					routeBasePath: '/docs',
					showLastUpdateTime: true,
					editUrl: 'https://github.com/rtorcato/js-common/edit/main/apps/docs/',
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],

	plugins: [
		// `torcato.dev /` navbar breadcrumb + `← torcato.dev` drawer row. The footer
		// row comes from footerCopyright() below.
		'@rtorcato/shared-docs/docusaurus',
		[
			'docusaurus-plugin-typedoc',
			{
				// Reorder each function's `#### Example` block above `#### Parameters`
				// so readers see usage first (issue #96). Must re-list the default
				// `typedoc-plugin-markdown` since setting `plugin` overrides it.
				plugin: ['typedoc-plugin-markdown', `${__dirname}/typedoc-plugin-reorder-example.mjs`],
				entryPoints: ['../../src/*/index.ts'],
				entryPointStrategy: 'expand',
				exclude: ['../../src/cli/**', '../../src/types/**'],
				tsconfig: '../../tsconfig.json',
				out: 'docs/api',
				readme: 'none',
				includeVersion: false,
				excludePrivate: true,
				excludeInternal: true,
				excludeExternals: true,
				sort: ['source-order'],
				hidePageTitle: false,
				hideBreadcrumbs: false,
				// One file per module instead of <module>/index.md + <module>/functions/*.md.
				// Flattens the sidebar from "API Reference → module → index → functions → fn"
				// down to "API Reference → module".
				outputFileStrategy: 'modules',
				sidebar: {
					autoConfiguration: false,
				},
			},
		],
		[
			'@easyops-cn/docusaurus-search-local',
			{
				hashed: true,
				indexDocs: true,
				indexBlog: false,
				docsRouteBasePath: '/docs',
				highlightSearchTermsOnTargetPage: true,
				searchBarShortcutHint: false,
			},
		],
	],

	themeConfig: {
		// Social card. Docusaurus turns this into og:image + twitter:image (absolute
		// URLs), and already emits twitter:card=summary_large_image by default, so
		// shared links render a preview card. Must live in `themeConfig` — a
		// top-level `image` fails config validation ("field(s) not recognized").
		image: 'img/social-card.png',
		colorMode: {
			defaultMode: 'dark',
			respectPrefersColorScheme: true,
		},
		navbar: {
			title: 'js-common',
			logo: {
				alt: 'js-common',
				src: 'img/logo.svg',
				srcDark: 'img/logo-dark.svg',
				width: 26,
				height: 26,
			},
			items: [
				{ to: '/docs', position: 'left', label: 'Docs' },
				{ to: '/docs/modules/overview', position: 'left', label: 'Modules' },
				{ to: '/docs/api', position: 'left', label: 'API' },
				{
					type: 'dropdown',
					label: 'Projects',
					position: 'left',
					items: [{ label: 'All on GitHub →', href: GITHUB_PROFILE }, ...PROJECT_FAMILY],
				},
				{
					type: 'html',
					position: 'right',
					value: versionChip(PACKAGE_VERSION, `${BASE_URL}docs/changelog`),
				},
				{
					href: 'https://github.com/rtorcato/js-common',
					label: 'GitHub',
					position: 'right',
				},
				{
					href: 'https://www.npmjs.com/package/@rtorcato/js-common',
					label: 'npm',
					position: 'right',
				},
			],
		},
		footer: {
			style: 'dark',
			links: [
				{
					className: 'jt-footer-about',
					items: [
						{
							html: footerAbout({
								name: 'js-common',
								description:
									'Tree-shakeable TypeScript utilities — tiny bundles, full type safety, CLI included.',
								logo: `${BASE_URL}img/logo-dark.svg`,
							}),
						},
					],
				},
				{
					title: 'Documentation',
					items: [
						{ label: 'Installation', to: '/docs#install' },
						{ label: 'Quick start', to: '/docs#quick-start' },
						{ label: 'All modules', to: '/docs/modules/overview' },
						{ label: 'API reference', to: '/docs/api' },
					],
				},
				{
					title: 'Resources',
					items: [
						{ label: 'GitHub', href: 'https://github.com/rtorcato/js-common' },
						{ label: 'npm', href: 'https://www.npmjs.com/package/@rtorcato/js-common' },
						{ label: 'Migrating', to: '/docs/guides/migration' },
						{ label: 'Issues', href: 'https://github.com/rtorcato/js-common/issues' },
						{
							label: 'License (MIT)',
							href: 'https://github.com/rtorcato/js-common/blob/main/LICENSE',
						},
					],
				},
				{
					title: 'Projects',
					className: 'jt-footer-projects',
					items: PROJECT_FAMILY,
				},
			],
			copyright: footerCopyright(),
		},
		prism: {
			theme: prismThemes.github,
			darkTheme: prismThemes.vsDark,
			additionalLanguages: ['bash', 'json', 'typescript'],
		},
	} satisfies Preset.ThemeConfig,
})

export default config
