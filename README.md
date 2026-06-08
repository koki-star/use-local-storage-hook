# use-local-storage-hook

This project is a simple React demo for a custom `useLocalStorage` hook. It keeps everyday UI values like theme, text input, and a counter saved in the browser, so they still show up after a refresh.

The goal is straightforward: make the hook feel like normal React state while using `localStorage` behind the scenes.

## How to run

```bash
npm install
npm run dev
```

## Custom hook note

The hook lives in `src/hooks/useLocalStorage.js`. It takes a storage key and an initial value, returns the current value with its setter, loads saved data from `localStorage`, and falls back to the default value when nothing has been stored yet.
