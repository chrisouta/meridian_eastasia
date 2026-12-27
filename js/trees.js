// Where every tree and plant of the East Asia museum stands: [x, y, z, turn, size]. greenery.js plants them, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function planting() { const r = rnd(23), pine = [], maple = [], ced = []; for (const s of [-1, 1]) for (const [x, z, k, t] of [[14.5, 77, .9, 1], [21.5, 72.5, 1.0, 0], [33.5, 44, 1.1, 0], [41, 51, 1.1, 1], [34.5, 59, 1.05, 0], [47, 63, 1.2, 0], [36, 73, 1.1, 1], [50, 78, 1.15, 2], [55, 47, 1.15, 0], [57, 30, 1.0, 2]]) [pine, maple, ced][t].push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  const far = Array.from({ length: 10 }, (_, i) => [61 + r() * 9, -.3, -30 + i * 3.4, r() * 6.28, 1.0 + r() * .25]);
  return [['pine', 'P', pine], ['maple', 'P', maple], ['cedar', 'P', ced], ['shrub', 'P', POTS.P.map(([x, z], i) => [x, .72, z, i * 1.7, .62])], ['pachira', 'V', POTS.V.map(([x, z], i) => [x, .6, z, i * 1.7, .95])],
    ['pine', 'CY', [[-8.9, .0, 4.6, .6, .62]]], ['fern', 'CY', [[-9.6, .05, -5.2, 0, .9], [-3.9, .05, -7.0, 1, .8], [-6.0, .05, -4.9, 2, .9], [-9.9, .05, -7.8, 3, .8], [-5.4, .05, -9.4, 4, .9]]], ['shrub', 'CY', [[-4.4, 0, 5.6, 1, .5], [11.9, -.1, 7.6, 2, .5]]], ['maple', 'CY', [[10.9, -.1, 7.4, 2.2, .5]]],
    ['pine', 'KY', [[4.9, .1, -48.1, 1.4, .72], [-11.0, .1, -58.6, 3.0, .6]]], ['maple', 'KY', [[-11.6, -.05, -46.0, .4, .6]]], ['maple', 'JY', [[51.8, -.05, -18.4, 1.2, .56], ...far.filter((_, i) => i % 3 === 1)]], ['pine', 'JY', [[48.4, -.05, -9.6, .3, .5]]], ['cedar', 'JY', far.filter((_, i) => i % 3 !== 1)], ['fern', 'JY', [[42.0, .05, -20.4, 0, .6], [52.4, .05, -16.8, 2, .7], [47.0, .1, -9.8, 1, .6]]]]; }
export const POTS = { P: [[-12.2, 24.4], [12.2, 24.4]], V: [[-12.2, 14.0], [-12.2, 21.0], [2.9, 13.9], [-2.9, 13.9]] };
// how thick a trunk is where people walk, for size 1
export const TRUNK = { pine: .2, oak2: .24, cedar: .35, maple: .16 };
