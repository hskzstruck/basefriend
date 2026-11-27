const eventPanels = [...document.querySelectorAll('[data-event-panel]')];

function selectEventTab(name) {
  eventPanels.forEach((panel) => {
    const active = panel.dataset.eventPanel === name;
    panel.classList.toggle('is-active', active);
    panel.setAttribute('aria-hidden', String(!active));
    panel.inert = !active;
  });
}

document.querySelectorAll('[data-event-tab]').forEach((tab) => {
  tab.addEventListener('click', () => selectEventTab(tab.dataset.eventTab));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextName = tab.dataset.eventTab === 'popup' ? 'photozone' : 'popup';
    selectEventTab(nextName);
    eventPanels.find((panel) => panel.dataset.eventPanel === nextName)
      ?.querySelector('[aria-selected="true"]')?.focus();
  });
});
