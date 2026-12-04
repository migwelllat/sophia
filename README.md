# For Sophia ♡

A mobile-first, single-page get-well-soon website made with HTML, CSS, and vanilla JavaScript. It is ready for GitHub Pages.

## Project structure

```text
sophia-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── music.mp3
    └── photos/
        ├── sophia-01.jpeg
        ├── sophia-02.jpeg
        ├── sophia-03.jpeg
        ├── sophia-04.jpeg
        ├── sophia-05.jpeg
        └── sophia-06.jpeg
```

## Preview locally

Open `index.html` in a modern browser. For the most reliable local preview, run a simple local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository (for example, `sophia-website`).
2. Upload the contents of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. The public URL will appear in the Pages settings.

## Replace or add photos

The six provided pictures are in `assets/photos/`. To replace one, keep its filename or update the matching `<img src="...">` in `index.html`.

To add or remove photos, edit the photo grid in `index.html`. Use descriptive `alt` text for each image. Keep the originals; this project does not edit the supplied photographs.

## Change the letter or messages

- Edit the letter paragraphs inside `<article id="letterPaper">` in `index.html`.
- Edit the kindness, flower, chocolate, and cat messages in `script.js`.
- Change the final message in the final button event listener in `script.js`.

## Change the music

Replace `assets/music.mp3` with your chosen MP3, keeping the same filename. The music starts only after a visitor taps the opening surprise button or the music control, because mobile browsers generally block audio autoplay before user interaction.

## Notes

- No backend or build step is required.
- The page uses Google Fonts when a connection is available and falls back to system fonts if not.
- All interactions are implemented in vanilla JavaScript.
- The layout includes responsive rules for narrow phones, tablets, and desktop screens.
- Reduced-motion preferences are respected.
