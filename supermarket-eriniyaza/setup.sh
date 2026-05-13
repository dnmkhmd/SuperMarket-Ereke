#!/bin/bash

# Скрипт для настройки окружения разработки (Next.js)
# Автор: Antigravity AI

echo "🚀 Начинаем проверку и установку необходимых инструментов..."

# Функция для проверки наличия команды
check_cmd() {
    if command -v "$1" >/dev/null 2>&1; then
        echo "✅ $1 уже установлен."
        return 0
    else
        echo "❌ $1 не найден."
        return 1
    fi
}

# 1. Проверка Homebrew (основной менеджер пакетов для macOS)
if ! check_cmd "brew"; then
    echo "📦 Установка Homebrew..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

# 2. Проверка Node.js
if ! check_cmd "node"; then
    echo "🟢 Установка Node.js через Homebrew..."
    brew install node
fi

# 3. Проверка Git
if ! check_cmd "git"; then
    echo "🔧 Установка Git через Homebrew..."
    brew install git
fi

# 4. Проверка npm (устанавливается вместе с Node.js)
if ! check_cmd "npm"; then
    echo "⚠️ npm не найден, пробуем переустановить node..."
    brew install node
fi

echo "-----------------------------------"
echo "📦 Установка зависимостей проекта..."
if [ -f "package.json" ]; then
    npm install
    echo "✅ Зависимости успешно установлены."
else
    echo "❌ Файл package.json не найден в текущей директории."
fi

echo "-----------------------------------"
echo "🎉 Настройка завершена!"
echo "Для запуска проекта используйте команду: npm run dev"
