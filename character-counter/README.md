# NarrateMate

**Know Before You Narrate**

## Overview

NarrateMate is designed for audiobook readers and voice actors who need to accurately price potential work and contracts. Paste in a script or manuscript excerpt, enter your rate per word, and see the length of the job and an estimated price before you commit to it.

## Features

- Character and word counts that update as you type
- Estimated narration time, based on 150 words per minute (a common audiobook pace)
- Adjustable price per word (starts at $0.10)
- Light and dark mode, with your choice remembered in your browser
- Layout that works on phones and desktops
- Reset button to clear the text

## How the estimates work

| Estimate | Calculation |
| --- | --- |
| Narration time (minutes) | word count ÷ 150 |
| Price | word count × your rate per word |

For example, a 9,000-word script at $0.10 per word takes about 60 minutes to read aloud and is priced at $900.00.

Narration time is the length of the read itself. It does not include retakes, editing or mastering, so allow for those when you quote a contract.

## Built with

- React 19
- TypeScript
- Vite
- Oxlint

## Project setup

### Requirements

- [Node.js](https://nodejs.org/) 20.19 or newer, or 22.12 or newer
- npm (included with Node.js)

### Install and run

```bash
git clone https://github.com/MaleahSlade/NarrateMate.git
cd NarrateMate/character-counter
npm install
npm run dev
```

Then open the local address shown in the terminal (usually http://localhost:5173).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with Oxlint |

### Project structure

```
character-counter/
├── index.html              # Page shell; applies the saved theme on load
├── public/                 # Static files
└── src/
    ├── main.tsx            # App entry point
    ├── App.tsx             # Layout, statistics, rate and theme toggle
    ├── App.css
    ├── index.css           # Colors, themes and responsive styles
    ├── components/
    │   └── TextInput/
    │       └── TextInput.tsx
    └── types/
        └── index.ts        # Shared TypeScript types
```
