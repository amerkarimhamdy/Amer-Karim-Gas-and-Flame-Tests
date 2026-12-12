import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const G = require("../lib.js");

test("the test for each gas", () => {
  assert.equal(G.testFor("O2").result, "the splint relights");
  assert.equal(G.testFor("o2").name, "oxygen");
  assert.equal(G.testFor("carbon dioxide").formula, "CO2");
  assert.match(G.testFor("H2").result, /pop/);
  assert.match(G.testFor("NH3").result, /turns blue/);
  assert.match(G.testFor("Cl2").result, /bleached/);
  assert.match(G.testFor("H2O").result, /turns blue/);
});

test("an observation written in words points at the gas", () => {
  const lime = G.matchObservation("the limewater turns milky");
  assert.deepEqual(lime.map((g) => g.formula), ["CO2"]);
  const pop = G.matchObservation("pop");
  assert.deepEqual(pop.map((g) => g.formula), ["H2"]);
  const bleach = G.matchObservation("bleached");
  assert.deepEqual(bleach.map((g) => g.formula), ["Cl2"]);
  assert.throws(() => G.matchObservation("the solution turns purple"), /مفيش اختبار/);
});

test("unknown gases and empty text are refused", () => {
  assert.throws(() => G.testFor("Ne"), /مش في الجدول/);
  assert.throws(() => G.testFor(""), /اكتب صيغة الغاز/);
  assert.throws(() => G.matchObservation(""), /اكتب اللي حصل/);
});

test("the flame colour of each ion, and back again", () => {
  assert.equal(G.flameColour("Na").colour, "yellow");
  assert.equal(G.flameColour("na").colourAr, "أصفر");
  assert.equal(G.flameColour("K").colour, "lilac");
  assert.equal(G.flameColour("Cu").colour, "blue-green");
  assert.deepEqual(G.ionFromFlame("lilac").map((x) => x.ion), ["K"]);
  assert.deepEqual(G.ionFromFlame("brick red").map((x) => x.ion), ["Ca"]);
  assert.deepEqual(G.ionFromFlame("crimson red").map((x) => x.ion), ["Li"]);
  assert.throws(() => G.flameColour("Fe"), /جدول ألوان اللهب/);
  assert.throws(() => G.ionFromFlame("green"), /مفيش أيون/);
});

test("every entry in both tables is complete", () => {
  const gases = Object.keys(G.GASES);
  assert.equal(gases.length, 8);
  for (const k of gases) {
    const t = G.testFor(k);
    assert.ok(t.name && t.test && t.result, `${k} has a name, a test and a result`);
  }
  const flames = G.allFlames();
  assert.equal(flames.length, 6);
  for (const f of flames) assert.ok(f.name && f.colour && f.colourAr, `${f.ion} is complete`);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.GasAndFlameTests, "object");
  assert.equal(context.GasAndFlameTests.testFor("O2").name, "oxygen");
});