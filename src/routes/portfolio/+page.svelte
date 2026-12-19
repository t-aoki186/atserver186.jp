<script lang="ts">
	const socialLinks = [
		{
			href: 'https://x.com/t_aoki186/',
			label: 'X(旧Twitter)',
			iconcat: 'fa-brands',
			icon: 'fa-x-twitter'
		},
		{
			href: 'https://misskey.io/@t_aoki186/',
			label: 'Misskey.io',
			iconcat: 'custom-icon',
			icon: 'social-misskey-mi'
		},
		{
			href: 'https://github.com/t-aoki186/',
			label: 'Github',
			iconcat: 'fa-brands',
			icon: 'fa-github'
		},
		{
			href: 'https://gitlab.atserver186.jp/t-aoki186/',
			label: 'Gitlab(ats)',
			iconcat: 'fa-brands',
			icon: 'fa-gitlab'
		}
	];

	const works = [
		{
			href: 'https://75th.tohofes.jp',
			title: '第75回桐朋祭(桐朋祭2026)',
			screenShot: 'https://pic.atserver186.jp/img/atserver/portfolio/tohofes_75th.webp',
            ssalt: '第75回桐朋祭ウェブサイトのトップページのスクリーンショット',
            category: 'Webデザイン コーディング'
        }
	];
</script>

<svelte:head>
	<title>ポートフォリオ | ATSERVER</title>
	<meta name="description" content="ポートフォリオです。" />
	<meta name="category" content="portfolio" />
</svelte:head>

<main class="mx-auto max-w-4xl px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl">ポートフォリオ</h1>
	<hr class="main-hr mb-5" />
	<div class="flex">
		<img
			src="https://avatars.githubusercontent.com/u/227800912?v=4"
			alt="青木のプロフィール画像"
			class="h-15 w-15 rounded-full md:h-20 md:w-20"
		/>
		<p class="my-auto ml-4 text-4xl">青木</p>
	</div>
	<div class="mt-4 grid grid-cols-1 md:grid-cols-2">
		<div>
			<p class="text-xl">プロファイル</p>
			<ul class="list-inside list-disc pl-2 py-2">
				<li>test</li>
			</ul>
		</div>
		<div>
			<p class="text-xl">SNSリンク</p>
			<ul class="py-2">
				{#each socialLinks as link (link)}
					<li class="my-1 rounded-lg border border-gray-400 p-2 transition hover:bg-gray-300">
						<a href={link.href} title={link.label} class="flex" target="_blank">
							<i
								class={`${link.iconcat} ${link.icon} my-auto text-2xl text-black`}
								aria-hidden="true"
							></i>
							<p class="my-auto ml-2.5">{link.label}</p>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<div>
		<p class="text-xl">開発を担当したもの</p>
		<div class="grid md:grid-cols-3 grid-cols-2 mt-2 gap-3">
			{#each works as link (link)}
				<a href={link.href} class="rounded-lg border border-gray-400 p-2 transition hover:bg-gray-300" target="_blank">
					<div>
                        <img src={link.screenShot} class="rounded-sm" alt="{link.ssalt}"/>
                    </div>
					<div class="mt-1">
                        <div class="flex">
                            <p>{link.title}</p>
                            <i class="fa-solid fa-up-right-from-square md:my-auto ml-auto mt-auto"></i>
                        </div>
                        <div>
                            <span class="text-xs">担当:&nbsp;{link.category}</span>
                        </div>
                    </div>
				</a>
			{/each}
		</div>
	</div>
</main>
