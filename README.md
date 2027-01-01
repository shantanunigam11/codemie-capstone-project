# Basic Calculator

Open `index.html` in a browser. No build step is needed.

## Keyboard

| Key | Action |
| --- | --- |
| `0`-`9`, `.` | Enter a number |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Escape` or `c` | Clear |
| `Tab` / `Shift+Tab` | Move between buttons |
| `Space` or `Enter` | Press the focused button |

## Tests

Requires Node.js.

```sh
npm install
npm test               # unit, UI and accessibility tests
npm run test:a11y      # accessibility checks only (axe)
npm run test:coverage  # tests with a coverage report
```

The axe tests run in jsdom, which cannot check color contrast. Check contrast in a real browser.
