import { promises } from 'fs';

// Переопределение метода promises.writeFile в Node.js. Основная цель - перед записью файла проверить, совпадает ли содержимое с данными для записи. Если совпадает, запись не выполняется, что избегает ненужных операций записи и повышает производительность.
const w = promises.writeFile;
const r = promises.readFile;
const ww: typeof w = async function (file, data, options): Promise<void> {
    if (typeof data == "string" && data.startsWith("/*forceFresh*/")) {
        await w(file, data.slice("/*forceFresh*/".length), options);
        return;
    }
    try {
        const content = await r(file, options);
        if (typeof content === 'string') {
            if (content === data) {
                return;
            }
        } else if (Buffer.isBuffer(content)) {
            if (
                content.equals(
                    Buffer.isBuffer(data) ? data : Buffer.from(data as string)
                )
            ) {
                return;
            }
        }
    } catch (err) { }
    await w(file, data, options);
};
promises.writeFile = ww;
