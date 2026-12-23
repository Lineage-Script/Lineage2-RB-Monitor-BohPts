<div align="center">

# YURA RB MONITOR
### Lineage II High Five — Raid Boss Timer · Live Map · Windows Overlay

[![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)
[![Release v1.21.1](https://img.shields.io/badge/release-v1.21.1-gold?style=for-the-badge)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21.1)
[![Downloads](https://img.shields.io/github/downloads/Lineage-Script/Lineage2-RB-Monitor-BohPts/total?style=for-the-badge&label=downloads)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**[Завантажити v1.21.1 / Download](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) · [Website & guide](https://lineage-script.com/#rb-guide) · [All releases](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)**

![Preview of the redesigned YURA RB Monitor v1.21.1 launcher, demo device](assets/launcher-v1211-demo.webp)

*v1.21.1 launcher · демонстраційні дані / demo device.*

</div>

> [!NOTE]
> **Updating to v1.21.1 is mandatory for older versions.** 144 local automated tests passed. A real-user upgrade from v1.20 has not yet been verified. Back up your old installation and settings first. Older releases remain available.

## 🇺🇦 Менше рутини. Більше гри.

YURA RB Monitor — інформаційний лаунчер для Lineage 2 High Five: розпізнає системний чат через OBS/OCR, показує таймери рейд-босів поверх гри та синхронізує їх з онлайн-картою. Інтерактивний довідник містить локації, телепорти та маршрути.

**Нове у v1.21.1:**
- Новий темний дизайн, об’ємний логотип, 10 випадкових фонових зображень і легкі анімації кнопок.
- Візуальний вибір зони чату із масштабуванням колесом та переміщенням кадру.
- Експериментальний переклад видимого вебчату BoHpts: власний акаунт, вибір мови, особистий API-ключ (Google, Azure або Lara), словник L2.
- Оверлей перекладу з налаштовуваною клавішею. Приховуєш його — нові запити зупиняються; повтори фільтруються.

## 🇬🇧 Built for raid awareness

| Feature | What you get |
| --- | --- |
| Raid Boss timers | OBS + OCR recognition of visible system chat and respawn events |
| Live RB Map | Search, status, shared timer view and boss navigation guide |
| Overlay | Adjustable position, colour and scale |
| v1.21.1 | Redesigned launcher, visual capture-zone selector and experimental visible web chat translation |

<div align="center">

<img src="assets/translation-v1211-demo.webp" alt="Experimental BoHpts chat translation onboarding with personal key and hotkey" width="400">

*Experimental translation setup · own API account and quota.*

</div>

## 🇷🇺 Основные возможности

Таймеры рейд-боссов Lineage 2 High Five, распознавание системного чата через OBS/OCR, настраиваемый оверлей, онлайн-карта и справочник РБ. В v1.21.1 — новый дизайн, визуальный выбор области и экспериментальный перевод видимого веб-чата BoHpts.

## Download and setup

1. Download the [v1.21.1 Windows ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.1/YuraRBMonitor_Client_v1.21.1.zip) or follow the required update prompt in the launcher. Keep your old installation and settings backed up.
2. If auto-update fails or you prefer manual setup, extract the full ZIP into a separate folder. Do not run executables directly from the archive or overwrite your previous installation.
3. Launch `YuraRB_Launcher.exe`. Install/check OBS, Python and Tesseract from the launcher as needed for the raid-boss monitor.
4. Keep the old version until you confirm the new launcher, license and settings work. [Previous v1.21 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21) · [Previous v1.20 release](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.20).
5. Verify the ZIP SHA-256 before installation: `FB6838BFC9674AE9D51FFB60C20318CB5EFE7E2613A707DFE20D3C0070CF3F0C`.

**Feedback welcome:** tell us your launcher version, Windows edition, whether updating or installing manually, and what worked or failed. A real-world legacy migration is still unverified; help us identify issues on different PCs. Do not share license/API keys, account details or private messages.

## How the two features work

```text
RB timers: Lineage II system chat → OBS capture → OCR → timers → overlay + live map
Experimental web chat: visible BoHpts chat → user-paired Chrome extension → local L2 glossary / personal translator → separate overlay
```

The experimental web chat translation is a separate feature, not a replacement for raid-boss OCR. It requires Chrome, manual user approval of the local test extension, a signed-in account, an active YURA license and the user's own translation provider account. Provider limits and billing apply. Read the server's rules and obtain clarification before enabling third-party software; no guarantee of anti-cheat or server approval is claimed. The launcher does not control your character or modify game memory.

## Screenshots & guide

[![Live raid boss map](assets/map-en.webp)](https://lineage-script.com/#rb-guide)

- [Raid boss guide, map and setup](https://lineage-script.com/#rb-guide)
- [All releases and SHA-256 information](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**Unofficial companion tool.** Lineage II and BoHpts names identify the supported game and service; this is not an official client or endorsement.
