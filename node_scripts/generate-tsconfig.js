/**
 * Динамическая генерация файлов tsconfig.json
 * Обеспечивает использование правильного имени addon во всех путях
 */

const fs = require('fs-extra');
const path = require('path');
const { getAddonPaths } = require('./get-addon-name');

const paths = getAddonPaths();

/**
 * Генерация tsconfig.json для VScripts
 */
function generateVScriptsTsConfig() {
	const outputPath = path.join(paths.contentScripts, 'tsconfig.json');

	const config = {
		compilerOptions: {
			rootDir: ".",
			outDir: `../../../../game/${paths.addonName}/scripts/vscripts`,
			target: "esnext",
			lib: ["esnext"],
			types: ["@moddota/dota-lua-types"],
			moduleResolution: "node",
			experimentalDecorators: true,
			strictNullChecks: true,
			strictPropertyInitialization: false,
			incremental: true,
			skipLibCheck: true,
			strict: true,
		},
		tstl: {
			luaTarget: "JIT",
			sourceMapTraceback: true,
		},
		include: [
			".",
			"../../declarations"
		]
	};

	fs.ensureDirSync(path.dirname(outputPath));
	fs.writeJsonSync(outputPath, config, { spaces: '\t' });
	console.log(`✅ Generated VScripts tsconfig.json at ${outputPath}`);
}

/**
 * Генерация файла конфигурации _config.ts для VScripts
 * Предоставляет константы конфигурации на уровне проекта
 */
function generateVScriptsConfig() {
	const outputPath = path.join(paths.contentScripts, '_config.ts');

	const configContent = `/**
 * 🤖 Этот файл автоматически сгенерирован node_scripts/generate-tsconfig.js
 * ⚠️  Не редактируйте вручную - будет перезаписан при каждой сборке
 * 
 * Константы конфигурации проекта, читаются из package.json
 */

/**
 * Имя проекта (имя addon)
 * Читается из поля name в package.json
 */
export const ADDON_NAME = "${paths.addonName}";

/**
 * Префикс тегов отладки
 * Используется для отслеживания ошибок и системы логирования
 */
export const DEBUG_TAG_SERVER = "${paths.addonName}_debug";
export const DEBUG_TAG_CLIENT = "${paths.addonName}_client_debug";
export const DEBUG_TAG_PUI = "${paths.addonName}_pui_debug";

/**
 * Получение тега отладки в зависимости от текущего окружения
 */
export function GetDebugTag(): string {
	return IsServer() ? DEBUG_TAG_SERVER : DEBUG_TAG_CLIENT;
}
`;

	fs.ensureDirSync(path.dirname(outputPath));
	fs.writeFileSync(outputPath, configContent, 'utf-8');
	console.log(`✅ Generated VScripts _config.ts at ${outputPath}`);
}

/**
 * Генерация tsconfig.json для директории src
 */
function generateSrcTsConfig() {
	const outputPath = path.join(paths.root, 'src', 'tsconfig.json');

	const config = {
		include: [
			"**/*.ts",
			"**/*.tsx",
			`../content/${paths.addonName}/declarations`
		],
		compilerOptions: {
			rootDir: ".",
			sourceMap: false,
			noImplicitAny: true,
			experimentalDecorators: true,
			allowJs: true,
			removeComments: true,
			inlineSourceMap: true,
			moduleResolution: "Node",
			esModuleInterop: true,
			strict: true,
			target: "ESNext",
			types: ["@moddota/panorama-types"],
			lib: ["ESNext"],
			jsx: "preserve",
			jsxImportSource: "solid-js",
			plugins: [
				{
					name: "typescript-styled-plugin",
					lint: {
						validProperties: [
							"flow-children",
							"horizontal-align",
							"wash-color",
							"saturation",
							"brightness",
							"contrast",
							"tooltip-position"
						]
					}
				}
			]
		}
	};

	fs.ensureDirSync(path.dirname(outputPath));
	fs.writeJsonSync(outputPath, config, { spaces: '\t' });
	console.log(`✅ Generated src tsconfig.json at ${outputPath}`);
}

/**
 * Главная функция
 */
function main() {
	console.log(`📝 Generating configuration files for addon: ${paths.addonName}`);

	try {
		generateVScriptsTsConfig();
		generateVScriptsConfig();
		generateSrcTsConfig();
		console.log(`\n✨ All configuration files generated successfully!`);
	} catch (error) {
		console.error('❌ Error generating configuration files:', error);
		process.exit(1);
	}
}

// Если скрипт запущен напрямую
if (require.main === module) {
	main();
}

module.exports = {
	generateVScriptsTsConfig,
	generateVScriptsConfig,
	generateSrcTsConfig,
	main
};
