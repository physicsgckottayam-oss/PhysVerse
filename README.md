# PhysVerse

**A Universe of Physics Learning**

PhysVerse is a free study app for undergraduate (UGP) physics students. It provides study material written the way a college teacher prepares it for university examinations. Each module explains its topics in simple language, with clear definitions, step-by-step derivations, worked examples and labelled figures. Every module ends with exam-style questions, so you can learn a topic for the first time, revise it later and practise writing answers.

PhysVerse runs in any web browser. You can also install it on a phone, tablet or computer like an ordinary app, and read it without internet.

## How courses are organised

Courses are arranged by level, from Level 100 to Level 500. The front page lists the courses under their level. Open a course to see its modules. Each course page gives a short description of the course and of every module. New courses and modules are added over time and appear in the app automatically.

The current collection includes 21 theory modules across six courses:

| Level | Courses |
| --- | --- |
| 100 | Foundations of Physics; Modern Physics |
| 200 | Essential Mathematics for Physics; Electromagnetic Theory |
| 300 | Thermal and Statistical Physics; Introduction to Quantum Mechanics |

Levels 400 and 500 are reserved for future courses.

## What each module contains

- An introduction to the module and its topics
- Standard definitions and the essential laws and equations, with every symbol explained
- Derivations shown one step at a time, with the meaning of each result
- Worked examples with units
- Figures that can be reproduced in an exam answer
- Questions at the end, classified according to the applicable examination pattern for each course

## Install PhysVerse

Open the app's web page, then:

- **Android (Chrome):** tap **Install app** on the front page. If it does not appear, tap the **⋮** menu, then **Install app** or **Add to Home screen**.
- **iPhone or iPad (Safari):** tap **Install app** on the front page and follow the steps shown: tap **Share**, then **Add to Home Screen**, then **Add**.
- **Computer (Chrome or Edge):** click **Install app** on the front page, or the install icon at the right of the address bar.

PhysVerse then opens from your home screen or app list in its own window.

## Use it offline

Open PhysVerse while connected to the internet and allow the initial offline download to finish. All 21 modules are precached by the service worker. A successful installation makes them available without internet, subject to the browser retaining site storage. When you are online again, new and updated modules download by themselves.

## Reading features

- **Contents list** in each module to jump to any section
- **A− and A+** buttons to make the text smaller or larger
- **Auto, Light and Dark** reading themes
- **Continue reading:** the front page takes you back to the module you last opened, at the place where you stopped
- Equations and figures fit phone screens, and wide tables and Python code examples scroll sideways

## For maintainers

- The list of levels, courses and modules is in `courses.json`. Each module's text is a Markdown file in `content/<course-id>/`, with mathematics written in LaTeX and figures as inline SVG.
- To add a module, put its file in the course's folder and add an entry for it in `courses.json` with its `number`, `title`, `file` and a one-paragraph `summary`.
- To add a course, add it to its level in `courses.json` with an `id`, `title`, `description` and `modules`.
- After changing `index.html`, `css/`, `js/` or the icons, change `VERSION` in `sw.js` (for example from `'v3'` to `'v4'`) so installed copies update. This is not needed for module files or `courses.json`.
- Keep the empty `.nojekyll` file in the repository, so GitHub Pages serves the module files as they are.


## Credits

Mathematics is typeset with [KaTeX](https://katex.org) and Markdown is read with [marked](https://marked.js.org) and marked-katex-extension. Their licences are in the `vendor/` folder. Everything is included in the app, so nothing loads from other websites.
