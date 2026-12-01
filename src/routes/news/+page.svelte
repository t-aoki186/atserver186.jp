<script lang="ts">
	import NewsList from '#lib/components/NewsList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>お知らせ | ATSERVER</title>
	<meta name="description" content="ATSERVERからのお知らせを掲載しています。" />
</svelte:head>

<main class="container mx-auto px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl">お知らせ</h1>
	<hr class="main-hr" />
	<NewsList posts={data.posts} />
</main>
