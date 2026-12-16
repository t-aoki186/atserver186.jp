<script lang="ts">
	const repoLinks = [
		{
			href: 'https://github.com/t-aoki186/Clock_app_android',
			title: 'Clock app (android)',
			head: 'Android 5から動作する時計・天気アプリです。',
			iconCate: 'image',
			iconUrl: 'https://pic.atserver186.jp/img/atserver/root/ats_logo.webp',
			category: 'AndroidApp',
			license: 'MIT License',
			faicat: 'brands',
			faii: 'github'
		},
		{
			href: 'https://makerworld.com/ja/models/3608689-allied-telesis-at-x210-24gt-rack-mount-bracket#profileId-4135744',
			title: 'Allied Telesis AT-x210-24GT ラックマウントブラケット',
			head: 'Allied Telesis AT-x210-24GT用のラックマウントブラケットです。',
			iconCate: 'font',
			iconUrl: 'fa-solid fa-cube',
			category: '3DModel',
			license: 'CC BY 4.0',
			faicat: 'solid',
			faii: 'cube'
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
	<div class="md:grid md:grid-cols-[3fr_1fr]">
		<ul>
			{#each repoLinks as link (link)}
				<li class="mb-4">
					<a href={link.href} target="_blank">
						<div class="flex">
							<div class="mr-4 flex aspect-square h-17 w-17 flex-col rounded-2xl bg-gray-300 p-2">
								<img
									src={link.iconUrl}
									alt="text"
									class="h-15 w-15 {link.iconCate === 'image'
										? ''
										: link.iconCate === 'font'
											? 'hidden'
											: link.iconCate}"
								/>
								<i
									class="m-auto text-4xl {link.iconUrl} {link.iconCate === 'image'
										? 'hidden'
										: link.iconCate === 'font'
											? ''
											: link.iconCate}"
								></i>
							</div>
							<div class="flex flex-col">
								<h1 class="text-lg md:text-xl">{link.title}</h1>
								<p class="md:text-bace text-sm">{link.head}</p>
								<div class="flex gap-4">
									<span class="text-xs"
										><i class="fa-regular fa-folder mr-1"></i>{link.category}</span
									>
									<span class="text-xs"
										><i class="fa-regular fa-file-lines mr-1"></i>{link.license}</span
									>
									<span class="text-xs"
										><i class="fa-{link.faicat} fa-{link.faii} mr-1"></i>{link.faii === 'github'
											? 'GitHub'
											: link.faii === 'gitlab'
												? 'GitLab'
												: link.faii}</span
									>
								</div>
							</div>
						</div>
					</a>
				</li>
			{/each}
		</ul>
		<div class="hidden border border-t-0 border-r-0 border-b-0 md:flex">
			<div class="ml-2">
				<p>test</p>
			</div>
		</div>
	</div>
</main>

<!--### memo: +layout.svelteのsocialLinksと同様に書く。 -->
