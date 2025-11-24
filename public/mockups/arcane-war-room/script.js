(function () {
  const data = window.arcaneWarRoomData;
  if (!data) {
    console.error('Arcane War Room mock data missing');
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  $('#war-room-portrait').src = data.character.portrait;
  $('#war-room-name').textContent = data.character.name;
  $('#war-room-meta').textContent = data.character.classLevel;

  const conditions = $('#war-room-conditions');
  if (data.character.inspiration) {
    const inspirationGlyph = document.createElement('span');
    inspirationGlyph.className = 'glyph';
    inspirationGlyph.setAttribute('aria-label', 'Inspiration active');
    inspirationGlyph.textContent = '✷';
    conditions.appendChild(inspirationGlyph);
  }
  data.character.conditions.forEach((condition) => {
    const rune = document.createElement('div');
    rune.className = `rune${condition.tone === 'buff' ? ' buff' : condition.tone === 'debuff' ? ' debuff' : ''}`;
    rune.textContent = condition.label;
    conditions.appendChild(rune);
  });

  const pulse = $('#momentum-pulse');
  pulse.style.width = `${data.momentum.percentage}%`;
  $('#momentum-caption').textContent = data.momentum.bias;

  $('#dais-glyph').textContent = data.dais.glyph;
  const daisFloor = $('#dais-floor');
  data.dais.rings.forEach((ring) => {
    const ringEl = document.createElement('div');
    ringEl.className = `sigil-ring ${ring.key}`;
    const label = document.createElement('span');
    label.textContent = ring.label;
    const sigilWrap = document.createElement('div');
    sigilWrap.className = 'sigils';
    ring.sigils.forEach((sigil) => {
      const button = document.createElement('button');
      button.className = `sigil${sigil.state ? ` ${sigil.state}` : ''}`;
      button.textContent = sigil.label;
      button.dataset.sigilId = sigil.id;
      button.addEventListener('click', () => handleSigilClick(button, sigil));
      sigilWrap.appendChild(button);
    });
    ringEl.appendChild(label);
    ringEl.appendChild(sigilWrap);
    daisFloor.appendChild(ringEl);
  });

  const daisRoll = $('#dais-roll');
  function renderRoll(roll) {
    daisRoll.innerHTML = '';
    (roll.dice || []).forEach((die) => {
      const span = document.createElement('span');
      span.className = 'die';
      span.textContent = die;
      daisRoll.appendChild(span);
    });
    if (roll.total) {
      const total = document.createElement('span');
      total.className = 'total';
      total.textContent = roll.total;
      daisRoll.appendChild(total);
    }
  }
  renderRoll(data.dais.roll);

  function handleSigilClick(button, sigil) {
    $$('.sigil').forEach((other) => other.classList.remove('engaged'));
    button.classList.add('engaged');
    renderRoll({
      dice: ['🎲 1d20 +5'],
      total: `${sigil.label} primed`
    });
  }

  const ledgerFilters = $('#ledger-filters');
  let activeFilter = data.ledger.filters[0];
  data.ledger.filters.forEach((filterLabel, index) => {
    const filterButton = document.createElement('button');
    filterButton.className = `filter${index === 0 ? ' active' : ''}`;
    filterButton.textContent = filterLabel;
    filterButton.addEventListener('click', () => {
      activeFilter = filterLabel;
      $$('.filter').forEach((btn) => btn.classList.remove('active'));
      filterButton.classList.add('active');
      renderLedger();
    });
    ledgerFilters.appendChild(filterButton);
  });

  const ledgerEntries = $('#ledger-entries');
  function renderLedger() {
    ledgerEntries.innerHTML = '';
    const filtered = data.ledger.entries.filter((entry) => {
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Reactions') return entry.type === 'reaction';
      return entry.lines.some((line) => line.tone === activeFilter.toLowerCase());
    });
    filtered.forEach((entry) => {
      const art = document.createElement('article');
      art.className = `entry ${entry.type}`;
      const header = document.createElement('div');
      header.className = 'entry-header';
      const round = document.createElement('span');
      round.className = 'round';
      round.textContent = entry.round;
      const title = document.createElement('span');
      title.className = 'title';
      title.textContent = entry.title;
      header.appendChild(round);
      header.appendChild(title);
      art.appendChild(header);

      const list = document.createElement('ul');
      entry.lines.forEach((line) => {
        const li = document.createElement('li');
        if (line.badge) {
          const badge = document.createElement('span');
          badge.className = `badge ${line.tone || ''}`.trim();
          badge.textContent = line.badge;
          li.appendChild(badge);
        }
        li.append(line.text || line.summary || '');
        if (line.summary) li.className = 'summary';
        list.appendChild(li);
      });
      art.appendChild(list);
      ledgerEntries.appendChild(art);
    });
  }
  renderLedger();

  $('#ledger-search').addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();
    $$('#ledger-entries .entry').forEach((entryEl) => {
      const text = entryEl.textContent.toLowerCase();
      entryEl.style.opacity = text.includes(query) ? '1' : '0.3';
    });
  });

  const resourceVials = $('#resource-vials');
  data.resources.spellSlots.forEach((slot) => {
    const vial = document.createElement('div');
    vial.className = 'vial';
    const label = document.createElement('span');
    label.className = 'label';
    label.textContent = slot.label;
    const container = document.createElement('div');
    container.className = `container${slot.total === 0 ? ' empty' : ''}`;
    if (slot.total > 0) {
      const liquid = document.createElement('div');
      liquid.className = 'liquid';
      const height = slot.total === 0 ? 0 : Math.round((slot.current / slot.total) * 100);
      liquid.style.height = `${height}%`;
      container.appendChild(liquid);
    }
    const count = document.createElement('span');
    count.className = slot.current ? 'count' : 'count dim';
    count.textContent = slot.total ? `${slot.current} / ${slot.total}` : `${slot.current}`;

    vial.appendChild(label);
    vial.appendChild(container);
    vial.appendChild(count);
    resourceVials.appendChild(vial);
  });

  const stonesWrap = document.createElement('div');
  stonesWrap.className = 'stones';
  data.resources.stones.forEach((stone) => {
    const stoneEl = document.createElement('div');
    stoneEl.className = `stone${stone.state ? ` ${stone.state}` : ''}`;
    stoneEl.textContent = stone.label;
    stoneEl.addEventListener('click', () => {
      stoneEl.classList.toggle('active');
    });
    stonesWrap.appendChild(stoneEl);
  });
  resourceVials.appendChild(stonesWrap);

  const restGlyphs = $('#rest-glyphs');
  data.resources.rests.forEach((rest) => {
    const button = document.createElement('button');
    button.className = 'glyph-button';
    button.textContent = rest.label;
    button.dataset.rest = rest.id;
    button.addEventListener('click', () => {
      button.classList.toggle('charged');
    });
    restGlyphs.appendChild(button);
  });

  const advOrb = $('#adv-orb');
  data.resources.advantageModes.forEach((mode) => {
    const facet = document.createElement('div');
    facet.className = `facet${mode.active ? ' active' : ''}`;
    facet.textContent = mode.label;
    facet.addEventListener('click', () => {
      $$('#adv-orb .facet').forEach((el) => el.classList.remove('active'));
      facet.classList.add('active');
    });
    advOrb.appendChild(facet);
  });

  const dicePanel = $('#dice-panel');
  const queue = document.createElement('span');
  queue.textContent = data.resources.queue;
  const invokeButton = document.createElement('button');
  invokeButton.className = 'invoke';
  invokeButton.textContent = 'Roll Sigil';
  invokeButton.addEventListener('click', () => {
    renderRoll({ dice: ['🎲 2d10 +3'], total: 'Mock result: 17' });
  });
  dicePanel.appendChild(queue);
  dicePanel.appendChild(invokeButton);

  const incantationInput = $('#incantation-input');
  incantationInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
      renderRoll({ dice: ['🔮 Incantation'], total: `"${event.target.value}" acknowledged` });
      event.target.value = '';
    }
  });
})();
