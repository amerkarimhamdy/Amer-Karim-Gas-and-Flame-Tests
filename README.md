# Amer Karim - Gas and Flame Tests

The qualitative tests of the chemistry practical as a working page: the test for each gas and what a positive
result looks like, the gas an observation points at, and the flame colour of each metal ion both ways round.

Every line on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **One gas, its test**: oxygen with a glowing splint that relights, hydrogen with the squeaky pop, carbon
  dioxide turning limewater milky, chlorine bleaching damp blue litmus, ammonia turning damp red litmus blue,
  sulfur dioxide turning acidified dichromate green, hydrogen chloride giving white fumes with ammonia, and
  water vapour turning anhydrous copper sulfate blue.
- **From the words to the gas**: type part of the observation and it names the gas or gases whose test or
  result matches, which is how a question written in prose gets answered.
- **Flame colours**: lithium crimson red, sodium yellow, potassium lilac, calcium brick red, copper
  blue-green, barium apple green, with the Arabic name of each colour, and the reverse lookup from a colour
  to the ion.
- Refusals: a gas that is not in the table, an empty observation, an ion with no flame colour stored, a
  colour that belongs to no ion in the table, and text that matches no test.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the two tables and the lookups, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/gas-and-flame.test.mjs` - the suite.

## License

MIT, Amer Karim.