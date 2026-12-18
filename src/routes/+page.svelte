<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import PostList from '#lib/components/PostList.svelte';
	import type { PageProps } from './$types';
	import { onMount } from 'svelte';
	import Swiper from 'swiper';
	import { A11y, Autoplay, Keyboard, Manipulation, Navigation, Pagination } from 'swiper/modules';
	import 'swiper/css';
	import 'swiper/css/navigation';
	import 'swiper/css/pagination';

	type Slide = {
		type: 'image' | 'video';
		src: string;
		alt: string;
		href?: string;
		linkLabel?: string;
		poster?: string;
		captions?: string;
		time?: number | string;
		once?: boolean | 'true' | 'false';
	};

	const slides: Slide[] = [
		{
			type: 'video',
			src: 'https://pic.atserver186.jp/img/atserver/root/tp_swiper_1.mp4',
			alt: 'ATSERVERロゴ',
			time: '3500',
			once: 'true'
		},
		{
			type: 'image',
			src: 'https://pic.atserver186.jp/img/atserver/root/tp-s1-2610-c.webp?v=2',
			alt: 'サーバーの画像'
		},
		{
			type: 'image',
			src: 'https://pic.atserver186.jp/img/atserver/root/tp-s2-2610-c.webp?v=2',
			alt: 'サーバーの画像'
		}
	];

	let slider: HTMLDivElement;
	onMount(() => {
		const playActiveVideo = (activeSlide: HTMLElement | undefined) => {
			slider.querySelectorAll('video').forEach((video) => {
				video.pause();
				video.currentTime = 0;
			});
			const video = activeSlide?.querySelector('video');
			if (video) void video.play().catch(() => {});
		};
		const swiper = new Swiper(slider, {
			modules: [A11y, Autoplay, Keyboard, Manipulation, Navigation, Pagination],
			rewind: true,
			preventInteractionOnTransition: true,
			autoplay: slides.length > 1 ? { delay: 5000, disableOnInteraction: false } : false,
			keyboard: { enabled: true, onlyInViewport: true },
			navigation: { nextEl: '.top-swiper-next', prevEl: '.top-swiper-prev' },
			pagination: { el: '.top-swiper-pagination', clickable: true },
			a11y: {
				prevSlideMessage: '前のスライド',
				nextSlideMessage: '次のスライド',
				paginationBulletMessage: '{{index}}枚目のスライドへ'
			},
			on: {
				slideChangeTransitionStart: (instance) =>
					playActiveVideo(instance.slides[instance.activeIndex]),
				slideChangeTransitionEnd(instance) {
					const previous = instance.slides[instance.previousIndex];
					if (previous?.dataset.once !== 'true') return;

					instance.removeSlide(instance.previousIndex);
					if (instance.slides.length === 1) instance.autoplay.stop();
				}
			}
		});
		playActiveVideo(swiper.slides[swiper.activeIndex]);
		return () => swiper.destroy();
	});

	let { data }: PageProps = $props();

	const fallbackFavicon = asset('images/fallback_favicon.png');
	const fallbackBanner = asset('images/fallback_bunner.png');

	const mutualLinks = [
		{
			title: 'LinkServer',
			href: 'https://linkserver.jp/',
			favicon: 'https://linkserver.jp/img/favicon.ico',
			bannerImg: 'https://linkserver.jp/banner.JPG'
		},
		{
			title: '256Server',
			href: 'https://256server.com',
			favicon:
				'https://raw.githubusercontent.com/256-daisuki/256server/refs/heads/main/favicon.ico',
			bannerImg: 'https://256server.com/image/banner/256server.png'
		},
		{
			title: 'Senpai114514',
			href: 'https://senpai114514.icu',
			favicon: 'https://senpai114514.icu/favicon.ico',
			bannerImg: ''
		},
		{
			title: 'Nordbahnhof',
			href: 'https://n0rdb4hnh0f.com/',
			favicon: '',
			bannerImg: ''
		},
		{
			title: 'kaeruの帰ル場所',
			href: 'https://www.kaerubasyo.com/',
			favicon: '',
			bannerImg: ''
		},
		{
			title: 'うまいだんご',
			href: 'https://umaii.f5.si/',
			favicon: 'https://umaii.f5.si/img/favicon.png',
			bannerImg: 'https://umaii.f5.si/img/banner.png'
		},
		{
			title: 'Atuatu Hhakumai',
			href: 'https://atuatu-hhakumai.github.io/',
			favicon: '',
			bannerImg: ''
		},
		{
			title: 'イサミーズサービス',
			href: 'https://isami.moe',
			favicon: '',
			bannerImg: 'https://isami.moe/images/pw-banner.png'
		},
		{
			title: 'ななしぃ',
			href: 'https://nanasi-rasi.net/',
			favicon: 'https://nanasi-rasi.net/favicon.ico',
			bannerImg: ''
		},
		{
			title: "Jüw's Page",
			href: 'https://drsb.f5.si/',
			favicon: 'https://drsb.f5.si/favicon.ico',
			bannerImg: 'https://drsb.f5.si/img/banner.png'
		},
		{
			title: '丼猫のウェブサイト',
			href: 'https://donneko.net/',
			favicon: 'https://donneko.net/favicon.ico',
			bannerImg: 'https://donneko.net/banner.png'
		},
		{
			title: 'imoutoid informal archive',
			href: 'https://www.imoutoid.net/',
			favicon: 'https://yusei193.github.io/favicon.ico',
			bannerImg: 'https://yusei193.github.io/imoutoid-audio/links/banner.png'
		}
	];

	function useFallback(img: Element, fallback: string) {
		if (img.getAttribute('src') === fallback) return;
		img.setAttribute('src', fallback);
	}

	const bannerLink = 'https://pic.atserver186.jp/img/atserver/root/banner.png';

	let message = $state('');

	async function copyLink(href: string) {
		try {
			const absoluteUrl = new URL(href, document.baseURI).href;
			await navigator.clipboard.writeText(absoluteUrl);
			message = 'バナーのリンクをコピーしました';
		} catch {
			message = 'コピーに失敗しました';
		}
	}
