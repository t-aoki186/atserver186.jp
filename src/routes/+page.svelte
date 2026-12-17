<script lang="ts">
	import { resolve } from '$app/paths';
	import PostList from '#lib/components/PostList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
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
	<section class="top-section"></section>

	<section class="container mx-auto p-5 md:p-0">
		<h1 class="my-10 text-3xl">・お知らせ</h1>
		<hr class="main-hr" />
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
