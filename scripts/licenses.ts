import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';

const moduleId = 'virtual:package-licenses';
const resolvedModuleId = `\0${moduleId}`;

type Manifest = {
	name: string;
	version: string;
	license?: string | { type?: string };
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
	optionalDependencies?: Record<string, string>;
};

function findPackage(name: string, from: string): string | undefined {
	let directory = from;
	while (true) {
		const manifest = join(directory, 'node_modules', name, 'package.json');
		if (existsSync(manifest)) return realpathSync(manifest);
		const parent = dirname(directory);
		if (parent === directory) return undefined;
		directory = parent;
	}
}

function collectLicenses(root: string) {
	const rootManifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as Manifest;
	const visited = new Set<string>();
	const packages = new Map<string, { name: string; version: string; license: string }>();

	function visit(name: string, from: string, optional = false) {
		const path = findPackage(name, from);
		if (!path) {
			if (optional) return;
			throw new Error(
				`Package ${name} could not be found from ${from}. Install dependencies before building.`
			);
		}
		if (visited.has(path)) return;
		visited.add(path);
		const manifest = JSON.parse(readFileSync(path, 'utf8')) as Manifest;
		const license =
			typeof manifest.license === 'string' ? manifest.license : manifest.license?.type;
		packages.set(`${manifest.name}@${manifest.version}`, {
			name: manifest.name,
			version: manifest.version,
			license: license || '不明'
		});
		for (const dependency of Object.keys(manifest.dependencies ?? {})) {
			visit(dependency, dirname(path), dependency in (manifest.optionalDependencies ?? {}));
		}
		for (const dependency of Object.keys(manifest.optionalDependencies ?? {})) {
			visit(dependency, dirname(path), true);
		}
	}

	for (const dependency of Object.keys({
		...rootManifest.dependencies,
		...rootManifest.devDependencies
	})) {
		visit(dependency, root);
	}
	for (const dependency of Object.keys(rootManifest.optionalDependencies ?? {}))
		visit(dependency, root, true);
	return [...packages.values()].sort(
		(a, b) => a.name.localeCompare(b.name, 'en') || a.version.localeCompare(b.version, 'en')
	);
}

export function packageLicenses(): Plugin {
	return {
		name: 'package-licenses',
		resolveId(id) {
			if (id === moduleId) return resolvedModuleId;
		},
		load(id) {
			if (id === resolvedModuleId)
				return `export default ${JSON.stringify(collectLicenses(resolve('.')))};`;
		}
	};
}
