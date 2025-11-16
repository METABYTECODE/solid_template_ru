/**
 * Утилита: чтение имени addon из package.json
 * Используется во всех скриптах, требующих динамической конфигурации путей
 */

const fs = require('fs');
const path = require('path');

/**
 * Чтение поля name из package.json
 * @returns {string} имя addon
 */
function getAddonName() {
	const packageJsonPath = path.join(__dirname, '..', 'package.json');
	try {
		const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
		const addonName = packageJson.name;
		if (!addonName) {
			throw new Error('В package.json отсутствует поле name');
		}
		return addonName;
	} catch (error) {
		console.error('Не удалось прочитать package.json:', error.message);
		process.exit(1);
	}
}

/**
 * Получение часто используемых путей
 * @returns {Object} объект, содержащий часто используемые пути
 */
function getAddonPaths() {
	const ROOT_DIR = path.join(__dirname, '..');
	const addonName = getAddonName();

	return {
		addonName,
		root: ROOT_DIR,
		// Пути к директории Content
		contentRoot: path.join(ROOT_DIR, 'content', addonName),
		contentScripts: path.join(ROOT_DIR, 'content', addonName, 'scripts', 'vscripts'),
		contentPanorama: path.join(ROOT_DIR, 'content', addonName, 'panorama'),
		contentImages: path.join(ROOT_DIR, 'content', addonName, 'panorama', 'images', 'custom_game'),
		contentDeclarations: path.join(ROOT_DIR, 'content', addonName, 'declarations'),
		// Пути к директории Game
		gameRoot: path.join(ROOT_DIR, 'game', addonName),
		gameScripts: path.join(ROOT_DIR, 'game', addonName, 'scripts', 'vscripts'),
		gameNpc: path.join(ROOT_DIR, 'game', addonName, 'scripts', 'npc'),
		gameImages: path.join(ROOT_DIR, 'game', addonName, 'panorama', 'images', 'custom_game'),
		// Путь к tsconfig
		vscriptsTsConfig: path.join(ROOT_DIR, 'content', addonName, 'scripts', 'vscripts', 'tsconfig.json'),
	};
}

module.exports = {
	getAddonName,
	getAddonPaths,
};
