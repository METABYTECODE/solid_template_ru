import * as fs from "fs";
import { existsSync } from "fs-extra";
import { basename, extname, join } from "path";
import { Plugin } from "rollup";
import { writeFileCache } from "./utils";

// Генерация XML файлов
export function GenerateXML(options: {
	inputFiles: string[];
	rootPath: string;
	dir: string;
	resolvePath?: (path: string) => string | undefined;
	resolveFilename?: (filename: string) => string | undefined;
}): Plugin {
	return {
		name: 'plugin-xml',
		async buildStart() {
			for (const file of options.inputFiles) {
				const xmlFile = file.replace(/\.tsx?$/, '.xml');
				if (existsSync(xmlFile)) {
					this.addWatchFile(xmlFile);
				}
			}
		},
		async writeBundle() {
			for (const path of options.inputFiles) {
				const sourcePath = path.replace(/\.tsx?$/, '.xml');
				if (!existsSync(sourcePath)) {
					continue;
				}

				let outFilename = basename(path, extname(path));
				if (options.resolveFilename) {
					outFilename = options.resolveFilename(outFilename) ?? outFilename;
				}
				let outPath = join(
					options.dir,
					outFilename + '.xml'
				);
				if (options.resolvePath) {
					outPath = options.resolvePath(outPath) ?? outPath;
				}

				let sourceContent = fs.readFileSync(sourcePath, "utf-8");
				// css
				if (!sourceContent.includes(`<include src="file://{resources}/styles/custom_game/${outFilename}`) && existsSync(path.replace(/\.tsx?$/, '.less'))) {
					sourceContent = sourceContent.replace('</styles>', `\t<include src="file://{resources}/styles/custom_game/${outFilename}.css" />\n\t</styles>`);
				}


				// JS не может обработать соответствующий путь, поэтому сохраняется в том же каталоге
				// JS
				if (!sourceContent.includes(`<include src="file://{resources}/scripts/custom_game/${basename(outFilename)}`)) {
					sourceContent = sourceContent.replace('<scripts>', `<scripts>\n\t\t<include src="file://{resources}/scripts/custom_game/${basename(outFilename)}.js" />`);
				}
				// Автоматическое добавление common.js и polyfill.js
				// if (!sourceContent.includes('<include src="file://{resources}/scripts/custom_game/libs.js" />')) {
				// 	sourceContent = sourceContent.replace('<scripts>', '<scripts>\n\t\t<include src="file://{resources}/scripts/custom_game/libs.js" />');
				// }

				if (!sourceContent.includes('<include src="s2r://panorama/scripts/sequence_actions.vts_c" />')) {
					sourceContent = sourceContent.replace('<scripts>', '<scripts>\n\t\t<include src="s2r://panorama/scripts/sequence_actions.vts_c" />');
				}
				// Автоматическое добавление common.js и polyfill.js
				if (!sourceContent.includes('<include src="file://{resources}/scripts/custom_game/panorama-polyfill.js" />')) {
					sourceContent = sourceContent.replace('<scripts>', '<scripts>\n\t\t<include src="file://{resources}/scripts/custom_game/panorama-polyfill.js" />');
				}

				// Особый случай для loading screen
				if (outFilename == "custom_loading_screen") {
					// Автоматическое добавление common.js и polyfill.js
					if (!sourceContent.includes('<include src="file://{resources}/scripts/custom_game/solid-core.js" />')) {
						sourceContent = sourceContent.replace('<scripts>', '<scripts>\n\t\t<include src="file://{resources}/scripts/custom_game/solid-core.js" />');
					}
				}
				// if (!sourceContent.includes('<include src="file://{resources}/scripts/custom_game/common.js" />')) {
				// 	sourceContent = sourceContent.replace('<scripts>', '<scripts>\n\t\t<include src="file://{resources}/scripts/custom_game/common.js" />');
				// }
				writeFileCache(outPath, sourceContent);
			}
		}
	};
}