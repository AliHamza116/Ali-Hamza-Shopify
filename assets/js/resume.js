/* Independent of the FAQ tabs and the shared page interactions. */
(() => {
  const resume = document.getElementById('resume');
  if (!resume) return;

  const tabs = [...resume.querySelectorAll('[role="tab"]')];
  const selectTab = selected => {
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowDown') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowUp') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      selectTab(next);
      next.focus({ preventScroll: true });
    });
  });

  // Skill names are available on hover, keyboard focus, and touch devices.
  resume.querySelectorAll('.resume-skill').forEach(skill => {
    const reset = () => skill.classList.remove('tooltip-dismissed');
    skill.addEventListener('pointerenter', reset);
    skill.addEventListener('focus', reset);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      resume.querySelectorAll('.resume-skill').forEach(skill => skill.classList.add('tooltip-dismissed'));
    }
  });
})();
