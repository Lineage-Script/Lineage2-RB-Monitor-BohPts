<div align="center">

# YURA RB MONITOR
### Lineage II High Five · Timers, boss routes and a shared map

[![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)
[![Release v1.21.5](https://img.shields.io/badge/release-v1.21.5-gold?style=for-the-badge)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21.5)
[![Downloads](https://img.shields.io/github/downloads/Lineage-Script/Lineage2-RB-Monitor-BohPts/total?style=for-the-badge&label=downloads)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**[Завантажити v1.21.5 / Download](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.5/YuraRBMonitor_Client_v1.21.5.zip) · [Website & guide](https://lineage-script.com/#rb-guide) · [All releases](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)**

![Preview of the redesigned YURA RB Monitor v1.21.1 launcher, demo device](assets/launcher-v1211-demo.webp)

*v1.21.1 launcher · демонстраційні дані / demo device.*

</div>

> [!NOTE]
> **v1.21.5: native in-app updater and multilingual OBS capture.** Clean startup and the full v1.21.4 → v1.21.5 in-app update passed, with settings and a full backup preserved. Legacy v1.20–v1.21.3 users need a one-time manual installation in a new folder; do not overwrite the old one.

## 🇺🇦 Менше рутини. Більше гри.

YURA RB Monitor — інформаційний помічник для Lineage 2 High Five. Знайди потрібного рейд-боса, перевір час респу й маршрут, не перемикаючи зайві вікна. Спільна онлайн-карта об’єднує таймери, локації та підказки, куди телепортуватися. Підтримувані системні повідомлення автоматично запускають таймери.

**Нове у v1.21.5:**
- Новий вбудований оновлювач без PowerShell: SHA-256, резервна копія, перезапуск та аварійний відкат; OBS знаходить джерело Lineage II незалежно від мови.
- Оновлений темний дизайн із 10 випадковими фентезі-фонами та плавними ефектами кнопок.
- Точніша й простіша настройка області чату: вибір мишкою, збільшення та переміщення зображення.
- Спілкування різними мовами: експериментальний автоматичний переклад видимого вебчату у вибрану мову, зі словником термінів Lineage II.
- Переклад можна показувати або приховувати гарячою клавішею; приховування зупиняє нові запити.

## 🇬🇧 Built for raid awareness

| Feature | What you get |
| --- | --- |
| Raid Boss timers | Track supported boss events automatically without manual stopwatches |
| Live RB Map | Find bosses, see current timers and plan a route |
| Overlay | Keep timers in sight without switching windows |
| v1.21.5 | Native updater, multilingual OBS detection, visual overlay editor and experimental chat translation |

<div align="center">

<img src="assets/translation-v1211-demo.webp" alt="Experimental BoHpts chat translation onboarding with personal key and hotkey" width="400">

*Experimental translation setup · own API account and quota.*

</div>

## 🇷🇺 Основные возможности

Следи за временем респа, находи рейд-боссов Lineage 2 High Five по названию и проверяй маршруты на общей карте. Поддерживаемые системные сообщения автоматически запускают таймеры. В v1.21.1 — обновлённый дизайн, удобный выбор области чата и экспериментальный автоматический перевод видимого веб-чата.

## Upgrade existing client → v1.21.5 / Оновлення / Обновление

[Upgrade guide (UA/RU/EN)](./downloads/UPGRADE.md). For v1.20–v1.21.3, download the full v1.21.5 ZIP once and extract it into a separate folder. Keep the old installation and settings. The old standalone upgrader is superseded. Future v1.21.5+ updates use the new in-app updater; the v1.21.4 → v1.21.5 path was verified.

## Download and setup

1. Download the [v1.21.5 Windows ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.5/YuraRBMonitor_Client_v1.21.5.zip) for a fresh installation or manual upgrade. Keep your old installation and settings backed up.
2. If auto-update fails or you prefer manual setup, extract the full ZIP into a separate folder. Do not run executables directly from the archive or overwrite your previous installation.
3. Launch `YuraRB_Launcher.exe`. Install/check OBS, Python and Tesseract from the launcher as needed for the raid-boss monitor.
4. Keep the old version until you confirm the new launcher, license and settings work. [Previous v1.21 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21) · [Previous v1.20 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.20).
5. Verify the ZIP SHA-256 before installation: `5C742F03580A777E7E5ECC2666AF71D0524AACF3FD10B6CD82D3DF9800AB1B9C`.

**Feedback welcome:** tell us your launcher version, Windows edition, whether updating or installing manually, and what worked or failed. The new updater passed a real Windows update test; migration through the old v1.20–v1.21.3 updater is not supported. Help us identify issues on different PCs. Do not share license/API keys, account details or private messages.

## How it works & server rules

```text
RB timers: Lineage II system chat → OBS capture → OCR → timers → overlay + live map
Experimental web chat: visible BoHpts chat → user-paired Chrome extension → local L2 glossary / personal translator → separate overlay
```

Boss timers automatically recognize supported messages in the visible system-chat image via OBS/OCR. The separate experimental web-chat feature automatically translates visible chat through a user-approved Chrome extension; it requires Chrome, a signed-in account, an active YURA license, and the user's own translation provider account and key (Google, Azure or Lara). Provider quotas and billing apply. Check the server's rules and obtain authorization from the administration before use. No approval from the server or protection from sanctions is claimed. The launcher does not control your character or modify game memory.

## Screenshots & guide

[![Live raid boss map](assets/map-en.webp)](https://lineage-script.com/#rb-guide)

- [Raid boss guide, map and setup](https://lineage-script.com/#rb-guide)
- [All releases and SHA-256 information](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**Unofficial companion tool.** Lineage II and BoHpts names identify the supported game and service; this is not an official client or endorsement.
