<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { httpErrors } from '#lib/http-errors.js';

	const message = $derived(httpErrors[page.status] ?? 'エラーが発生しました。');
</script>

<svelte:head>
	<title>{page.status} {message} | ATSERVER</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="container mx-auto flex min-h-screen flex-col justify-center px-5 py-28">
	<p class="text-8xl font-extrabold tracking-tight">{page.status}</p>
	<h1 class="mt-4 mb-8 text-2xl font-bold">{message}</h1>
	<a class="link-main" href={resolve('/')}>ホームに戻る</a>
</main>
