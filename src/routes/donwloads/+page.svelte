<script lang="ts">
	const repoLinks = [
		{
			href: 'https://github.com/t-aoki186/Clock_app_android',
			title: 'Clock app (android)',
			head: 'Android 5から動作する時計・天気アプリです。',
			iconUrl: 'https://pic.atserver186.jp/img/atserver/root/ats_logo.webp',
			category: 'AndroidApp',
			license: 'MIT License',
			git: 'github'
		}
	];
</script>

<svelte:head>
	<title>ダウンロード | ATSERVER</title>
	<meta name="description" content="example" />
	<meta name="category" content="download" />
</svelte:head>

<main class="container mx-auto px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl"><i class="fa-solid fa-download mr-2"></i>ダウンロード</h1>
	<hr class="main-hr mb-5" />
	<ul>
		{#each repoLinks as link (link)}
			<li>
				<a href={link.href} target="_blank">
					<div class="flex">
						<div class="mr-4 rounded-2xl bg-gray-300 p-2">
							<img src={link.iconUrl} alt="text" class="h-15 w-15" />
						</div>
						<div class="flex flex-col">
							<h1 class="text-xl">{link.title}</h1>
							<p>{link.head}</p>
							<div class="flex gap-4">
								<span class="text-xs"><i class="fa-regular fa-folder mr-1"></i>{link.category}</span
								>
								<span class="text-xs"
									><i class="fa-regular fa-file-lines mr-1"></i>{link.license}</span
								>
								<span class="text-xs"
									><i class="fa-brands fa-{link.git} mr-1"></i>{link.git === 'github'
										? 'GitHub'
										: link.git === 'gitlab'
											? 'GitLab'
											: link.git}</span
								>
							</div>
						</div>
					</div>
				</a>
			</li>
		{/each}
	</ul>
</main>

<!--### memo: +layout.svelteのsocialLinksと同様に書く。 -->
