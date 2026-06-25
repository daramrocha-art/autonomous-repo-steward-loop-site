(() => {
  const form = document.querySelector('[data-pilot-form]');
  const status = document.querySelector('[data-pilot-status]');
  const issueUrl = 'https://github.com/daramrocha-art/autonomous-repo-steward-loop-site/issues/new';

  if (!form) {
    return;
  }

  function field(name) {
    const input = form.elements.namedItem(name);
    return input ? String(input.value || '').trim() : '';
  }

  function remember(request) {
    const existing = JSON.parse(window.localStorage.getItem('repoStewardPilotRequests') || '[]');
    existing.push(request);
    window.localStorage.setItem('repoStewardPilotRequests', JSON.stringify(existing.slice(-20)));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const request = {
      timestamp: new Date().toISOString(),
      source: field('source') || 'public-site',
      repo: field('repo'),
      pilot_interest: field('pilot_interest'),
      contact: field('contact')
    };

    remember(request);

    const title = `Pilot request: ${request.repo || 'repo steward'}`;
    const body = [
      '## Request a one-PR repo steward pilot',
      '',
      `- Timestamp: ${request.timestamp}`,
      `- Source surface: ${request.source}`,
      `- Repo / pilot interest: ${request.repo || '(not provided)'}`,
      `- Contact / callback route: ${request.contact || '(not provided)'}`,
      '',
      '### Notes',
      request.pilot_interest || '(not provided)'
    ].join('\n');

    const url = `${issueUrl}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Opening a prefilled GitHub issue so your pilot request is measurable.';
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
