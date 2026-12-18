const article = document.querySelector('#article');
const navigation = document.querySelector('#navigation');
const versionSelect = document.querySelector('#version');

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
    const heading = document.createElement('h1');
    heading.textContent = page.title;
    const body = document.createElement('div');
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
    article.replaceChildren(heading, body);
    document.title = page.title + ' · TypeRocket Docs';
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

load().catch(() => {
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    message.textContent = 'Could not load the documentation. Run npm run build and open the site through npm run preview.';
    article.replaceChildren(message);
}).finally(() => article.removeAttribute('aria-busy'));
