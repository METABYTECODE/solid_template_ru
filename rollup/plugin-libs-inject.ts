import path from "path";
import { Plugin } from 'rollup';


/**
 * Исправляет проблемы с CSS, которые не применяются в некоторых случаях
 * Исправляет проблему, когда перезагрузка JS приводит к удалению панелей, не созданных solidjs, внутри container
 */
export function fixLibs(): Plugin {
	return {
		name: 'compatible-panorama',

		// Перенаправляет исходные файлы на версии с исправленными багами
		resolveId(source, importer, options) {
			// Исправляет баг, когда дочерние элементы в For теряются после пересортировки
			if (source == "solid-js/universal") {
				return path.join(__dirname, "./inject_modules/universal.js");
			}
			// Обеспечивает правильное применение CSS
			// Исправляет проблему, когда перезагрузка JS приводит к удалению панелей, не созданных solidjs, внутри container
			// ...
			//   if (source == "solid-panorama-runtime") {
			//     return path.join(__dirname, "./inject_modules/runtime.js");
			//   }
		},

		// renderChunk(code, chunk, options) {
		//   // Обработка кода chunk
		//   console.log(chunk.name);

		//   if (chunk.name == "libs") {
		//     // Обработка кода libs.js
		//     const updatedCode = code.replace(
		//       /setTooltipText\(node, value\);/g,
		//       "setCustomTooltipText(node, value);"
		//     );
		//     return {
		//       code: updatedCode,
		//       map: null, // Если нужна поддержка source map, можно сгенерировать соответствующий map
		//     };
		//   }
		// },

		footer(chunk) {
			if (chunk.name == "libs") {
				return footer;
			}
			return '';
		},
	};
}

// Обеспечивает полное отображение информации об ошибках
const footer = `function handleError(err, owner = Owner) {
  let msg = err.stack ?? err;
  GameEvents.SendEventClientSide("pui_error_msg", {error: msg});
  throw err;
}`;