declare module 'virtual:package-licenses' {
	const packages: { name: string; version: string; license: string }[];
	export default packages;
}
