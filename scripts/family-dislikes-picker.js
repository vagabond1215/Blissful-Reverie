;(function (global) {
  const types = {
    ingredient: 'Ingredient',
    category: 'Ingredient category',
    'meal-category': 'Meal category',
    recipe: 'Meal',
  };
  const signature = (token) => `${token.kind}:${token.key}`;

  const create = ({ catalog, getTokens, saveTokens }) => {
    let dialog;
    let search;
    let list;
    let status;
    let session;

    const renderResults = () => {
      const choices = global.BlissfulFamilyDislikes.searchDislikeCatalog(catalog, search.value);
      const selected = new Set(getTokens(session.member).map(signature));
      list.replaceChildren();
      const fragment = document.createDocumentFragment();
      const limit = search.value.trim() ? 30 : 8;
      let shown = 0;
      Object.entries(types).forEach(([kind, type]) => {
        const matching = choices.filter((token) => token.kind === kind);
        if (!matching.length) return;
        const section = document.createElement('section');
        section.className = 'family-dislikes-picker__section';
        const heading = document.createElement('h3');
        heading.textContent = kind === 'category' ? 'Ingredient categories'
          : kind === 'meal-category' ? 'Meal categories' : `${type}s`;
        section.append(heading);
        matching.slice(0, limit).forEach((token) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'family-dislikes-picker__choice';
          button.textContent = token.label;
          button.setAttribute('aria-label', `${token.label} (${type})`);
          button.setAttribute('aria-pressed', String(selected.has(signature(token))));
          button.addEventListener('click', () => {
            const current = getTokens(session.member);
            const removing = current.some((entry) => signature(entry) === signature(token));
            const next = removing
              ? current.filter((entry) => signature(entry) !== signature(token))
              : [...current, token];
            if (session.update(next)) {
              button.setAttribute('aria-pressed', String(!removing));
              status.textContent = `${token.label} ${removing ? 'removed' : 'added'}.`;
            } else {
              status.textContent = 'Could not save dislikes in this browser.';
            }
          });
          section.append(button);
          shown += 1;
        });
        fragment.append(section);
      });
      list.append(fragment);
      list.scrollTop = 0;
      status.textContent = !choices.length ? 'No matching ingredients, categories, or meals.'
        : choices.length > shown ? `Showing ${shown} of ${choices.length} matches. Type more to narrow your search.`
          : `${shown} ${shown === 1 ? 'match' : 'matches'}.`;
    };

    const open = (member, trigger, update) => {
      if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.className = 'family-dislikes-picker';
        dialog.setAttribute('aria-labelledby', 'family-dislikes-picker-title');
        dialog.innerHTML = `
          <div class="family-dislikes-picker__panel">
            <header class="family-dislikes-picker__header">
              <div><h2 id="family-dislikes-picker-title"></h2><p>Choose an ingredient, food category, or meal. Select it again to remove it.</p></div>
              <button type="button" class="family-dislikes-picker__close" aria-label="Close dislike picker">×</button>
            </header>
            <label class="family-dislikes-picker__search"><span class="sr-only">Search dislikes</span><input type="search" placeholder="Search ingredients, categories, or meals" autocomplete="off" autofocus></label>
            <p class="family-dislikes-picker__status" role="status"></p>
            <div class="family-dislikes-picker__list"></div>
          </div>`;
        search = dialog.querySelector('input');
        list = dialog.querySelector('.family-dislikes-picker__list');
        status = dialog.querySelector('[role="status"]');
        search.addEventListener('input', renderResults);
        dialog.addEventListener('keydown', (event) => {
          // A search input otherwise uses the first Escape to clear its value.
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          dialog.close();
        });
        dialog.querySelector('button').addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => {
          if (dialog.open) return;
          session?.trigger.focus({ preventScroll: true });
          session = null;
          list.replaceChildren();
        });
        document.body.append(dialog);
      }
      session = { member, trigger, update };
      dialog.querySelector('h2').textContent = `Add dislikes for ${member.name}`;
      search.value = '';
      renderResults();
      dialog.showModal();
    };

    const renderField = (member) => {
      const field = document.createElement('div');
      field.className = 'family-member-card__field family-member-card__secondary-field--dislikes';
      const heading = document.createElement('div');
      heading.className = 'family-dislikes__heading';
      const label = document.createElement('span');
      label.textContent = 'Dislikes';
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'family-dislikes__add';
      add.textContent = 'Add';
      add.setAttribute('aria-label', `Add dislikes for ${member.name}`);
      add.setAttribute('aria-haspopup', 'dialog');
      const chips = document.createElement('div');
      chips.className = 'family-dislikes__tokens';
      const feedback = document.createElement('span');
      feedback.setAttribute('role', 'status');

      const renderChips = (tokens) => {
        chips.replaceChildren();
        if (!tokens.length) {
          const empty = document.createElement('span');
          empty.className = 'family-dislikes__empty';
          empty.textContent = 'None';
          chips.append(empty);
        }
        tokens.forEach((token) => {
          const remove = document.createElement('button');
          remove.type = 'button';
          remove.className = 'family-dislikes__token';
          remove.textContent = `${token.label} ×`;
          remove.title = types[token.kind];
          remove.setAttribute('aria-label', `Remove dislike ${token.label} (${types[token.kind]})`);
          remove.addEventListener('click', () => {
            const next = getTokens(member).filter((entry) => signature(entry) !== signature(token));
            if (update(next)) {
              feedback.textContent = `${token.label} removed.`;
              add.focus({ preventScroll: true });
            } else {
              feedback.textContent = 'Could not save dislikes in this browser.';
            }
          });
          chips.append(remove);
        });
      };
      const update = (tokens) => {
        if (!saveTokens(member, tokens)) return false;
        feedback.textContent = '';
        renderChips(tokens);
        return true;
      };
      renderChips(getTokens(member));
      add.addEventListener('click', () => open(member, add, update));
      heading.append(label, add);
      field.append(heading, chips, feedback);
      return field;
    };
    return { renderField, close: () => { if (dialog?.open) dialog.close(); } };
  };
  global.BlissfulFamilyDislikesPicker = { create };
})(window);
