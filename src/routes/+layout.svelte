<script lang="ts">
	import './layout.css';
	import './custom-icon.css';
	import favicon from '#lib/assets/favicon.ico';
	import SearchDialog from '#lib/components/SearchDialog.svelte';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';
	import { afterNavigate } from '$app/navigation';
	import { onMount } from 'svelte';

	let scrolled = $state(false);

	let { children }: LayoutProps = $props();

	let openedHeader = $state(false);
	let openedFooterInfo = $state(false);
	let openedFooterPolicies = $state(false);
	let menuButton: HTMLButtonElement;
	let searchDialog: SearchDialog;

	const mobileLinks = [
		{ href: resolve('/'), label: 'ホーム', icon: 'fa-house' },
		{ href: resolve('/services'), label: 'サービス', icon: 'fa-gears' },
		{ href: resolve('/tools'), label: 'ツール', icon: 'fa-toolbox' },
		{ href: resolve('/donwloads'), label: 'ダウンロード', icon: 'fa-download' },
		{ href: resolve('/contact'), label: 'お問い合わせ', icon: 'fa-envelope' }
	];

	const socialLinks = [
		{
			href: 'https://x.com/t_aoki186/',
			label: 'X(旧Twitter)',
			iconcat: 'fa-brands',
			icon: 'fa-x-twitter'
		},
		{
			href: 'https://misskey.io/@t_aoki186/',
			label: 'Misskey.io',
			iconcat: 'custom-icon',
			icon: 'social-misskey-mi'
		},
		{
			href: 'https://github.com/t-aoki186/',
			label: 'Github',
			iconcat: 'fa-brands',
			icon: 'fa-github'
		},
		{
			href: 'https://gitlab.atserver186.jp/t-aoki186/',
			label: 'Gitlab(ats)',
			iconcat: 'fa-brands',
			icon: 'fa-gitlab'
		}
	];

	const infoMenuLinks = [
		{ href: resolve('#about'), label: 'About' },
		{ href: resolve('/news'), label: 'News' },
		{ href: resolve('/blog'), label: 'Blog' },
		{ href: resolve('/help'), label: 'Help' },
		{ href: resolve('/portfolio'), label: 'Portfolio' },
		{ href: 'https://github.com/t-aoki186/atserver186.jp/', label: 'Saucecode' }
	];

	const policiesMenuLinks = [
		{ href: resolve('/help/[slug]', {slug: 'policies'}), label: 'Policies' },
		{ href: resolve('/help/[slug]', {slug: 'privacy'}), label: 'Privacy' },
		{ href: resolve('/help/[slug]', {slug: 'cookie'}), label: 'Cookie Settings' },
		{ href: resolve('/help/license'), label: 'Licenses' }
	];

	afterNavigate(() => (openedHeader = false));

	onMount(() => {
		scrolled = window.scrollY > 50;
		const desktop = window.matchMedia('(min-width: 40rem)');
		const closeOnDesktop = () => {
			if (desktop.matches) openedHeader = false;
		};
		desktop.addEventListener('change', closeOnDesktop);
		return () => desktop.removeEventListener('change', closeOnDesktop);
	});

	function openHeader() {
		openedHeader = !openedHeader;
	}

	function openSearch() {
		openedHeader = false;
		searchDialog.show();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.isComposing || event.defaultPrevented) return;
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			openSearch();
		}
		if (event.key === 'Escape' && openedHeader) {
			openedHeader = false;
			menuButton?.focus();
		}
	}
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 50)} onkeydown={handleKeydown} />

