# Dota 2 Кастомная игра с Solid-JS Panorama UI

Шаблон для разработки кастомной игры Dota 2 с использованием Solid-JS для Panorama UI и TypeScript для VScripts.

## 📋 Содержание

- [Установка](#установка)
- [Быстрый старт](#быстрый-старт)
- [Структура проекта](#структура-проекта)
- [Команды сборки](#команды-сборки)
- [Разработка](#разработка)
- [Важные особенности](#важные-особенности)
- [Документация](#документация)

---

## 🚀 Установка

### Требования

- Node.js 18+ 
- Dota 2 (установлен через Steam)
- Dota 2 Tools (устанавливается через Steam)

### Шаги установки

1. **Установите зависимости:**
```bash
npm install
```

2. **Скопируйте папки в Dota 2 (только один раз при первой установке):**
   - `game/solid_template` → `C:\Program Files (x86)\Steam\steamapps\common\dota 2 beta\game\dota_addons\solid_template`
   - `content/solid_template` → `C:\Program Files (x86)\Steam\steamapps\common\dota 2 beta\content\dota_addons\solid_template`

   ⚠️ **Важно:** При копировании `content/solid_template` исключите папку `scripts/vscripts/` (она содержит исходники TypeScript, а не скомпилированные файлы).

   💡 **Автоматическое копирование:** После первой установки все изменения будут автоматически копироваться в Dota 2 при использовании `npm run dev:solid` и `npm run dev:vscripts` (см. раздел [Автоматическое копирование](#автоматическое-копирование)).

3. **Сгенерируйте конфигурационные файлы:**
```bash
npm run generate:config
```

---

## ⚡ Быстрый старт

### Запуск в режиме разработки

**Самый простой способ (рекомендуется):**

Просто запустите скрипт, который откроет два терминала автоматически:

**Windows (CMD):**
```bash
dev-start.bat
```

**Windows (PowerShell):**
```powershell
.\dev-start.ps1
```

**Или вручную откройте два терминала:**

**Терминал 1 - Panorama UI:**
```bash
npm run dev:solid
```
Компилирует и отслеживает изменения в `src/ui/` → `content/solid_template/panorama/`
- ✅ **Автоматически копирует** изменения в Dota 2 после каждой сборки

**Терминал 2 - VScripts:**
```bash
npm run dev:vscripts
```
Компилирует TypeScript в Lua: `content/solid_template/scripts/vscripts/` → `game/solid_template/scripts/vscripts/`
- ✅ **Автоматически копирует** изменения в Dota 2 при изменении Lua файлов

### Тестирование в Dota 2

1. Запустите Dota 2 Tools
2. Выберите вашу кастомку из списка
3. Нажмите "Launch" для запуска

---

## 📂 Структура проекта

```
solid_template-main/
├── src/                              # Исходники Panorama UI
│   ├── ui/                           # UI компоненты
│   │   ├── hud_main/                 # Главный HUD
│   │   ├── hud_menu_bar/             # Панель меню
│   │   └── hud_demo/                 # Демо панель
│   ├── components/                   # Переиспользуемые компоненты
│   │   └── EOMDesign/                # UI библиотека
│   ├── polyfill/                     # Полифиллы
│   ├── manifest_scripts/             # Скрипты для манифеста
│   └── declarations/                 # TypeScript определения
│
├── content/solid_template/           # Исходники + скомпилированный UI
│   ├── panorama/                     # Скомпилированный UI (автоматически)
│   │   ├── layout/                   # XML файлы
│   │   ├── scripts/                   # JavaScript файлы
│   │   └── styles/                    # CSS файлы
│   ├── scripts/vscripts/              # Исходники VScripts (TypeScript)
│   │   ├── addon_game_mode.ts        # Серверная логика
│   │   ├── addon_game_mode_client.ts # Клиентская логика
│   │   └── framework/                 # Готовые системы
│   └── declarations/                 # Типы для VScripts
│
├── game/solid_template/              # Скомпилированные файлы
│   ├── scripts/vscripts/             # Скомпилированные Lua (автоматически)
│   ├── scripts/npc/                  # Герои, предметы, способности
│   └── resource/                     # Локализация
│
└── node_scripts/                      # Скрипты сборки
```

---

## 🛠️ Команды сборки

### Основные команды

| Команда | Описание |
|--------|----------|
| `npm run generate:config` | Генерирует `tsconfig.json` файлы |
| `npm run dev:solid` | Следит за изменениями и пересобирает Panorama UI |
| `npm run dev:vscripts` | Следит за изменениями и компилирует VScripts в Lua |
| `npm run dev:vscripts:basic` | Базовый watch режим для VScripts (без автоочистки) |
| `npm run encrypt:vscripts` | Шифрует Lua файлы (AES) |
| `npm run clean:images` | Удаляет неиспользуемые изображения |
| `npm run copy:dota` | Вручную скопировать файлы в Dota 2 |

### Генерация конфигурации

```bash
npm run generate:config
```

Генерирует:
- `src/tsconfig.json` - конфигурация для Panorama UI
- `content/solid_template/scripts/vscripts/tsconfig.json` - конфигурация для VScripts
- `content/solid_template/scripts/vscripts/_config.ts` - константы проекта

⚠️ **Важно:** Эти файлы автоматически генерируются. Не редактируйте их вручную!

---

## 💻 Разработка

### Редактирование Panorama UI

**Редактируйте файлы в:**
- `src/ui/` - ваши UI компоненты
- `src/components/` - переиспользуемые компоненты

**Результат компиляции:**
- `content/solid_template/panorama/` (генерируется автоматически)

### Редактирование VScripts

**Редактируйте файлы в:**
- `content/solid_template/scripts/vscripts/`
  - `addon_game_mode.ts` - серверная логика
  - `addon_game_mode_client.ts` - клиентская логика
  - `abilities/` - способности
  - `modifiers/` - модификаторы
  - `framework/` - готовые системы

**Результат компиляции:**
- `game/solid_template/scripts/vscripts/*.lua` (генерируется автоматически)

### Добавление нового UI компонента

1. Добавьте имя компонента в `package.json` → `panorama` → соответствующий тип (Hud/Tooltip/ContextMenu)
2. Создайте файлы:
   - `src/ui/{type}/{name}/{name}.tsx` - компонент
   - `src/ui/{type}/{name}/{name}.less` - стили
3. XML файл будет автоматически сгенерирован (или создайте вручную)

### Использование конфигурации проекта в VScripts

Вместо хардкода используйте `_config.ts`:

```typescript
// ❌ Плохо - хардкод
const tag = IsServer() ? "solid_template_debug" : "solid_template_client_debug";

// ✅ Хорошо - используйте конфиг
import { GetDebugTag } from "../_config";
const tag = GetDebugTag();
```

Доступные константы:
- `ADDON_NAME` - имя проекта
- `DEBUG_TAG_SERVER` - тег для сервера
- `DEBUG_TAG_CLIENT` - тег для клиента
- `DEBUG_TAG_PUI` - тег для Panorama UI
- `GetDebugTag()` - функция, возвращающая правильный тег

---

## ⚠️ Важные особенности

### Динамическая система путей

Все пути генерируются из `package.json` → `name`. Чтобы переименовать проект:
1. Измените `name` в `package.json`
2. Запустите любую команду сборки
3. Все пути обновятся автоматически!

### Panorama CSS ограничения

⚠️ **Dota 2 Panorama НЕ поддерживает CSS сокращения!**

Используйте полные свойства:

```less
// ❌ Неправильно
transition: all 0.3s ease;
animation: spin 1s linear infinite;
background: url("...") no-repeat;

// ✅ Правильно
transition-property: all;
transition-duration: 0.3s;
transition-timing-function: ease;

animation-name: spin;
animation-duration: 1s;
animation-timing-function: linear;
animation-iteration-count: infinite;

background-image: url("...");
background-repeat: no-repeat;
```

**Свойства, которые нужно развернуть:**
- `transition` → `transition-property`, `transition-duration`, `transition-timing-function`
- `animation` → `animation-name`, `animation-duration`, `animation-timing-function`, и т.д.
- `background` → `background-image`, `background-size`, `background-repeat`, и т.д.
- `border` → `border-width`, `border-style`, `border-color`
- `font` → `font-size`, `font-weight`, `font-family`, и т.д.

### Автоматически генерируемые файлы

Эти файлы **не редактируются вручную:**
- `src/tsconfig.json`
- `content/solid_template/scripts/vscripts/tsconfig.json`
- `content/solid_template/scripts/vscripts/_config.ts`

Они перезаписываются при каждой сборке. Для изменения конфигурации редактируйте `node_scripts/generate-tsconfig.js`.

### Архитектура сборки

**Panorama UI:**
```
Solid-JS/TSX → Babel → Rollup → Panorama JS/XML/CSS
```

**VScripts:**
```
TypeScript → TypeScript-to-Lua (TSTL) → Lua → (опционально) AES шифрование
```

---

## 🔄 Автоматическое копирование

Проект поддерживает автоматическое копирование файлов в Dota 2 при разработке. Это означает, что вам **не нужно вручную копировать** папки после каждого изменения!

### Как это работает

1. **Panorama UI (`npm run dev:solid`):**
   - После каждой успешной сборки автоматически копирует файлы из `content/solid_template/panorama/` в Dota 2
   - Исключает папку `scripts/vscripts/` (исходники TypeScript)

2. **VScripts (`npm run dev:vscripts`):**
   - Отслеживает изменения в скомпилированных `.lua` файлах
   - Автоматически копирует все изменения в Dota 2 с задержкой 500ms (дебаунс)

### Настройка

**Путь к Dota 2:**
По умолчанию используется стандартный путь Steam:
```
C:\Program Files (x86)\Steam\steamapps\common\dota 2 beta
```

Если Dota 2 установлена в другом месте, установите переменную окружения:
```bash
# Windows PowerShell
$env:DOTA2_PATH="D:\Games\Steam\steamapps\common\dota 2 beta"

# Windows CMD
set DOTA2_PATH=D:\Games\Steam\steamapps\common\dota 2 beta

# Linux/Mac
export DOTA2_PATH="/path/to/dota2"
```

**Отключение автоматического копирования:**
Если нужно отключить автоматическое копирование:
```bash
# Windows PowerShell
$env:AUTO_COPY="false"

# Windows CMD
set AUTO_COPY=false

# Linux/Mac
export AUTO_COPY=false
```

Или запустите команды с флагом:
```bash
AUTO_COPY=false npm run dev:solid
AUTO_COPY=false npm run dev:vscripts
```

**Ручное копирование:**
Если нужно скопировать файлы вручную:
```bash
npm run copy:dota
```

### Первоначальная установка

⚠️ **Важно:** При первой установке проекта нужно **один раз** скопировать папки вручную (см. раздел [Установка](#установка)). После этого все изменения будут копироваться автоматически.

---

## 📚 Документация

Дополнительная документация находится в папке `docs/`:

- `DYNAMIC_PATHS.md` - Система динамических путей
- `VSCRIPTS_CONFIG.md` - Использование `_config.ts`
- `PANORAMA_CSS_GUIDE.md` - Руководство по CSS/LESS для Panorama
- `NETTABLE_GUIDE.md` - Работа с Custom Net Tables
- `Dota 2 自定义通信指南.md` - Коммуникация между UI и VScripts

---

## 🔧 Решение проблем

### Ошибка: "Could not resolve lua source files for require path '../_config'"

**Решение:** Запустите `npm run generate:config` для генерации `_config.ts`

### Изменения в UI не отображаются

1. Убедитесь, что `npm run dev:solid` запущен (автоматическое копирование должно работать)
2. Если автоматическое копирование не работает, выполните `npm run copy:dota` вручную
3. Очистите кэш Panorama: `%LOCALAPPDATA%\dota 2 beta\game\dota\panorama\cache`
4. Перезапустите Dota 2

### Ошибки компиляции TypeScript

1. Проверьте, что `tsconfig.json` файлы сгенерированы: `npm run generate:config`
2. Убедитесь, что `package.json` → `name` соответствует структуре папок
3. Проверьте пути в ошибках компиляции

### Компонент не отображается

1. Убедитесь, что компонент добавлен в `package.json` → `panorama`
2. Проверьте, что файлы `.tsx`, `.less` существуют
3. Убедитесь, что `render()` вызывается на верхнем уровне компонента
4. Проверьте консоль на наличие ошибок сборки

---

## 📝 Лицензия

Этот шаблон предоставляется как есть для разработки кастомных игр Dota 2.

---

## 💡 Полезные ссылки

- [Dota 2 Modding Wiki](https://developer.valvesoftware.com/wiki/Dota_2_Workshop_Tools)
- [Solid.js Documentation](https://www.solidjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
