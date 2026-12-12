// Amer Karim Gas and Flame Tests - naming a gas from its test, and a metal from the colour it burns (no DOM)
(function (root) {
  'use strict';

  var GASES = {
    'O2':   { name: 'oxygen', test: 'a glowing splint put into the gas', result: 'the splint relights' },
    'H2':   { name: 'hydrogen', test: 'a lighted splint put into the gas', result: 'a squeaky pop' },
    'CO2':  { name: 'carbon dioxide', test: 'bubbling the gas through limewater', result: 'the limewater turns milky' },
    'Cl2':  { name: 'chlorine', test: 'damp blue litmus paper held in the gas', result: 'the paper is bleached white' },
    'NH3':  { name: 'ammonia', test: 'damp red litmus paper held in the gas', result: 'the paper turns blue' },
    'SO2':  { name: 'sulfur dioxide', test: 'the gas shaken with acidified potassium dichromate', result: 'the orange solution turns green' },
    'HCl':  { name: 'hydrogen chloride', test: 'damp blue litmus and a rod dipped in ammonia held near it', result: 'the litmus turns red and white fumes form' },
    'H2O':  { name: 'water vapour', test: 'the vapour passed over anhydrous copper sulfate', result: 'the white powder turns blue' }
  };

  // The flame colour each metal ion gives, and the ion behind each colour.
  var FLAME = {
    'Li':  { name: 'lithium', colour: 'crimson red' },
    'Na':  { name: 'sodium', colour: 'yellow' },
    'K':   { name: 'potassium', colour: 'lilac' },
    'Ca':  { name: 'calcium', colour: 'brick red' },
    'Cu':  { name: 'copper', colour: 'blue-green' },
    'Ba':  { name: 'barium', colour: 'apple green' }
  };

  var FLAME_AR = {
    'crimson red': 'أحمر قرمزي',
    'yellow': 'أصفر',
    'lilac': 'بنفسجي فاتح',
    'brick red': 'أحمر طوبي',
    'blue-green': 'أزرق مخضر',
    'apple green': 'أخضر تفاحي'
  };

  function key(v) {
    var s = String(v === undefined || v === null ? '' : v).trim();
    if (!s) throw new Error('اكتب صيغة الغاز');
    var found = Object.keys(GASES).filter(function (k) { return k.toLowerCase() === s.toLowerCase(); })[0];
    if (!found) {
      var byName = Object.keys(GASES).filter(function (k) { return GASES[k].name.toLowerCase() === s.toLowerCase(); })[0];
      if (!byName) throw new Error('الغاز ' + s + ' مش في الجدول (المتاح: ' + Object.keys(GASES).join(', ') + ')');
      return byName;
    }
    return found;
  }

  // The test for one gas, and what a positive result looks like.
  function testFor(gas) {
    var k = key(gas);
    return { formula: k, name: GASES[k].name, test: GASES[k].test, result: GASES[k].result };
  }

  // Which gases the words of an observation point at, which is how a question written in words gets answered.
  function matchObservation(text) {
    var s = String(text === undefined || text === null ? '' : text).trim().toLowerCase();
    if (!s) throw new Error('اكتب اللي حصل في التجربة');
    var hits = Object.keys(GASES).filter(function (k) {
      return GASES[k].test.toLowerCase().indexOf(s) >= 0 || GASES[k].result.toLowerCase().indexOf(s) >= 0;
    });
    if (hits.length === 0) throw new Error('مفيش اختبار في الجدول فيه الكلام ده');
    return hits.map(function (k) { return { formula: k, name: GASES[k].name, result: GASES[k].result }; });
  }

  function flameColour(ion) {
    var s = String(ion === undefined || ion === null ? '' : ion).trim();
    var fixed = s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    if (!FLAME[fixed]) throw new Error('الأيون ' + s + ' مش في جدول ألوان اللهب');
    return { ion: fixed, name: FLAME[fixed].name, colour: FLAME[fixed].colour, colourAr: FLAME_AR[FLAME[fixed].colour] };
  }

  // The ion behind a flame colour, for a question that gives the colour and asks what is there.
  function ionFromFlame(colour) {
    var s = String(colour === undefined || colour === null ? '' : colour).trim().toLowerCase();
    if (!s) throw new Error('اكتب لون اللهب');
    var hits = Object.keys(FLAME).filter(function (k) { return FLAME[k].colour === s; });
    if (hits.length === 0) throw new Error('مفيش أيون في الجدول بيدي اللون ده');
    return hits.map(function (k) { return { ion: k, name: FLAME[k].name }; });
  }

  function allFlames() {
    return Object.keys(FLAME).map(function (k) {
      return { ion: k, name: FLAME[k].name, colour: FLAME[k].colour, colourAr: FLAME_AR[FLAME[k].colour] };
    });
  }

  var api = {
    GASES: GASES,
    FLAME: FLAME,
    testFor: testFor,
    matchObservation: matchObservation,
    flameColour: flameColour,
    ionFromFlame: ionFromFlame,
    allFlames: allFlames
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.GasAndFlameTests = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);