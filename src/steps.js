// The lobby is a step flow: game, character, host or join, then play.
// Each screen shows the same bar so the player knows where they are.
export const FLOW = [
  {id: 'game', label: 'Game', route: 'games'},
  {id: 'player', label: 'Player', route: 'games'},
  {id: 'hostjoin', label: 'Host or Join', route: 'games'},
  {id: 'play', label: 'Play', route: null},
];

// Older step names still map to the matching step.
const ALIASES = {trainer: 'player', mode: 'hostjoin'};

export function flowSteps(current) {
  const id = ALIASES[current] || current;
  const index = Math.max(0, FLOW.findIndex(step => step.id === id));
  return `<ol class="steps" aria-label="Lobby steps">
    ${FLOW.map((step, i) => {
      // Character creation comes before the game menu, so no step is marked done there.
      const state = current === 'trainer'
        ? (step.id === 'player' ? 'now' : 'todo')
        : i < index ? 'done' : i === index ? 'now' : 'todo';
      const inner = `<span class="step-num" aria-hidden="true">${state === 'done' ? '✓' : i + 1}</span><span class="step-label">${step.label}</span>`;
      return `<li class="step is-${state}">${state === 'done' && step.route
        ? `<button class="step-btn" type="button" data-route="${step.route}">${inner}</button>`
        : `<span class="step-btn"${state === 'now' ? ' aria-current="step"' : ''}>${inner}</span>`}</li>`;
    }).join('')}
  </ol>`;
}
