import color from 'cli-color';
import { copyFileSync, existsSync, mkdirSync } from 'fs';
import path from 'path';
import * as rollup from 'rollup';
import GetRollupWatchOptions from './build-rollup-config';
import { dirExists, fileColor, normalizedPath, Panorama, ReadAddonName, ReadPackage, Tooltip } from './utils';

// Импорт генератора tsconfig
const { generateSrcTsConfig } = require('../node_scripts/generate-tsconfig');

const rootPath = normalizedPath(path.join(__dirname, '../src'));

/**
 * Запуск компиляции Rollup
 */
async function StartRollup(): Promise<void> {
    const packageInfo = await ReadPackage();
    let options: rollup.RollupWatchOptions = GetRollupWatchOptions(rootPath, packageInfo);
    let watcher = rollup.watch(options);

    // Обработка ошибок
    watcher.on('event', async evt => {
        if (evt.code === 'ERROR') {
            const f = normalizedPath(evt.error.loc?.file || '').replace(
                rootPath + '/',
                ''
            );
            console.log(evt);
            console.log(
                Panorama +
                ' Build Error: ' +
                color.red(f) +
                ': ' +
                color.yellow(evt.error.loc?.line)
            );
            console.log(
                Panorama + ' Build Error: ' + color.red(evt.error.message)
            );
        }
    });

    let cacheLog = "🥇 First compilation complete";
    watcher.on('change', p => {
        if (p.includes("tooltips")) {
            cacheLog = Tooltip + ' ✒️  ' + fileColor(path.basename(p));
            console.log(Tooltip + " 👁️  change detected");
        } else {
            cacheLog = Panorama + ' ✒️  ' + fileColor(path.basename(p));
            console.log(Panorama + " 👁️  change detected");
        }
    });

    // Автоматическое копирование включено по умолчанию (можно отключить через AUTO_COPY=false)
    const AUTO_COPY = process.env.AUTO_COPY !== 'false';
    
    if (AUTO_COPY) {
        console.log('📦 Автоматическое копирование в Dota 2: ВКЛЮЧЕНО');
    } else {
        console.log('📦 Автоматическое копирование в Dota 2: ВЫКЛЮЧЕНО');
    }

    watcher.on("event", async (event) => {
        if (event.code == "END") {
            console.log(cacheLog);
            // Автоматическое копирование после сборки
            if (AUTO_COPY) {
                try {
                    const { copyToDota } = require('../node_scripts/copy-to-dota');
                    copyToDota();
                } catch (error) {
                    const errorMessage = error instanceof Error ? error.message : String(error);
                    console.warn('⚠️  Автоматическое копирование не удалось:', errorMessage);
                }
            }
        }
    });
}

function copySolidCore(addonName: string) {
    const source = path.join(__dirname, 'solid-core.js');
    const target = path.join(__dirname, `../content/${addonName}/panorama/scripts/custom_game/solid-core.js`);
    const dir = path.dirname(target);
    if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
    }
    copyFileSync(source, target);
    console.log('📁 solid-core.js скопирован в директорию кастомной игры');
}

/**
 * Точка входа задачи
 */
export default async function TaskPUI() {
    const addonName = await ReadAddonName();
    if (addonName) {
        if (await dirExists(`./content/${addonName}`)) {
            // Генерация src/tsconfig.json (убедиться, что конфигурация актуальна)
            try {
                generateSrcTsConfig();
            } catch (error) {
                console.error('❌ Не удалось сгенерировать src/tsconfig.json:', error);
            }

            copySolidCore(addonName);
            StartRollup();
        } else {
            console.error(`./content/${addonName} директория не существует, проверьте свойство name в package.json`);
        }
    } else {
        console.error('package.json не содержит правильное свойство name');
    }
}

TaskPUI();
