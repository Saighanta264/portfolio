# Portfolio

Personal portfolio site of Hem Ratna Sai Ghanta, built with Next.js, React and three.js.

The first screen is a live CartPole simulation. The policy was trained with
[rl-policy-gradients](https://github.com/Saighanta264/rl-policy-gradients), then trained further on
longer runs with random pushes, and it runs in the browser.

## Run locally

```bash
npm install
npm run dev
```

## Where things are

- `app/page.tsx`: all text, projects and links
- `app/globals.css`: colours, type and layout
- `components/`: first screen, charts, agent run and headline quiz
- `lib/scene/cartPole.ts`: physics and the trained policy
- `lib/scene/lampScene.ts`: the 3D scene
