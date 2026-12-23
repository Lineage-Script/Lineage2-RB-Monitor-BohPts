# YURA RB Monitor — v1.21.1 upgrade

[Download the standalone upgrader (.exe)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/raw/refs/heads/main/downloads/YuraRB_Upgrade_v1.21.1.exe) · [Source code](./YuraUpgrade.cs)

SHA-256: `7B5ADD8613C95F62C86049180C8E3BF4B7BDA54A77DD3A0E367BC3D8A18AC76E` (16,384 bytes). The upgrader is unsigned. Use the official download only; do not disable Windows security. If your security policy blocks it, use the ZIP installation method below instead.

## 🇺🇦 Українською
1. Закрий YURA RB Monitor та лаунчер. Гру/OBS закривати не потрібно.
2. Завантаж інсталятор і запусти його. Вибери папку, де є YuraRB_Launcher.exe та l2monitor.exe, і підтвердь оновлення.
3. Інсталятор завантажить офіційний ZIP (278 МБ), перевірить SHA-256 і файли, перенесе налаштування та збереже стару папку як BACKUP. Після завершення запропонує відкрити v1.21.1.
4. Якщо не можеш встановити, завантаж [офіційний ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) та розпакуй в **нову** папку. Стару папку не видаляй; налаштування можна відновити в новому лаунчері. Не копіюй поверх нової версії весь старий config.json, бо він містить стару версію.
   
Примусове оновлення вимкнено. Старий вбудований оновлювач v1.20 може аварійно закриватися. Окремий інсталятор перевірено на ізольованій копії оригінальних бінарних файлів v1.20 із тестовими налаштуваннями. Інші версії та інші ПК ще не перевірені.

## 🇷🇺 По-русски
1. Закрой YURA RB Monitor и лаунчер. Игру и OBS закрывать не нужно.
2. Скачай установщик, запусти его, выбери папку старого клиента с YuraRB_Launcher.exe и l2monitor.exe, подтверди.
3. Установщик скачает официальный ZIP (278 МБ), проверит контрольную сумму и файлы, перенесёт настройки и сохранит полную копию старой папки BACKUP. После установки предложит открыть v1.21.1.
4. Если установка недоступна, распакуй [официальный ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) в **новую** папку, не удаляй старую и заново настрой новый лаунчер. Не заменяй его config.json старым целиком.

Обновление необязательное. Старый встроенный обновлятор v1.20 может аварийно закрываться. Отдельный установщик проверен на изолированной копии оригинальных бинарных файлов v1.20 с тестовыми настройками; другие версии и ПК ещё не проверены.

## 🇬🇧 English
1. Close YURA Launcher and Monitor (no need to close game or OBS).
2. Download the upgrader, run it, choose the existing folder containing YuraRB_Launcher.exe and l2monitor.exe, confirm.
3. It downloads the official 278 MB ZIP, verifies the package and bundled files, merges settings and keeps the entire old folder as BACKUP. It offers to open v1.21.1 when finished.
4. If it cannot install, extract the [official ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) to a **new** folder. Keep your old folder and configure the new launcher. Do not wholesale replace the new config.json with the old one.

Updating is optional. The legacy v1.20 embedded updater may crash. The standalone upgrader was tested against an isolated copy of original v1.20 binaries using synthetic settings; other PCs and versions remain unverified.

### Verification
PowerShell (read-only):
```powershell
Get-FileHash .\YuraRB_Upgrade_v1.21.1.exe -Algorithm SHA256
```
The original ZIP remains unchanged. The tool does not bypass Windows security or require game or translation credentials. Use launcher functionality only where permitted by your server rules.
