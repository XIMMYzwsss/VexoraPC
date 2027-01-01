# Vexora website

A responsive static landing page for Vexora, a Windows desktop companion for Spotify and Deezer with optional app patches, synced lyrics, playback controls, Discord Rich Presence, and a local Now Playing API. It has no build step or package dependencies.

The hero displays three real Vexora for Windows screenshots in `screenshots/`.
The background music uses the user-supplied track in `audio/vexora-ambient.mp3` at 30% volume. Playback is attempted on load, but browsers may require a first interaction before allowing sound; the mute choice is saved.
The Inter font's license is included at `preview/fonts/Inter-OFL.txt`.

## Tech Stack

- [Google Antigravity](https://antigravity.google/) for AI-assisted development.
- HTML, CSS, and JavaScript.
- [Luau](https://luau.org/) for scripting.
- GitHub Pages for hosting.

## Windows download

The download buttons point to `public.zip` from the latest GitHub Release. Keep that asset name consistent when publishing a new release so the buttons automatically follow it.

## Publish with GitHub Pages

1. Make sure `index.html`, `styles.css`, `script.js`, `README.md`, `vexora-logo.png`, and the entire `audio/`, `preview/`, and `screenshots/` folders are present in the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. GitHub will show the published site URL in the Pages settings.

Vexora is an independent project and is not affiliated with Spotify or Deezer. The page uses the included Inter font and falls back to system fonts if it cannot load.

## License

The VexoraSite project is licensed under the MIT License; see `LICENSE`. Third-party software and assets retain their own licenses, including the Inter font license at `preview/fonts/Inter-OFL.txt`.

## Lyrics Credits

A huge thank you to the following projects and services for making Vexora's lyrics functionality possible:

- [BiniLyrics](https://lyrics-api.binimum.org/)
- [Unison](https://unison.boidu.dev/)
- [LRCMux](https://api.lrcmux.dev/)
- [LRCLIB](https://lrclib.net/)

Vexora uses these services to retrieve synced and word-level lyrics, helping provide its karaoke-style lyrics experience.

All credit belongs to the respective developers and contributors. Vexora is not affiliated with or the owner of these services or their lyric databases.
