const fs = require('fs');
const readline = require('readline');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const packageJson = require(path.join(ROOT_DIR, 'package.json'));
const addonName = packageJson.name || 'addon';
const folderPath = path.join(ROOT_DIR, 'game', addonName, 'resource');
const schineseFile = path.join(folderPath, 'addon_schinese.txt');
const backupFile = path.join(folderPath, 'addon_schinese_backup.txt');
const englishFile = path.join(folderPath, 'addon_english.txt');
const russianFile = path.join(folderPath, 'addon_russian.txt');

// Резервное копирование файла
fs.copyFileSync(schineseFile, backupFile);
console.log('Файл addon_schinese.txt скопирован в addon_schinese_backup.txt');

// Создание интерфейса чтения
const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
});

// Запрос пользователю выбрать файл для перезаписи
rl.question('Выберите файл для перезаписи addon_schinese.txt (1: addon_english.txt, 2: addon_russian.txt): ', (answer) => {
	let sourceFile;
	if (answer === '1') {
		sourceFile = englishFile;
	} else if (answer === '2') {
		sourceFile = russianFile;
	} else {
		console.log('Неверный выбор');
		rl.close();
		return;
	}

	// Перезапись файла
	fs.copyFileSync(sourceFile, schineseFile);
	console.log(`Файл ${path.basename(sourceFile)} скопирован в addon_schinese.txt`);

	// Ожидание нажатия Enter пользователем
	rl.question('Нажмите Enter для восстановления исходного файла...', () => {
		// Восстановление резервной копии
		fs.copyFileSync(backupFile, schineseFile);
		console.log('Исходный файл addon_schinese.txt восстановлен');
		// Удаление резервной копии
		fs.unlinkSync(backupFile);
		console.log('Резервная копия addon_schinese_backup.txt удалена');
		rl.close();
	});
});

