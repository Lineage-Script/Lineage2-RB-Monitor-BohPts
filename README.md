<div align="center">

# YURA RB MONITOR
### Lineage II High Five · Timers, boss routes and a shared map

[![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)
[![Release v1.21.1](https://img.shields.io/badge/release-v1.21.1-gold?style=for-the-badge)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21.1)
[![Downloads](https://img.shields.io/github/downloads/Lineage-Script/Lineage2-RB-Monitor-BohPts/total?style=for-the-badge&label=downloads)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**[Завантажити v1.21.1 / Download](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) · [Website & guide](https://lineage-script.com/#rb-guide) · [All releases](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)**

![Preview of the redesigned YURA RB Monitor v1.21.1 launcher, demo device](assets/launcher-v1211-demo.webp)

*v1.21.1 launcher · демонстраційні дані / demo device.*

</div>

> [!NOTE]
> **Updating is optional while the v1.20 automatic updater is being repaired.** If the old launcher closes without updating, use the standalone upgrader below. The original package and older releases remain available.

## 🇺🇦 Менше рутини. Більше гри.

YURA RB Monitor — інформаційний помічник для Lineage 2 High Five. Знайди потрібного рейд-боса, перевір час респу й маршрут, не перемикаючи зайві вікна. Спільна онлайн-карта об’єднує таймери, локації та підказки, куди телепортуватися. Підтримувані системні повідомлення автоматично запускають таймери.

**Нове у v1.21.1:**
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
| v1.21.1 | Redesigned launcher, easier chat-area selection and experimental automatic web chat translation |

<div align="center">

<img src="assets/translation-v1211-demo.webp" alt="Experimental BoHpts chat translation onboarding with personal key and hotkey" width="400">

*Experimental translation setup · own API account and quota.*

</div>

## 🇷🇺 Основные возможности

Следи за временем респа, находи рейд-боссов Lineage 2 High Five по названию и проверяй маршруты на общей карте. Поддерживаемые системные сообщения автоматически запускают таймеры. В v1.21.1 — обновлённый дизайн, удобный выбор области чата и экспериментальный автоматический перевод видимого веб-чата.

## Upgrade existing v1.20 → v1.21.1 / Оновлення / Обновление

**[⬇️ Download standalone Windows upgrader](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/raw/refs/heads/main/downloads/YuraRB_Upgrade_v1.21.1.exe)** · [Upgrade guide (UA/RU/EN)](./downloads/UPGRADE.md)

Close YURA Launcher and monitor, run the upgrader, select the old client folder and confirm. It downloads and verifies the original v1.21.1 ZIP, preserves settings and keeps a complete backup. Tested on original v1.20 binaries with synthetic settings and a corrupt-package rejection test; the legacy in-app updater is not fixed. The standalone executable is unsigned; verify its SHA-256 using the guide. No translation credentials or game account login are needed.

## Download and setup

1. Download the [v1.21.1 Windows ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) for a fresh installation, or use the standalone upgrader below for your existing client. Keep your old installation and settings backed up.
2. If auto-update fails or you prefer manual setup, extract the full ZIP into a separate folder. Do not run executables directly from the archive or overwrite your previous installation.
3. Launch `YuraRB_Launcher.exe`. Install/check OBS, Python and Tesseract from the launcher as needed for the raid-boss monitor.
4. Keep the old version until you confirm the new launcher, license and settings work. [Previous v1.21 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21) · [Previous v1.20 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.20).
5. Verify the ZIP SHA-256 before installation: `FB6838BFC9674AE9D51FFB60C20318CB5EFE7E2613A707DFE20D3C0070CF3F0C`.

**Feedback welcome:** tell us your launcher version, Windows edition, whether updating or installing manually, and what worked or failed. A real-world legacy migration is still unverified; help us identify issues on different PCs. Do not share license/API keys, account details or private messages.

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
