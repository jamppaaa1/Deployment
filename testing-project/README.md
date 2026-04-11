# AT00BY10 Library – Unit Tests

[![Coverage Status](https://coveralls.io/repos/github/YOUR_USERNAME/YOUR_REPO/badge.svg?branch=main)](https://coveralls.io/github/YOUR_USERNAME/YOUR_REPO?branch=main)

Unit tests for the [AT00BY10](https://github.com/petri-rantanen/AT00BY10) library using **Jest** with **Coveralls** coverage reporting.

## Setup

```bash
npm install
npm test
```

## Bugs Found

See the GitHub Issues tab for all reported bugs. Summary:

| Function    | Bug |
|-------------|-----|
| `camelCase` | Returns result with leading space (`' fooBar'` instead of `'fooBar'`) – reduce initializes accumulator as `' '` |
| `chunk`     | `resIndex` is never incremented in the while loop → **infinite loop** for non-empty arrays |
| `clamp`     | Logic is inverted: `number >= upper` sets `number = number` instead of `number = upper`, so upper bound is never applied |
| `compact`   | `resIndex` starts at `-1` and first truthy value is stored at index `-1` (lost) → first element always missing |
| `defaultTo` | Uses `value == null` instead of also checking `isNaN(value)` → NaN is not replaced by defaultValue |
| `divide`    | Implementation is `divisor / divisor` instead of `dividend / divisor` → always returns 1 (or NaN for 0) |
| `filter`    | Result array initialized as `[[]]` instead of `[]` → returns `[[]]` when no elements match |

## Files Tested

All 42 public `src/*.js` files are tested. The `.internal/` directory is excluded per instructions.

## CI Pipeline

- GitHub Actions runs tests on every push
- Coverage is reported to Coveralls
- No tokens or secrets are stored in the repository (`GITHUB_TOKEN` is used automatically)


