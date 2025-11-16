import { Plugin } from "rollup";

/** Вместе с build-write-file.ts обеспечивает перекомпиляцию связанных js файлов при сохранении tsx файла */
export function SaveFresh(): Plugin {
	let lastChangedTsx = "";

	return {
		name: 'plugin-save-fresh',

		async watchChange(id, change) {
			if (id.endsWith(".tsx") && change.event == "update") {
				lastChangedTsx = id;
			}
		},

		async renderChunk(code, chunk, options) {
			if (chunk.fileName.endsWith(".js")) {
				if (chunk.facadeModuleId == lastChangedTsx || (chunk.moduleIds.includes(lastChangedTsx))) {
					return "/*forceFresh*/" + code;
				}
			}
		},

		async writeBundle(_options, bundle) {
			lastChangedTsx = "";
		},
	};
}