# ToadUI Privacy Policy

**ToadUI** does not collect, store, sell, or transmit your personal data to any developer-owned servers or third-party analytics services.

## Data Stored Locally
All preferences and customizations—including app shortcuts, mood profiles, custom text/image widgets, custom fonts, custom backgrounds, and layout positions—are stored locally on your device using `localStorage` and `chrome.storage.local`.

## Permissions Used
- **`storage`**: Persists your settings, custom layouts, and active YouTube Music playback state locally.
- **`tabs` & `https://music.youtube.com/*`**: Reads the currently playing track's title, artist, album art, and playback progress from your open YouTube Music tab, and relays Play/Pause/Next/Previous actions.
- **`geolocation` (Optional)**: Used only if you enable the **Weather Widget** in Settings. Your approximate coordinates are sent directly from your browser to [Open-Meteo](https://open-meteo.com/) and [BigDataCloud](https://www.bigdatacloud.com/) to fetch local temperature, weather conditions, and UV index. If geolocation is unavailable or denied, IP-based lookup via [ipwho.is](https://ipwho.is/) is used.

## Contact
For questions or issues, please open an issue at [github.com/ManishRShetty/ToadUI](https://github.com/ManishRShetty/ToadUI).