</script>

<svelte:head>
	<title>ATSERVER</title>
	<!--s:SEO-->
	<meta name="description" content="ATSERVERは様々なWebサービス,ツールを提供する個人サイトです。" />
	<meta
		name="keywords"
		content="自宅鯖,自宅サーバー,Server,homeserver,ブログ,電子工作,dev,時計,wiki,SNS,atserver,えーてぃーさーばー,Commina, 自作SNS, ATSERVER, 投稿, Webサービス"
	/>
	<meta name="category" content="page" />
	<meta property="og:site_name" content="ATSERVER" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://atserver186.jp/ogp.png" />
	<meta property="og:title" content="ATSERVER" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@t_aoki186" />
	<!--e:SEO-->
</svelte:head>

<main>
	<section class="top-section">
		<div class="swiper top-swiper" bind:this={slider}>
			<div class="swiper-wrapper">
				{#each slides as slide (slide)}
					<div
						class="swiper-slide top-slide"
						data-once={slide.once}
						data-swiper-autoplay={Number.isFinite(Number(slide.time)) && Number(slide.time) > 0
							? Number(slide.time)
							: 5000}
					>
						{#if slide.type === 'image'}
							<img src={slide.src} alt={slide.alt} class="rounded-xl" />
						{:else}
							<video
								src={slide.src}
								poster={slide.poster}
								aria-label={slide.alt}
								class="rounded-xl"
								playsinline
								muted
								loop={slide.once !== true && slide.once !== 'true'}
							>
								<track kind="captions" src={slide.captions} srclang="ja" label="日本語" />
							</video>
						{/if}
					</div>
				{/each}
			</div>
			{#if slides.length > 1}
				<div class="swiper-button-prev top-swiper-prev"></div>
				<div class="swiper-button-next top-swiper-next"></div>
				<div class="swiper-pagination top-swiper-pagination"></div>
			{/if}
		</div>

		<div class="absolute right-0 bottom-6 z-10 md:right-6">
			<div id="scroll-wrapper">
				<div id="scroll-wrapper-inner">
					<div id="scroll-title">Scroll</div>
					<div id="scroll-down"></div>
				</div>
			</div>
		</div>
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・お知らせ</h1>
		<PostList
			posts={data.posts}
			postRoute="/news/[slug]"
			emptyMessage="現在、お知らせはありません。"
		/>
		<a href={resolve('/news')} class="link-main mb-10">
			<div class="link-main-underline">
				<span>お知らせ一覧を確認する</span>
				<i class="fa-solid fa-arrow-right-long"></i>
			</div>
		</a>
		<hr class="main-hr" />
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・ツール</h1>
		<hr class="main-hr" />
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・サービス</h1>
		<hr class="main-hr" />
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl" id="about">・このサイトについて</h1>

		<div class="md:grid md:grid-cols-2">
			<div class="flex">
				<p class="my-auto">
					ATSERVERは様々なWebサービスを提供するサイトです。自作SNS・リンク共有サービス・掲示板・ブログ・その他ツールなどのWebサービスを展開しています。
					<br />
					当サイトは、個人が趣味で運営しているものであり、営利目的ではありません。
					<br />
					何か問題が発生した場合や質問がある場合は、お問い合わせフォームからご連絡ください。
				</p>
			</div>
			<div class="mt-5 flex rounded-2xl bg-white py-10 md:mt-0">
				<img
					src="https://pic.atserver186.jp/img/atserver/root/alft_h.png"
					alt="ATSERVERロゴ"
					class="m-auto ml-auto block h-auto w-[30%]"
				/>
			</div>
		</div>

		<br />

		<a href={resolve('/contact')} class="link-main mb-10">
			<div class="link-main-underline">
				<span>問い合わせる</span>
				<i class="fa-solid fa-arrow-right-long"></i>
			</div>
		</a>

		<hr class="main-hr" />
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・相互リンク</h1>
		<div class="mt-2 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
			{#each mutualLinks as link (link.href)}
				<a
					href={link.href}
					class="rounded-lg border border-gray-400 p-2 transition hover:bg-gray-300"
					target="_blank"
				>
					<div class="flex items-center gap-2">
						<img
							src={link.favicon || fallbackFavicon}
							onerror={(e) => useFallback(e.currentTarget, fallbackFavicon)}
							class="size-9 shrink-0 rounded-full md:size-12.5"
							alt={link.title}
						/>
						<img
							src={link.bannerImg || fallbackBanner}
							onerror={(e) => useFallback(e.currentTarget, fallbackBanner)}
							class="min-w-0 flex-1 rounded-sm object-contain"
							alt={`${link.title}のバナー`}
						/>
					</div>
					<div class="mt-1 flex">
						<p>{link.title}</p>
						<i class="fa-solid fa-up-right-from-square mt-auto ml-auto md:my-auto"></i>
					</div>
				</a>
			{/each}
		</div>
		<div class="my-4">
			<h3 class="text-xl">画像クリックで当サイトのバナーをコピー</h3>
			<div class="flex flex-col mt-2">
				<button type="button" onclick={() => copyLink(bannerLink)} class="cursor-pointer">
					<img src={bannerLink} alt="バナー" class="rounded-sm" />
				</button>
				<span role="status">{message}</span>
			</div>
		</div>
		<hr class="main-hr" />
	</section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・アクセスカウンター</h1>
		<img
			src="https://count.atserver186.jp/@atserver186.jp?name=atserver186.jp&theme=original-old&padding=8&offset=0&align=top&scale=1&pixelated=1&darkmode=0"
			class="mx-auto mb-8"
			alt="アクセスカウンター"
		/>
		<a href="https://counter.atserver186.jp/" class="link-main mb-10" target="_blank">
			<div class="link-main-underline">
				<span>このアクセスカウンターを使う</span>
				<i class="fa-solid fa-up-right-from-square"></i>
			</div>
		</a>
		<hr class="main-hr" />
	</section>
	<section class="container mx-auto p-5 md:p-0">
		<div class="my-10 flex gap-5">
			<button type="button" class="link-main mb-10">
				<div class="link-main-underline">
					<span>アニメーションをもう一度再生する</span>
					<i class="fa-solid fa-arrow-right-long"></i>
				</div>
			</button>

			<a href={resolve('/portfolio')} class="link-main mb-10">
				<div class="link-main-underline">
					<span>ポートフォリオを見る</span>
					<i class="fa-solid fa-arrow-right-long"></i>
				</div>
			</a>
		</div>
	</section>
</main>

<style>
	.top-swiper {
		width: 100%;
		height: 100%;
		--swiper-theme-color: #383838;
	}

	.top-slide {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
		padding: 5rem 4rem;
	}

	.top-slide img,
	.top-slide video {
		max-height: 75vh;
		object-fit: contain;
	}

	#scroll-down {
		display: block;
		position: relative;
		padding-top: 75px;
		text-align: center;
	}

	#scroll-title {
		display: block;
		color: black;
		font-size: 1rem;
		letter-spacing: 0.4em;
		text-align: center;
		transform: rotate(90deg);
		margin-bottom: 45px;
	}
	#scroll-down::before {
		-webkit-animation: elasticus 2.9s cubic-bezier(1, 0, 0, 1) infinite;
		/* Safari 4+ */
		-moz-animation: elasticus 2.9s cubic-bezier(1, 0, 0, 1) infinite;
		/* Fx 5+ */
		-o-animation: elasticus 2.9s cubic-bezier(1, 0, 0, 1) infinite;
		/* Opera 12+ */
		animation: elasticus 2.9s cubic-bezier(1, 0, 0, 1) infinite;
		/* IE 10+, Fx 29+ */
		position: absolute;
		top: 0px;
		left: 50%;
		margin-left: -1px;
		width: 2px;
		height: 90px;
		background: var(--main-text-color);
		content: ' ';
	}
	@-webkit-keyframes elasticus {
		0% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
		50% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		50.1% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		100% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
	}
	@-moz-keyframes elasticus {
		0% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
		50% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		50.1% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		100% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
	}
	@-o-keyframes elasticus {
		0% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
		50% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		50.1% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		100% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
	}
	@keyframes elasticus {
		0% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
		50% {
			-webkit-transform-origin: 0% 0%;
			-ms-transform-origin: 0% 0%;
			-moz-transform-origin: 0% 0%;
			-o-transform-origin: 0% 0%;
			transform-origin: 0% 0%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		50.1% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 1);
			-ms-transform: scale(1, 1);
			-moz-transform: scale(1, 1);
			-o-transform: scale(1, 1);
			transform: scale(1, 1);
		}
		100% {
			-webkit-transform-origin: 0% 100%;
			-ms-transform-origin: 0% 100%;
			-moz-transform-origin: 0% 100%;
			-o-transform-origin: 0% 100%;
			transform-origin: 0% 100%;
			-webkit-transform: scale(1, 0);
			-ms-transform: scale(1, 0);
			-moz-transform: scale(1, 0);
			-o-transform: scale(1, 0);
			transform: scale(1, 0);
		}
	}
</style>
