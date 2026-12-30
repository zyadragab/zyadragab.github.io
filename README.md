# Zyad Ragab Ali

My portfolio: https://zyadragab.github.io/

One page, built with React and Vite. It has no design or animation library.

## Change it

All the words are in `src/data/`. Edit a file, commit it to `main`, and GitHub publishes the new version after a check and a build. This also works in the browser on github.com, without installing anything.

| To change | Edit |
|---|---|
| Name, title, intro, links, About me, contact | `src/data/person.js` |
| Projects | `src/data/projects.js`. It is empty for now, and the comment in it explains every field |
| Skills | `src/data/skills.js` |
| Training and events | `src/data/experience.js` |
| The four years | `src/data/journey.js` |
| Certificates | `src/data/certificates.js`, with the picture in `public/certificates/<id>.jpg` |
| CV | put the PDF in `public/cv/`, then set `cv` in `person.js`. The download buttons appear by themselves |
| Colours | top of `src/styles/tokens.css` |

Cover student and ID numbers in certificate pictures before you add them. This repository is public.

## Run it on a computer

Needs Node 20 or newer.

```
npm install
npm run dev
```

`npm run check` looks for unfinished text, links that lead nowhere and missing files.

## Credits

The design and the original code are by [Omar Ahmed Fouad](https://omarahmed666.github.io/). Fonts: Anton and Manrope, from Google Fonts.
