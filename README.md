# protibad.me

নাম ছাড়া, ভয় ছাড়া — চুপ থাকবো না।

Anonymous protest platform for girls in Bangladesh: post harassment
incidents and how you protested, support each other, gain courage.
Frontend design only for now (mock data, no backend).

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Screens

- Home — slogan, description, 18+ / Terms checkbox, start
- Setup — auto-generated username (editable), date of birth
- Feed — search by title/username, story cards, Support/Unsupport
- Post — title, description, optional location
- Profile — avatar, username, DOB, my posts, settings, one-time logout
- Comments — nested replies
- Notifications — today/yesterday, unread dots

## Structure

- `src/app/` — App Router entry
- `src/components/features/` — PascalCase feature components
- `src/components/ui/` — kebab-case UI primitives
- `src/context/` — AppContext (screen navigation + profile state)
- `src/lib/` — mock data
- `src/hooks/` — useSupport
- `src/types/` — `*.types.ts`
