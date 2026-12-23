# Portfolio site: build and edit guide

## Folder map
```
portfolio-site/
├── index.html            Content and structure only. No styling inside.
├── css/
│   ├── variables.css     Colours for dark (default) and light mode
│   ├── base.css          Resets and default look of plain elements
│   ├── layout.css        Page width, header, nav, hero, sections, grids, footer
│   ├── components.css    Buttons, cards, chips, timeline, form fields, photo frame
│   ├── animations.css    Scroll-reveal effect and reduced-motion rule
│   ├── responsive.css    Rules for tablet and phone screens
│   └── utilities.css     Tiny one-purpose tweaks (loaded last)
├── js/
│   └── main.js           Menu, theme switch, scroll reveal, contact form
└── assets/               images, certificates, projects, cv
```

## The one rule
HTML says what things are. CSS says how they look. JavaScript says what they do.
There is no `style="..."` anywhere in `index.html`. If you want to change how
something looks, find its class in the HTML and change that class in CSS.

## Why the CSS files load in this order
`variables → base → layout → components → animations → responsive → utilities`
When two rules are equally specific, the later file wins. Variables come first
because everything uses them. Responsive comes late so phone rules can override
desktop rules. Utilities come last so small tweaks always win.
If you add a rule and it seems ignored, check that it sits in a file loaded
after the rule it needs to beat.

## Common edits
| I want to change... | Edit this |
|---|---|
| A colour of the whole site | `css/variables.css` |
| Light mode colours | the `[data-theme="light"]` block in `css/variables.css` |
| Font | the Google Fonts `<link>` in `index.html`, and `font` in `css/base.css` |
| Page width | `.wrap` in `css/layout.css` |
| Card look | `.card` in `css/components.css` |
| Menu breakpoint | `@media(max-width:1020px)` in `css/responsive.css` |
| Email used by the form and buttons | search `Eewereoke@gmail.com` in `index.html` and `js/main.js` |

## Adding a project card
Copy an existing `<article class="card rv">` inside `<div class="grid">` in the
`#projects` section, then change the title, text, chips and links.
To show a real screenshot, replace the `<div class="shot">...</div>` with
`<img src="assets/projects/your-image.png" alt="Describe the screenshot">`.

## Adding a whole new section
```html
<section id="newname"><div class="wrap">
  <span class="kick">Label</span>
  <h2>Heading</h2>
  <p class="sub">One line of context.</p>
  <div class="grid"> cards here </div>
</div></section>
```
Then add `<a class="l" href="#newname">Name</a>` to the `<nav>`.
Add `class="alt"` to the `<section>` for the alternate background.

## Class cheat sheet
- `wrap` centres content and limits its width
- `grid` responsive columns (collapses to one column on phones)
- `card` the standard box
- `chips` row of small pill tags
- `kick` small uppercase label above a heading
- `sub` grey line under a heading
- `btn`, `btn p` outline and gradient buttons (`sm` makes them smaller)
- `tl` the vertical timeline list
- `shot` dashed placeholder for a future image
- `rv` fades the element in as you scroll to it
- `alt` alternate section background

## How the JavaScript is organised (`js/main.js`)
1. Adds the `js` class to the page so animations only hide things when JS works.
2. Mobile menu: toggles `open` on the nav.
3. Theme switch: flips `data-theme` between `light` and `dark`.
4. Scroll reveal: adds `in` to each `rv` element when it appears on screen.
5. Contact form: checks each field, then opens your email app with the message.

## Using your own files
- Photo: replace the `.photo` block in `index.html` with
  `<img class="photo" src="assets/images/photo.jpg" alt="Emmanuel Ewereoke">`
  and add `.photo img{width:100%;height:100%;object-fit:cover;border-radius:inherit}`
  to `css/components.css`.
- CVs: put the PDFs in `assets/cv/` and change the two "View CV" buttons
  to `<a class="btn p sm" href="assets/cv/devops-cv.pdf" View CV</a>`.


## Testing and hosting
- Test: in VS Code install "Live Server", right-click `index.html`, Open with Live Server.
- Host free: push the folder to GitHub and enable GitHub Pages.
