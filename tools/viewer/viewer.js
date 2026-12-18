import { setupSearch } from './search.js';

const article = document.querySelector('#article');
const navigation = document.querySelector('#navigation');
const versionSelect = document.querySelector('#version');
const sidebar = document.querySelector('#sidebar');
const outline = document.querySelector('#outline');
const themeToggle = document.querySelector('#theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const collapsedLayout = matchMedia('(max-width: 760px)');

function syncTheme() {
    const dark = (document.documentElement.dataset.theme ?? (systemTheme.matches ? 'dark' : 'light')) === 'dark';
    const label = 'Switch to ' + (dark ? 'light' : 'dark') + ' mode';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
    themeToggle.querySelector('span').textContent = dark ? '☀' : '☾';
    return dark;
}

syncTheme();
systemTheme.addEventListener('change', syncTheme);
themeToggle.addEventListener('click', () => {
    const next = syncTheme() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('typerocket-docs-theme', next); } catch {}
    syncTheme();
});

function syncNavigation() { sidebar.open = !collapsedLayout.matches; }
syncNavigation();
collapsedLayout.addEventListener('change', syncNavigation);

function pageUrl(version, slug, hash = '') {
    const query = new URLSearchParams({ version });
    if (slug) query.set('page', slug);
    return '?' + query + hash;
}

async function load() {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    const versions = Object.keys(catalog).sort((a, b) => Number(b.slice(1)) - Number(a.slice(1)));
    const params = new URLSearchParams(location.search);
    const version = versions.includes(params.get('version')) ? params.get('version') : versions[0];
    const { pages, groups } = catalog[version];
    const links = groups.flatMap(group => group.links).filter(link => Object.hasOwn(pages, link.slug));
    const requested = params.get('page');
    const slug = Object.hasOwn(pages, requested) ? requested : links[0]?.slug ?? Object.keys(pages)[0];
    const page = pages[slug];
    if (!page) throw new Error('Article unavailable');
    setupSearch(version, pageUrl);

    for (const item of versions) versionSelect.add(new Option(item, item, false, item === version));
    versionSelect.addEventListener('change', () => { location.href = pageUrl(versionSelect.value); });

    for (const group of groups) {
        const entries = group.links.filter(link => Object.hasOwn(pages, link.slug));
        if (!entries.length) continue;
        const heading = document.createElement('h2');
        heading.textContent = group.title;
        const list = document.createElement('ul');
        for (const entry of entries) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = pageUrl(version, entry.slug);
            link.textContent = entry.title;
            if (entry.slug === slug) link.setAttribute('aria-current', 'page');
            item.append(link);
            list.append(item);
        }
        navigation.append(heading, list);
    }

    const fragment = await fetch('../' + page.hash + '.html');
    if (!fragment.ok) throw new Error('Article unavailable');
    const group = groups.find(item => item.links.some(link => link.slug === slug));
    const breadcrumb = document.createElement('nav');
    breadcrumb.className = 'breadcrumb';
    breadcrumb.setAttribute('aria-label', 'Breadcrumb');
    const home = document.createElement('a');
    home.href = pageUrl(version);
    home.textContent = version.toUpperCase() + ' Docs';
    breadcrumb.append(home);
    if (group) {
        const section = document.createElement('span');
        section.textContent = group.title;
        breadcrumb.append(section);
    }
    const heading = document.createElement('h1');
    heading.textContent = page.title;
    const body = document.createElement('div');
    body.className = 'prose';
    body.innerHTML = await fragment.text();
    for (const link of body.querySelectorAll('a[href]')) {
        const url = new URL(link.getAttribute('href'), 'https://typerocket.com/docs/' + version + '/' + slug + '/');
        const doc = url.pathname.match(/^\/docs\/(v\d+)(?:\/([^/]+))?\/?$/);
        if (url.origin === 'https://typerocket.com' && doc && Object.hasOwn(catalog, doc[1]) &&
            (!doc[2] || Object.hasOwn(catalog[doc[1]].pages, doc[2]))) {
            link.href = pageUrl(doc[1], doc[2], url.hash);
        } else if (!link.getAttribute('href').startsWith('#') && url.origin === 'https://typerocket.com') {
            link.href = url.href;
        }
    }
    for (const media of body.querySelectorAll('img[src], iframe[src], video[src], source[src]')) {
        const src = media.getAttribute('src');
        if (src.startsWith('/') && !src.startsWith('//')) media.src = 'https://typerocket.com' + src;
    }
    const toc = outline.querySelector('ul');
    for (const title of body.querySelectorAll('h2, h3')) {
        const anchor = title.querySelector('.title-jump-link[id]');
        if (!anchor) continue;
        const item = document.createElement('li');
        if (title.tagName === 'H3') item.className = 'outline-subheading';
        const link = document.createElement('a');
        link.href = '#' + anchor.id;
        link.textContent = title.textContent.slice(anchor.textContent.length).trim();
        item.append(link);
        toc.append(item);
    }
    outline.hidden = !toc.children.length;

    article.replaceChildren(breadcrumb, heading, body);
    const position = links.findIndex(link => link.slug === slug);
    if (position >= 0) {
        const pagination = document.createElement('nav');
        pagination.className = 'pagination';
        pagination.setAttribute('aria-label', 'Adjacent articles');
        for (const [label, entry] of [['Previous', links[position - 1]], ['Next', links[position + 1]]]) {
            if (!entry) continue;
            const link = document.createElement('a');
            link.href = pageUrl(version, entry.slug);
            link.rel = label === 'Next' ? 'next' : 'prev';
            const direction = document.createElement('span');
            direction.textContent = label;
            link.append(direction, entry.title);
            pagination.append(link);
        }
        if (pagination.children.length) article.append(pagination);
    }
    document.title = page.title + ' · TypeRocket Docs';
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

load().catch(() => {
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    message.textContent = 'Could not load the documentation. Run npm run build and open the site through npm run preview.';
    article.replaceChildren(message);
}).finally(() => article.removeAttribute('aria-busy'));
