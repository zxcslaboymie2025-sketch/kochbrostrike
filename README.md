# Block Strike Lite — как получить установщик

Файлы собираются в облаке GitHub бесплатно, ничего ставить не нужно.

1. Создай аккаунт на github.com и новый репозиторий (New repository).
2. Загрузи туда все файлы этой папки (Add file → Upload files): package.json, main.js, capacitor.config.json, .gitignore и папку www.
3. Папку .github/workflows/build.yml создай вручную: Add file → Create new file, имя `.github/workflows/build.yml`, вставь текст из этого файла.
4. Открой вкладку Actions — сборка запустится сама (3–10 минут).
5. Когда загорится зелёная галочка, открой её и внизу в Artifacts скачай:
   - Windows-installer — установщик BlockStrike-Setup.exe для ПК
   - Android-apk — файл .apk для телефона (разреши установку из неизвестных источников)

Если сборка покраснела, пришли мне текст ошибки из Actions — я поправлю.
