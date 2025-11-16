const chokidar = require('chokidar');
const path = require('path');
const fs = require('fs-extra');
const { spawn } = require('child_process');
const { getAddonPaths } = require('./get-addon-name');
const { generateVScriptsTsConfig } = require('./generate-tsconfig');
const { copyToDota } = require('./copy-to-dota');

const paths = getAddonPaths();
const ROOT_DIR = paths.root;
const SOURCE_DIR = paths.contentScripts;
const OUTPUT_DIR = paths.gameScripts;

// Автоматическое копирование включено по умолчанию (можно отключить через AUTO_COPY=false)
const AUTO_COPY = process.env.AUTO_COPY !== 'false';

console.log('🔍 Starting TSTL watch with auto-cleanup...');
if (AUTO_COPY) {
	console.log('📦 Автоматическое копирование в Dota 2: ВКЛЮЧЕНО');
} else {
	console.log('📦 Автоматическое копирование в Dota 2: ВЫКЛЮЧЕНО');
}

// Сначала генерируем tsconfig.json (убедиться, что конфигурация актуальна)
try {
	generateVScriptsTsConfig();
} catch (error) {
	console.error('❌ Failed to generate tsconfig.json:', error);
	process.exit(1);
}

console.log(`📂 Source: ${SOURCE_DIR}`);
console.log(`📂 Output: ${OUTPUT_DIR}`);

// Запуск процесса TSTL в режиме watch (запускается в директории исходников, автоматически читает tsconfig.json)
const tstlProcess = spawn('tstl', ['--watch'], {
	stdio: 'inherit',
	shell: true,
	cwd: SOURCE_DIR
});

tstlProcess.on('error', (error) => {
	console.error('❌ Failed to start TSTL:', error);
	process.exit(1);
});

// Отслеживание удаления исходных файлов
const watcher = chokidar.watch('**/*.ts', {
	cwd: SOURCE_DIR,
	ignored: ['node_modules/**', '*.d.ts'],
	persistent: true,
	ignoreInitial: true
});

/**
 * Преобразование пути TypeScript файла в соответствующий путь Lua файла
 */
function getLuaPathFromTsPath(tsPath) {
	const relativePath = path.relative(SOURCE_DIR, tsPath);
	const luaRelativePath = relativePath.replace(/\.tsx?$/, '.lua');
	return path.join(OUTPUT_DIR, luaRelativePath);
}

watcher.on('unlink', (filePath) => {
	const fullPath = path.join(SOURCE_DIR, filePath);
	const luaPath = getLuaPathFromTsPath(fullPath);

	if (fs.existsSync(luaPath)) {
		try {
			fs.unlinkSync(luaPath);
			console.log(`🗑️  Deleted: ${path.relative(OUTPUT_DIR, luaPath)}`);

			// Также удаляем соответствующий .lua.map файл (если существует)
			const luaMapPath = luaPath + '.map';
			if (fs.existsSync(luaMapPath)) {
				fs.unlinkSync(luaMapPath);
				console.log(`🗑️  Deleted: ${path.relative(OUTPUT_DIR, luaMapPath)}`);
			}
		} catch (error) {
			console.error(`❌ Failed to delete ${luaPath}:`, error.message);
		}
	}
});

watcher.on('error', (error) => {
	console.error('❌ Watcher error:', error);
});

let luaWatcher = null;

watcher.on('ready', () => {
	console.log('👁️  Watching for file deletions...');
});

// Отслеживание изменений в скомпилированных Lua файлах для автоматического копирования
if (AUTO_COPY) {
	luaWatcher = chokidar.watch('**/*.lua', {
		cwd: OUTPUT_DIR,
		persistent: true,
		ignoreInitial: false,
		ignored: ['node_modules/**']
	});

	// Копируем сразу при изменении файлов
	luaWatcher.on('change', (filePath) => {
		try {
			copyToDota();
		} catch (error) {
			console.warn('⚠️  Автоматическое копирование не удалось:', error.message);
		}
	});

	luaWatcher.on('add', (filePath) => {
		try {
			copyToDota();
		} catch (error) {
			console.warn('⚠️  Автоматическое копирование не удалось:', error.message);
		}
	});

	luaWatcher.on('ready', () => {
		console.log('👁️  Отслеживание изменений Lua файлов для авто-копирования...');
		// Первоначальное копирование
		try {
			copyToDota();
		} catch (error) {
			console.warn('⚠️  Автоматическое копирование не удалось:', error.message);
		}
	});
}

// Корректное завершение
process.on('SIGINT', () => {
	console.log('\n⏹️  Stopping watch...');
	watcher.close();
	if (luaWatcher) {
		luaWatcher.close();
	}
	tstlProcess.kill();
	process.exit(0);
});

process.on('SIGTERM', () => {
	watcher.close();
	if (luaWatcher) {
		luaWatcher.close();
	}
	tstlProcess.kill();
	process.exit(0);
});
