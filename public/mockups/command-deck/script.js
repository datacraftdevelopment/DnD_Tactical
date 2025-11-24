(function () {
  const data = window.commandDeckData;
  if (!data) {
    console.error('Command Deck mock data missing');
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const portrait = $('#portrait-image');
  portrait.src = data.character.portrait;
  portrait.alt = `${data.character.name} portrait`;

  $('#character-name').textContent = data.character.name;
  $('#character-meta').textContent = data.character.classLevel;

  const inspirationToggle = $('#inspiration-toggle');
  const inspirationIndicator = inspirationToggle.querySelector('.indicator');
  function renderInspiration(active) {
    inspirationToggle.setAttribute('aria-checked', active ? 'true' : 'false');
    inspirationIndicator.classList.toggle('active', Boolean(active));
    $('#inspiration-ring').style.borderColor = active ? '#2ff0e0' : 'rgba(255,255,255,0.18)';
  }
  renderInspiration(data.character.inspiration);
  inspirationToggle.addEventListener('click', () => {
    const isActive = inspirationToggle.getAttribute('aria-checked') === 'true';
    renderInspiration(!isActive);
  });

  const conditionList = $('#condition-list');
  data.character.conditions.forEach((condition) => {
    const chip = document.createElement('div');
    chip.className = `chip${condition.type === 'buff' ? ' buff' : condition.type === 'debuff' ? ' debuff' : ''}`;
    chip.textContent = condition.label;
    conditionList.appendChild(chip);
  });

  const stanceButtons = $('#stance-buttons');
  data.character.stances.forEach((stance) => {
    const button = document.createElement('button');
    button.className = `stance${stance.active ? ' active' : ''}`;
    button.textContent = stance.label;
    button.dataset.stance = stance.id;
    button.addEventListener('click', () => {
      const isActive = button.classList.toggle('active');
      stance.active = isActive;
    });
    stanceButtons.appendChild(button);
  });

  const hp = data.vitals.hp;
  const hpPercent = Math.min(100, (hp.current / hp.max) * 100);
  $('#hp-core').style.width = `${hpPercent}%`;
  $('#hp-temp').style.width = `${Math.min(100, (hp.temp / hp.max) * 100)}%`;
  $('#hp-text').textContent = `HP ${hp.current} / ${hp.max} · Temp ${hp.temp}`;
  $('#proficiency').textContent = `Proficiency Bonus ${data.vitals.proficiency}`;

  const slotList = $('#spell-slots');
  data.spellSlots.forEach((slot) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = slot.label;
    item.appendChild(label);
    if (slot.infinite) {
      const inf = document.createElement('span');
      inf.className = 'infinite';
      inf.textContent = '∞';
      item.appendChild(inf);
    } else {
      const pips = document.createElement('span');
      pips.className = 'pips';
      const remaining = slot.total - slot.used;
      const filled = Array.from({ length: remaining }, () => '●').join(' ');
      const spent = Array.from({ length: slot.used }, () => '○').join(' ');
      pips.textContent = [filled, spent].filter(Boolean).join(' ');
      item.appendChild(pips);
    }
    slotList.appendChild(item);
  });

  const abilityContainer = $('#limited-abilities');
  data.limitedAbilities.forEach((ability) => {
    const holder = document.createElement('div');
    holder.className = 'ability';
    const name = document.createElement('div');
    name.className = 'ability-name';
    name.textContent = ability.name;
    const charges = document.createElement('div');
    charges.className = 'charges';
    const filled = Array.from({ length: ability.remaining }, () => '●').join(' ');
    const spent = Array.from({ length: ability.charges - ability.remaining }, () => '○').join(' ');
    charges.textContent = [filled, spent].filter(Boolean).join(' ');
    holder.appendChild(name);
    holder.appendChild(charges);
    abilityContainer.appendChild(holder);
  });

  const restButtons = $$('.rest');
  restButtons.forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.add('confirm');
      button.textContent = button.dataset.rest === 'short' ? 'Short Rest Ready' : 'Long Rest Ready';
      setTimeout(() => {
        button.classList.remove('confirm');
        button.textContent = button.dataset.rest === 'short' ? 'Short Rest' : 'Long Rest';
      }, 1500);
    });
  });

  const actionStack = $('#action-stack');
  data.actionSections.forEach((section) => {
    const block = document.createElement('article');
    block.className = `action-block ${section.key}${section.layout === 'placeholder' ? ' disabled' : ''}`;
    const header = document.createElement('header');
    const icon = document.createElement('span');
    icon.className = 'glyph';
    icon.textContent = section.icon;
    const title = document.createElement('span');
    title.textContent = section.title;
    const meta = document.createElement('span');
    meta.className = 'meta';
    meta.textContent = section.meta || '';
    header.appendChild(icon);
    header.appendChild(title);
    header.appendChild(meta);
    block.appendChild(header);

    if (section.layout === 'placeholder') {
      const placeholder = document.createElement('div');
      placeholder.className = 'actions placeholder';
      const p = document.createElement('p');
      p.textContent = section.message;
      placeholder.appendChild(p);
      block.appendChild(placeholder);
    } else if (section.layout === 'chips') {
      const chipWrap = document.createElement('div');
      chipWrap.className = 'actions chips';
      section.actions.forEach((action) => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = action.label;
        chipWrap.appendChild(chip);
      });
      block.appendChild(chipWrap);
    } else {
      const container = document.createElement('div');
      container.className = section.layout === 'cards' ? 'action-card' : 'actions';
      section.actions.forEach((action) => {
        const button = document.createElement('button');
        button.className = `action-pad${action.highlight ? ' hot' : ''}`;
        button.dataset.actionId = action.id;

        const main = document.createElement('div');
        main.className = 'action-main';
        const heading = document.createElement('h2');
        heading.textContent = action.label;
        const summary = document.createElement('p');
        summary.textContent = action.summary || '';
        main.appendChild(heading);
        main.appendChild(summary);

        const side = document.createElement('div');
        side.className = 'action-side';
        if (action.icon) {
          const iconSpan = document.createElement('span');
          iconSpan.className = 'pad-icon';
          iconSpan.textContent = action.icon;
          side.appendChild(iconSpan);
        }
        if (action.meta) {
          const metaSpan = document.createElement('span');
          metaSpan.className = 'pad-meta';
          metaSpan.textContent = action.meta;
          side.appendChild(metaSpan);
        }

        button.appendChild(main);
        button.appendChild(side);
        button.addEventListener('click', () => handleActionClick(action, button));
        container.appendChild(button);

        if (action.roll || action.total) {
          const summaryRow = document.createElement('div');
          summaryRow.className = 'action-summary';
          (action.roll || []).forEach((die) => {
            const dieSpan = document.createElement('span');
            dieSpan.className = 'die';
            dieSpan.textContent = die;
            summaryRow.appendChild(dieSpan);
          });
          if (action.total) {
            const totalSpan = document.createElement('span');
            totalSpan.textContent = action.total;
            summaryRow.appendChild(totalSpan);
          }
          container.appendChild(summaryRow);
        }
      });
      block.appendChild(container);
    }

    actionStack.appendChild(block);
  });

  function handleActionClick(action, button) {
    button.classList.add('executed');
    const history = $('#roll-history');
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    history.textContent = `${action.label} queued @ ${timestamp}`;
    setTimeout(() => button.classList.remove('executed'), 900);
  }

  const tabsContainer = $('#log-tabs');
  data.logTabs.forEach((tabLabel, index) => {
    const tabButton = document.createElement('button');
    tabButton.className = `tab${index === 0 ? ' active' : ''}`;
    tabButton.textContent = tabLabel;
    tabButton.addEventListener('click', () => setActiveTab(tabLabel, tabButton));
    tabsContainer.appendChild(tabButton);
  });

  const logEntries = $('#log-entries');
  function renderLog(entries) {
    logEntries.innerHTML = '';
    entries.forEach((entry) => {
      const article = document.createElement('article');
      article.className = 'turn';
      const header = document.createElement('header');
      header.textContent = entry.header;
      article.appendChild(header);
      const list = document.createElement('ul');
      entry.lines.forEach((line) => {
        const li = document.createElement('li');
        const tag = document.createElement('span');
        tag.className = `tag ${line.className || ''}`.trim();
        tag.textContent = line.tag;
        li.appendChild(tag);
        li.append(line.text);
        list.appendChild(li);
      });
      article.appendChild(list);
      logEntries.appendChild(article);
    });
  }
  renderLog(data.logEntries);

  function setActiveTab(tabLabel, button) {
    $$('.tab').forEach((tab) => tab.classList.remove('active'));
    button.classList.add('active');
    if (tabLabel === 'Combat Log') {
      renderLog(data.logEntries);
    } else {
      logEntries.innerHTML = '';
      const placeholder = document.createElement('article');
      placeholder.className = 'turn';
      const header = document.createElement('header');
      header.textContent = tabLabel;
      const ul = document.createElement('ul');
      const li = document.createElement('li');
      li.textContent = 'Sample data not available for this tab in the mock.';
      ul.appendChild(li);
      placeholder.appendChild(header);
      placeholder.appendChild(ul);
      logEntries.appendChild(placeholder);
    }
  }

  const rollModes = $('#roll-modes');
  data.dice.modes.forEach((mode) => {
    const button = document.createElement('button');
    button.className = `mode${mode.active ? ' active' : ''}`;
    button.textContent = mode.label;
    button.addEventListener('click', () => {
      $$('.mode').forEach((m) => m.classList.remove('active'));
      button.classList.add('active');
    });
    rollModes.appendChild(button);
  });

  const diceTray = $('#dice-tray');
  data.dice.dice.forEach((die) => {
    const dieDiv = document.createElement('div');
    dieDiv.className = 'die';
    dieDiv.textContent = die;
    diceTray.appendChild(dieDiv);
  });
  const rollButton = document.createElement('button');
  rollButton.className = 'primary';
  rollButton.textContent = 'Roll';
  rollButton.addEventListener('click', () => {
    const roll = Math.floor(Math.random() * 20) + 1;
    $('#roll-history').textContent = `Manual roll: ${roll}`;
  });
  diceTray.appendChild(rollButton);

  $('#roll-history').textContent = data.dice.lastRoll;

  const chatSend = $('#chat-send');
  const chatInput = $('#chat-input');
  chatSend.addEventListener('click', () => {
    const value = chatInput.value.trim();
    if (!value) return;
    const newEntry = {
      header: 'Command Deck',
      lines: [{ tag: 'Note', className: 'total', text: value }]
    };
    renderLog([newEntry, ...data.logEntries]);
    chatInput.value = '';
  });
})();
