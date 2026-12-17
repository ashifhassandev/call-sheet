# Call Sheet

A tiny call sheet app for a film shoot. Enter the shoot day, add scenes and cast, and view a clean, time-ordered sheet on your phone.

**Live app:** [your Vercel link]

## Features

- Shoot day details: date, location and general call time
- Add and remove scenes (number, description, time)
- Add and remove cast (actor, character, call time)
- Call sheet view sorted by time, built for phones
- Light and dark mode
- Data saved in the browser (localStorage), no sign-in

## How to use

1. Open the **Edit** tab and fill in the shoot day.
2. Add scenes and cast members.
3. Open the **Call sheet** tab to see the schedule in time order.

## Tech

- React + TypeScript + Vite
- Plain CSS
- No state library. State lives in `App` and is saved with a small `useLocalStorage` hook.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Project structure

```
src/
├── components/   DayForm, SceneForm, CastForm, ItemList, CallSheet
├── hooks/        useLocalStorage
├── utils/        schedule (build and sort timeline), id
├── types.ts
└── App.tsx
```

## Notes

- Times are stored as 24-hour text (`"09:00"`), so they sort correctly.
- Data is saved per browser. Another device will see its own empty sheet.

## AI use

I used Claude as a tutor and pair programmer for planning, first drafts and explanations. I reviewed, renamed and adjusted the code myself.

## Cut and next steps

- **Cut:** tests, AI paste helper, share button, editing existing entries.
- **Next:** tests for time sorting, print styles, editing entries, merging the two forms into one.