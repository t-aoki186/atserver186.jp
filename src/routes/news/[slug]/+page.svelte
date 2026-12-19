<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.title} | お知らせ | ATSERVER</title>
	<meta name="description" content="ATSERVERからのお知らせを掲載しています。" />
	<meta name="category" content="news,article" />
</svelte:head>

<main class="mx-auto max-w-4xl px-5 pt-28 pb-16">
	<article>
		<header class="mb-8 border-b border-black/20 pb-8">
			<h1 class="mb-4 text-3xl wrap-anywhere">{data.title}</h1>
			<time datetime={data.date} class="text-sm text-gray-700">{data.date}</time>
		</header>
		<div class="prose max-w-none wrap-anywhere">
			<data.content />
		</div>
	</article>
	<a href={resolve('/news')} class="link-main mb-10">
		<div class="link-main-underline">
			<span>お知らせ一覧に戻る</span>
			<i class="fa-solid fa-arrow-right-long"></i>
		</div>
	</a>
</main>
