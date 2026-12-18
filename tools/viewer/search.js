const trigger = document.querySelector('#open-search');
const dialog = document.querySelector('#search-dialog');
const input = document.querySelector('#search-query');
const results = document.querySelector('#search-results');
const status = document.querySelector('#search-status');

function excerpt(text, terms) {
    const normalized = text.toLowerCase();
    const matches = terms.map(term => normalized.indexOf(term)).filter(index => index >= 0);
    let start = Math.max(0, (matches.length ? Math.min(...matches) : 0) - 36);
    if (start && text[start - 1] !== ' ') {
        const word = text.lastIndexOf(' ', start);
        start = word > 0 ? word + 1 : 0;
    }
    const end = start + 150;
    return (start ? '…' : '') + text.slice(start, end).trim() + (text.length > end ? '…' : '');
}

export function setupSearch(version, pageUrl) {
    let loading;
    let entries;
    const label = 'Search ' + version + ' documentation';
    dialog.setAttribute('aria-label', label);
    input.setAttribute('aria-label', label);
    document.querySelector('#search-shortcut').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';

    function render() {
        results.replaceChildren();
        if (!entries) return;

        const terms = [...new Set(input.value.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) ?? [])];
        if (!terms.length) {
            status.textContent = 'Search ' + version + ' by title, heading, or article text.';
            return;
        }

        const query = terms.join(' ');
        const best = new Map();
        for (const item of entries) {
            const title = item.title.toLowerCase();
            const section = (item.section ?? '').toLowerCase();
            const text = item.text.toLowerCase();
            if (!terms.every(term => title.includes(term) || section.includes(term) || text.includes(term))) continue;

            let score = title === query ? 40 : title.includes(query) ? 14 : 0;
            if (item.anchor && title === query) score -= 2;
            if (section.includes(query)) score += 12;
            for (const term of terms) score += title.includes(term) ? 5 : section.includes(term) ? 4 : 1;
            if (!best.has(item.slug) || best.get(item.slug).score < score) best.set(item.slug, { item, score });
        }

        const matches = [...best.values()].sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
        status.textContent = matches.length ? (matches.length > 12 ? 'Top 12 of ' : '') + matches.length +
            (matches.length === 1 ? ' article' : ' articles') : 'No articles found. Try a different search.';
        for (const { item } of matches.slice(0, 12)) {
            const row = document.createElement('li');
            const link = document.createElement('a');
            link.href = pageUrl(version, item.slug, item.anchor ? '#' + item.anchor : '');
            const title = document.createElement('strong');
            title.textContent = item.title;
            link.append(title);
            if (item.section) {
                const section = document.createElement('span');
                section.className = 'result-section';
                section.textContent = item.section;
                link.append(section);
            }
            if (item.text) {
                const summary = document.createElement('span');
                summary.className = 'result-excerpt';
                summary.textContent = excerpt(item.text, terms);
                link.append(summary);
            }
            row.append(link);
            results.append(row);
        }
    }

    async function open() {
        if (dialog.open) return;
        dialog.showModal();
        input.focus();
        if (entries) {
            render();
            return;
        }
        status.textContent = 'Loading search…';
        try {
            loading ??= fetch('./search-' + version + '.json').then(response => {
                if (!response.ok) throw new Error('Search unavailable');
                return response.json();
            });
            entries = await loading;
            render();
        } catch {
            loading = null;
            status.textContent = 'Search could not load. Close and reopen to retry.';
        }
    }

    trigger.disabled = false;
    trigger.addEventListener('click', open);
    document.querySelector('#close-search').addEventListener('click', () => dialog.close());
    input.addEventListener('input', render);
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    results.addEventListener('click', event => { if (event.target.closest('a')) dialog.close(); });
    document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            open();
        }
    });
    dialog.addEventListener('keydown', event => {
        // Browsers may clear a search input before dispatching the dialog cancel event.
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
            return;
        }

        const links = [...results.querySelectorAll('a')];
        const current = links.indexOf(document.activeElement);
        if (!links.length) return;
        if (event.key === 'ArrowDown' && (current >= 0 || document.activeElement === input)) {
            event.preventDefault();
            links[Math.min(current + 1, links.length - 1)].focus();
        } else if (event.key === 'ArrowUp' && current >= 0) {
            event.preventDefault();
            (links[current - 1] ?? input).focus();
        } else if (event.key === 'Enter' && document.activeElement === input) {
            event.preventDefault();
            links[0].click();
        }
    });
}