<svelte:head>
	<link rel="stylesheet" href="https://cdn.atserver186.jp/libs/fontawesome/css/all.min.css" />
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="site-header" class:scrolled class:openedHeader>
	<div class="header-toolbar">
		<a href={resolve('/')} title="ホーム" class="flex">
			<img
				src="https://pic.atserver186.jp/img/atserver/root/alft.png"
				alt="ATSERVER Logo"
				class="my-auto hidden h-4 w-auto md:flex"
			/>
			<img
				src="https://pic.atserver186.jp/img/atserver/root/ats_logo.webp"
				alt="ATSERVER Logo"
				class="my-auto flex h-10 w-10 md:hidden"
			/>
			<!--<p class="text-bace header-logo-txt my-auto ml-2 font-bold">ATSERVER</p>-->
		</a>

		<nav aria-label="メインナビゲーション" class="my-auto ml-auto hidden sm:flex">
			<ul class="flex gap-4">
				<li>
					<button
						type="button"
						aria-label="検索"
						aria-haspopup="dialog"
						aria-keyshortcuts="Control+k Meta+k"
						onclick={openSearch}
						class="cursor-pointer rounded-sm px-1 py-0.5 text-xs sm:border sm:bg-gray-300/40"
					>
						<kbd><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i> Ctrl+K</kbd>
					</button>
				</li>
				{#each mobileLinks as link (link.href)}
					<li>
						<a href={link.href} onclick={() => (openedHeader = false)} class="text-xs">
							{link.label}
						</a>
					</li>
				{/each}
				<li>
					<span>|</span>
				</li>
				<li>
					<a href="https://github.com/t-aoki186/atserver186.jp/" class="text-xs" title="ソースコード" target="_blank"
						><i class="fa-solid fa-code"></i></a
					>
				</li>
				<li>
					<a href={resolve('/help/license')} class="text-xs" title="オープンソースライセンス"
						><i class="fa-regular fa-file-lines"></i></a
					>
				</li>
			</ul>
		</nav>
		<div class="ml-auto flex items-center gap-1 sm:hidden">
			<button
				type="button"
				class="header-icon-button"
				aria-label="検索"
				aria-haspopup="dialog"
				onclick={openSearch}
			>
				<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
			</button>
			<button
				type="button"
				bind:this={menuButton}
				onclick={openHeader}
				class="header-icon-button menu-toggle"
				aria-label={openedHeader ? 'メニューを閉じる' : 'メニューを開く'}
				aria-expanded={openedHeader}
				aria-controls="mobile-navigation"
			>
				<span class="menu-icon" aria-hidden="true"><span></span><span></span><span></span></span>
			</button>
		</div>
	</div>
	<div class="mobile-menu" inert={!openedHeader} aria-hidden={!openedHeader}>
		<div class="mobile-menu-clip">
			<nav id="mobile-navigation" aria-label="モバイルナビゲーション">
				<ul>
					{#each mobileLinks as link, index (link.href)}
						<li style={`--menu-item-index: ${index}`}>
							<a href={link.href} onclick={() => (openedHeader = false)}>
								<i class={`fa-solid ${link.icon}`} aria-hidden="true"></i>
								<span>{link.label}</span>
							</a>
						</li>
					{/each}
				</ul>
			</nav>
			<hr class="main-hr" />
			<div class="flex mx-4 mt-2">
				{#each socialLinks as link (link)}
					<li class="list-none">
						<a href={link.href} title={link.label} target="_blank">
							<i class={`${link.iconcat} ${link.icon} text-2xl text-black`} aria-hidden="true"></i>
						</a>
					</li>
				{/each}
			</div>
		</div>
	</div>
</header>

<SearchDialog bind:this={searchDialog} />

<section class="min-h-screen">
	{@render children()}
</section>

<footer class="footer-bg-color p-5 md:p-15">
	<div class="mb-5 hidden md:grid md:grid-cols-3 md:gap-4">
		<div class="">
			<img
				src="https://pic.atserver186.jp/img/atserver/root/ats_logo.webp"
				alt="ATSERVER Logo"
				class="mb-4 w-[15%]"
			/>
			<div>
				<p class="text-lg text-white">Social</p>
				<ul class="my-4 flex gap-4">
					{#each socialLinks as link (link)}
						<li>
							<a href={link.href} title={link.label} target="_blank">
								<i class={`${link.iconcat} ${link.icon} text-2xl text-white`} aria-hidden="true"
								></i>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
		<div class="">
			<p class="text-lg text-white">Information</p>
			<ul class="mt-2">
				{#each infoMenuLinks as link (link)}
					<li><a href={link.href} class="text-white">{link.label}</a></li>
				{/each}
			</ul>
		</div>
		<div class="">
			<p class="text-lg text-white">Policies</p>
			<ul class="mt-2">
				{#each policiesMenuLinks as link (link)}
					<li><a href={link.href} class="text-white">{link.label}</a></li>
				{/each}
			</ul>
		</div>
	</div>
	<!--e: pc-footer-->
	<!---->
	<!--s: sp-footer-->
	<div class="md:hidden">
		<div class="mb-8">
			<p class="text-lg text-white">Menu</p>
			<div class="accordion-003" class:expanded={openedFooterInfo}>
				<button
					type="button"
					class="accordion-trigger py-4"
					aria-expanded={openedFooterInfo}
					aria-controls="footer-information"
					onclick={() => (openedFooterInfo = !openedFooterInfo)}>Information</button
				>
				<div
					id="footer-information"
					class="accordion-content"
					inert={!openedFooterInfo}
					aria-hidden={!openedFooterInfo}
				>
					<div class="accordion-clip">
						<ul class="pb-4">
							{#each infoMenuLinks as link (link)}
								<li><a href={link.href} class="text-white">{link.label}</a></li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
			<div class="accordion-003" class:expanded={openedFooterPolicies}>
				<button
					type="button"
					class="accordion-trigger py-4"
					aria-expanded={openedFooterPolicies}
					aria-controls="footer-policies"
					onclick={() => (openedFooterPolicies = !openedFooterPolicies)}>Policies</button
				>
				<div
					id="footer-policies"
					class="accordion-content"
					inert={!openedFooterPolicies}
					aria-hidden={!openedFooterPolicies}
				>
					<div class="accordion-clip">
						<ul class="pb-4">
							{#each policiesMenuLinks as link (link)}
								<li><a href={link.href} class="text-white">{link.label}</a></li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		</div>
		<div>
			<p class="text-lg text-white">Social</p>
			<ul class="my-4 flex gap-4">
				{#each socialLinks as link (link)}
					<li>
						<a href={link.href} title={link.label} target="_blank">
							<i class={`${link.iconcat} ${link.icon} text-2xl text-white`} aria-hidden="true"></i>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<!--e: sp-footer-->
	<p class="text-white mb-4 text-base">&copy;&nbsp;{new Date().getFullYear()}&nbsp;ATSERVER&nbsp;·&nbsp;<a href="https://github.com/t-aoki186/atserver186.jp/blob/main/LICENSE" target="_blank">MIT&nbsp;License</a></p>
	<img
		src="https://pic.atserver186.jp/img/atserver/root/alft_h.svg"
		class="mx-auto opacity-70 invert"
		alt="ATSERVER"
	/>
</footer>
