<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { searchAvailable, searchPages, type SearchRecord } from '#lib/search.js';

	let dialog: HTMLDialogElement;
	let input: HTMLInputElement;
	let query = $state('');
	let composing = $state(false);
	let pages = $state.raw<SearchRecord[]>([]);
	let status = $state('');

	export function show() {
		if (!dialog.open) dialog.showModal();
		input.focus();
	}

	function reset() {
		query = '';
		composing = false;
	}

	afterNavigate(() => dialog.close());

	$effect(() => {
		const term = query.trim();
		pages = [];
		status = '';
		if (!searchAvailable || composing || !term) return;

		status = '検索中…';
		let stale = false;
		const timer = setTimeout(async () => {
			try {
				const results = await searchPages(term);
				if (stale) return;
				pages = results;
				status = results.length ? '' : '該当するページがありません。';
			} catch {
				if (!stale) status = '検索に失敗しました。時間をおいてもう一度お試しください。';
			}
		}, 300);

		return () => {
			clearTimeout(timer);
			stale = true;
		};
	});
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="search-title"
	closedby="any"
	onclose={reset}
	class="mx-auto mt-[10dvh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-black/10 bg-white/95 shadow-xl backdrop-blur-xl backdrop:bg-black/40"
>
	<div class="flex max-h-[80dvh] flex-col p-4 sm:p-6">
		<div class="mb-3 flex items-center justify-between">
			<h2 id="search-title" class="text-xl font-bold">サイト内検索</h2>
			<button
				type="button"
				class="header-icon-button text-xl"
				aria-label="検索を閉じる"
				onclick={() => dialog.close()}
			>
				<i class="fa-solid fa-xmark" aria-hidden="true"></i>
			</button>
		</div>
		<label
			class="flex items-center gap-3 rounded-xl border border-black/25 bg-white px-4 focus-within:ring-2"
		>
			<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
			<span class="sr-only">検索キーワード</span>
			<input
				bind:this={input}
				bind:value={query}
				type="search"
				placeholder="キーワードを入力"
				autocomplete="off"
				disabled={!searchAvailable}
				oncompositionstart={() => (composing = true)}
				oncompositionend={() => (composing = false)}
				class="min-w-0 flex-1 border-0 bg-transparent px-0 py-3 focus:ring-0"
			/>
		</label>
		<p role="status" class="mt-4 text-sm text-black/70 empty:hidden">
			{searchAvailable ? status : '現在、サイト内検索はご利用いただけません。'}
		</p>
		{#if pages.length}
			<ul
				class="mt-4 divide-y divide-black/10 overflow-y-auto overscroll-contain"
				aria-label="検索結果"
			>
				{#each pages as page (page.url)}
					<li>
						<a
							class="flex items-center gap-3 rounded-lg p-3 hover:bg-black/5 focus-visible:-outline-offset-2"
							href={page.url}
							rel="external"
						>
							<div class="min-w-0 flex-1 border-l-2 pl-3 wrap-anywhere">
								<p class="text-xs text-black/60">{page.category || page.categories?.join(' / ')}</p>
								<p class="font-bold">{page.title}</p>
								<p class="mt-1 text-sm text-black/70">{page.description}</p>
							</div>
							<i class="fa-solid fa-angles-right text-sm" aria-hidden="true"></i>
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</dialog>

<style>
	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
</style>
