<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>オープンソースライセンス | ヘルプ | ATSERVER</title>
	<meta name="description" content="ATSERVERで使用しているパッケージのライセンス一覧です。" />
	<meta name="category" content="help" />
</svelte:head>

<main class="mx-auto max-w-4xl px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl"><i class="fa-solid fa-gavel mr-2"></i>オープンソースライセンス</h1>
	<p class="mb-8">このサイトの開発・ビルドに使用しているパッケージの一覧です。</p>
	<div class="overflow-x-auto">
		<table class="w-full text-left text-sm">
			<thead
				><tr class="border-b border-black/20"
					><th class="p-3">パッケージ</th><th class="p-3">バージョン</th><th class="p-3"
						>ライセンス</th
					></tr
				></thead
			>
			<tbody>
				{#each data.packages as pkg (`${pkg.name}@${pkg.version}`)}
					<tr class="border-b border-black/10"
						><td class="p-3 break-all">{pkg.name}</td><td class="p-3">{pkg.version}</td><td
							class="p-3">{pkg.license}</td
						></tr
					>
				{/each}
			</tbody>
		</table>
	</div>
	<a href={resolve('/help')} class="link-main mt-10">ヘルプ一覧に戻る</a>
</main>
