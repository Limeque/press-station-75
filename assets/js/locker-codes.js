(() => {
  const entries = Array.isArray(window.LOCKER_CODES) ? window.LOCKER_CODES : [];
  const search = document.querySelector('#search');
  const gameFilter = document.querySelector('#game-filter');
  const platformFilter = document.querySelector('#platform-filter');
  const statusFilter = document.querySelector('#status-filter');
  const results = document.querySelector('#code-results');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-state');
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const clean = value => String(value ?? '').trim();
  const isExpired = item => {
    if (!item.expiresAt) return false;
    const date = new Date(`${item.expiresAt}T23:59:59`);
    return !Number.isNaN(date.valueOf()) && date < new Date();
  };
  const unique = list => [...new Set(list.flatMap(value => Array.isArray(value) ? value : [value]).map(clean).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const addOptions = (select, values) => values.forEach(value => {
    const option = document.createElement('option'); option.value = value; option.textContent = value; select.append(option);
  });
  addOptions(gameFilter, unique(entries.map(item => item.game)));
  addOptions(platformFilter, unique(entries.map(item => item.platforms || [])));

  function makeCard(item) {
    const expired = isExpired(item);
    const card = document.createElement('article'); card.className = `code-card${expired ? ' is-expired' : ''}`;
    const top = document.createElement('div'); top.className = 'code-card-top';
    const game = document.createElement('span'); game.className = 'code-game'; game.textContent = clean(item.game);
    const state = document.createElement('span'); state.className = `status-pill${expired ? ' status-expired' : ''}`; state.textContent = expired ? 'Expired' : 'Listed';
    top.append(game, state);
    const title = document.createElement('h2'); title.textContent = clean(item.title || 'Code');
    const reward = document.createElement('p'); reward.className = 'code-reward'; reward.textContent = clean(item.reward);
    const codeLabel = document.createElement('span'); codeLabel.className = 'detail-label'; codeLabel.textContent = 'Code';
    const codeRow = document.createElement('div'); codeRow.className = 'code-value-row';
    const code = document.createElement('code'); code.className = 'code-value'; code.textContent = clean(item.code);
    const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'copy-button'; copy.textContent = 'Copy'; copy.setAttribute('aria-label', `Copy code ${clean(item.code)}`);
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(clean(item.code)); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Select code'; }
      window.setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
    });
    codeRow.append(code, copy);
    const details = document.createElement('dl'); details.className = 'code-details';
    const addDetail = (label, value) => {
      if (!value || (Array.isArray(value) && value.length === 0)) return;
      const dt = document.createElement('dt'); dt.textContent = label;
      const dd = document.createElement('dd'); dd.textContent = Array.isArray(value) ? value.join(', ') : value;
      details.append(dt, dd);
    };
    addDetail('Platform', item.platforms);
    addDetail('Expires', item.expiresAt || 'Not listed');
    addDetail('Checked', item.verifiedAt);
    const source = document.createElement('a'); source.className = 'source-link'; source.textContent = 'View source ↗'; source.target = '_blank'; source.rel = 'noopener noreferrer';
    try {
      const url = new URL(item.sourceUrl);
      if (url.protocol === 'https:') source.href = url.href;
      else source.remove();
    } catch { source.remove(); }
    const footer = document.createElement('div'); footer.className = 'code-card-footer';
    footer.append(details); if (source.isConnected || source.href) footer.append(source);
    card.append(top, title, reward, codeLabel, codeRow, footer);
    return card;
  }

  function render() {
    const q = clean(search.value).toLocaleLowerCase();
    const selectedGame = gameFilter.value;
    const selectedPlatform = platformFilter.value;
    const selectedStatus = statusFilter.value;
    const filtered = entries.filter(item => {
      const expired = isExpired(item);
      const searchable = [item.game, item.title, item.code, item.reward, item.platforms, item.notes].flat().join(' ').toLocaleLowerCase();
      return (!q || searchable.includes(q)) && (!selectedGame || item.game === selectedGame) && (!selectedPlatform || (item.platforms || []).includes(selectedPlatform)) && (selectedStatus === 'all' || (selectedStatus === 'expired' ? expired : !expired));
    });
    results.replaceChildren(...filtered.map(makeCard));
    const activeCount = filtered.filter(item => !isExpired(item)).length;
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'listing' : 'listings'}${selectedStatus === 'all' ? ` · ${activeCount} active` : ''}`;
    empty.hidden = filtered.length !== 0;
    if (entries.length === 0) { count.textContent = '0 verified listings'; empty.hidden = false; }
  }
  [search, gameFilter, platformFilter, statusFilter].forEach(control => control.addEventListener('input', render));
  render();
})();
