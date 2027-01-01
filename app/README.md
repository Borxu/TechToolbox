# TechToolbox app

The app itself: React, TypeScript and Tailwind CSS, built with Vite.

Version 1 has no server and no database. The data is dummy data that lives in the browser, and every visitor starts fresh.

## Run it

```
npm install
npm run dev
```

`npm run storybook` opens the component library: every component, with its options and the reasons behind it.

`npm test` runs the tests of the rules, and `npm run build` makes the version for the website.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/styles` | The design tokens and text styles, with the same names as in Figma |
| `src/components` | The components from the design system. Each one has a `.stories.tsx` file, which is its page in the library |
| `src/docs` | The Foundations pages of the component library, and the layout they share |
| `src/domain` | The rules: due dates, extensions, late fees and the order of the list |
| `src/data` | The dummy data, and everything that can happen to it |
| `src/pages` | The screens. For now, one page that shows all the components |

## How the data works

Screens only use `src/data/api.ts`. It has one part for the borrower and one for the cage. In version 1 the demo controls play the cage. A real server and database can replace what is behind that file later, and the screens stay as they are.
