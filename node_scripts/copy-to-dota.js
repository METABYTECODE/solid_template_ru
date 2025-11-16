/**
 * Скрипт автоматического копирования файлов в папку Dota 2
 * Копирует скомпилированные файлы из content/ и game/ в dota_addons/
 */

const fs = require('fs-extra');
const path = require('path');
const { getAddonPaths } = require('./get-addon-name');

// Путь к Dota 2 (можно переопределить через переменную окружения)
// По умолчанию: C:\Program Files (x86)\Steam\steamapps\common\dota 2 beta
const DOTA2_PATH = process.env.DOTA2_PATH || 'C:\\Program Files (x86)\\Steam\\steamapps\\common\\dota 2 beta';

/**
 * Проверка существования директории Dota 2
 */
function checkDota2Path() {
	if (!fs.existsSync(DOTA2_PATH)) {
		throw new Error(
			`❌ Путь к Dota 2 не найден: ${DOTA2_PATH}\n` +
			`Установите переменную окружения DOTA2_PATH или проверьте путь установки Dota 2`
		);
	}

	const gamePath = path.join(DOTA2_PATH, 'game', 'dota_addons');
	const contentPath = path.join(DOTA2_PATH, 'content', 'dota_addons');

	if (!fs.existsSync(gamePath)) {
		throw new Error(`❌ Директория не найдена: ${gamePath}`);
	}

	if (!fs.existsSync(contentPath)) {
		throw new Error(`❌ Директория не найдена: ${contentPath}`);
	}

	return { gamePath, contentPath };
}

/**
 * Копирование файлов с фильтрацией
 * @param {string} source - исходная директория
 * @param {string} dest - целевая директория
 * @param {Function} filter - функция фильтрации (возвращает true для файлов, которые нужно скопировать)
 */
function copyWithFilter(source, dest, filter = () => true) {
	if (!fs.existsSync(source)) {
		console.warn(`⚠️  Исходная директория не существует: ${source}`);
		return;
	}

	// Создаем целевую директорию, если её нет
	fs.ensureDirSync(dest);

	// Копируем файлы и директории
	const items = fs.readdirSync(source);

	for (const item of items) {
		const sourcePath = path.join(source, item);
		const destPath = path.join(dest, item);
		const stat = fs.statSync(sourcePath);

		if (stat.isDirectory()) {
			// Рекурсивно копируем директории
			if (filter(sourcePath)) {
				copyWithFilter(sourcePath, destPath, filter);
			}
		} else {
			// Копируем файлы
			if (filter(sourcePath)) {
				fs.copySync(sourcePath, destPath, { overwrite: true });
			}
		}
	}
}

/**
 * Основная функция копирования
 */
function copyToDota() {
	try {
		const paths = getAddonPaths();
		const { gamePath, contentPath } = checkDota2Path();

		const targetGamePath = path.join(gamePath, paths.addonName);
		const targetContentPath = path.join(contentPath, paths.addonName);

		console.log('📦 Копирую файлы в Dota 2...');

		// Копируем game/ (все файлы)
		if (fs.existsSync(paths.gameRoot)) {
			fs.copySync(paths.gameRoot, targetGamePath, { overwrite: true });
		}

		// Копируем content/ (исключая scripts/vscripts/)
		if (fs.existsSync(paths.contentRoot)) {
			const vscriptsPath = path.normalize(paths.contentScripts).toLowerCase();
			copyWithFilter(
				paths.contentRoot,
				targetContentPath,
				(filePath) => {
					const normalizedPath = path.normalize(filePath).toLowerCase();
					return !(normalizedPath === vscriptsPath || normalizedPath.startsWith(vscriptsPath + path.sep.toLowerCase()));
				}
			);
		}

		console.log('✅ Готово!');
	} catch (error) {
		console.error('❌ Ошибка при копировании:', error.message);
		throw error;
	}
}

module.exports = {
	copyToDota,
};

// Если скрипт запущен напрямую
if (require.main === module) {
	copyToDota();
}

