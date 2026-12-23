<div align="center">

# YURA RB MONITOR
### Lineage II High Five — Raid Boss Timer · Live Map · Windows Overlay

[![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-0078D6?style=for-the-badge&logo=windows)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)
[![Manual release](https://img.shields.io/badge/manual-v1.21-gold?style=for-the-badge)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21)
[![Downloads](https://img.shields.io/github/downloads/Lineage-Script/Lineage2-RB-Monitor-BohPts/total?style=for-the-badge&label=downloads)](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**[Завантажити / Download](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21) · [Website & guide](https://lineage-script.com/#rb-guide) · [All releases](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)**

![Preview of the redesigned YURA RB Monitor v1.21.1 launcher, demo device](assets/launcher-v1211-demo.webp)

*Preview of v1.21.1 · демонстраційні дані / demo device.*

</div>

> [!NOTE]
> **v1.21.1 is in release preparation, not available for download yet.** v1.21 remains available for manual installation, and the existing v1.20 auto-update channel has not been changed. An end-to-end legacy update is required before switching that channel.

## 🇺🇦 Менше рутини. Більше гри.

YURA RB Monitor — інформаційний лаунчер для Lineage 2 High Five: розпізнає системний чат через OBS/OCR, показує таймери рейд-босів поверх гри та синхронізує їх з онлайн-картою. Інтерактивний довідник містить локації, телепорти та маршрути.

**Готуємо v1.21.1:**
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
| v1.21.1 preview | Redesigned launcher, visual capture-zone selector and experimental visible web chat translation |

<div align="center">

<img src="assets/translation-v1211-demo.webp" alt="Experimental BoHpts chat translation onboarding with personal key and hotkey" width="400">

*Translation setup preview · own API account and quota.*

</div>

## 🇷🇺 Основные возможности

Таймеры рейд-боссов Lineage 2 High Five, распознавание системного чата через OBS/OCR, настраиваемый оверлей, онлайн-карта и справочник РБ. В готовящемся v1.21.1 — новый дизайн, визуальный выбор области и экспериментальный перевод видимого веб-чата BoHpts.

## Download and setup

1. Download the verified [v1.21 manual installer ZIP](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21) or see the [latest automatic channel release v1.20](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.20).
2. Extract the ZIP to a separate folder. Do not run executables inside the archive.
3. Launch `YuraRB_Launcher.exe`. Install/check OBS, Python and Tesseract from the launcher as needed for the raid-boss monitor.
4. For manual migration, follow the [v1.21 release notes and settings-preservation script](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/tag/v1.21). Keep your old installation backed up.
5. For the upcoming v1.21.1, wait for the verified release announcement rather than using a test archive.

## How the two features work

```text
RB timers: Lineage II system chat → OBS capture → OCR → timers → overlay + live map
Web chat preview: visible BoHpts chat → user-paired Chrome extension → local L2 glossary / personal translator → separate overlay
```

The experimental web chat translation is a separate feature, not a replacement for raid-boss OCR. It requires Chrome, manual user approval of the local test extension, a signed-in account, an active YURA license and the user's own translation provider account. Provider limits and billing apply. Read the server's rules and obtain clarification before enabling third-party software; no guarantee of anti-cheat or server approval is claimed. The launcher does not control your character or modify game memory.

## Screenshots & guide

[![Live raid boss map](assets/map-en.webp)](https://lineage-script.com/#rb-guide)

- [Raid boss guide, map and setup](https://lineage-script.com/#rb-guide)
- [All releases and SHA-256 information](https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases)

**Unofficial companion tool.** Lineage II and BoHpts names identify the supported game and service; this is not an official client or endorsement.
