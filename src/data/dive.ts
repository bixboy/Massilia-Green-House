/** Profondeurs min/max publiées sur massiliaplongee.fr (pages des sites, lues le 22/12/2026) */
export const diveSites = [
  { name: 'Baptême', place: 'Première plongée', from: 0, to: 6 },
  { name: 'Le Chaouen', place: 'Épave, île du Planier', from: 15, to: 34 },
  { name: 'Le Liban', place: 'Épave, île Maïre', from: 27, to: 34 },
  { name: 'Les Moyades', place: 'Tombant, île de Riou', from: 0, to: 45 },
  { name: 'La Drôme', place: 'Épave, rade sud', from: 44, to: 53 },
];

export const maxDepth = Math.max(...diveSites.map(({ to }) => to));
