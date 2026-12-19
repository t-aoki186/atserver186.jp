<script lang="ts">
	const repoLinks = [
		{
			href: 'https://count.atserver186.jp/',
			title: 'Moe Counter!',
			head: '様々なテーマがあるアクセスカウンターです。',
			iconCate: 'font',
			iconUrl: 'fa-solid fa-star',
			category: 'oss'
		},
		{
			href: 'https://pic.atserver186.jp/',
			title: 'assets',
			head: '',
			iconCate: 'font',
			iconUrl: 'fa-solid fa-box',
			category: 'oss'
		}
	];
</script>

<svelte:head>
	<title>サービス | ATSERVER</title>
	<meta name="description" content="example" />
	<meta name="category" content="service" />
</svelte:head>

<main class="container mx-auto px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl"><i class="fa-solid fa-gears mr-2"></i>サービス</h1>
	<hr class="main-hr mb-5" />
	<div class="md:grid md:grid-cols-[3fr_1fr]">
		<ul>
			{#each repoLinks as link (link)}
				<li class="mb-4">
					<a href={link.href} target="_blank">
						<div class="flex">
							<div class="mr-4 flex aspect-square h-17 w-17 flex-col rounded-2xl bg-gray-300 p-2">
								<img
									src={link.iconCate === 'image' ? link.iconUrl : undefined}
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
