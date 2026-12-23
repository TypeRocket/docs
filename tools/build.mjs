import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import bash from '@shikijs/langs/shellscript';
import css from '@shikijs/langs/css';
import git from '@shikijs/langs/git-commit';
import html from '@shikijs/langs/html';
import http from '@shikijs/langs/http';
import javascript from '@shikijs/langs/javascript';
import json from '@shikijs/langs/json';
import nginx from '@shikijs/langs/nginx';
import php from '@shikijs/langs/php';
import python from '@shikijs/langs/python';
import ruby from '@shikijs/langs/ruby';
import scss from '@shikijs/langs/scss';
import sql from '@shikijs/langs/sql';
import twig from '@shikijs/langs/twig';
import yaml from '@shikijs/langs/yaml';

const theme = {
    name: 'typerocket',
    type: 'light',
    colors: { 'editor.foreground': '#232527', 'editor.background': '#ffffff' },
    tokenColors: [
        { scope: ['comment', 'punctuation'], settings: { foreground: '#999999' } },
        { scope: ['string', 'entity.other.attribute-name.class.css'], settings: { foreground: '#397d45' } },
        { scope: ['keyword', 'storage'], settings: { foreground: '#0077aa' } },
        { scope: ['keyword.operator'], settings: { foreground: '#555555' } },
        { scope: ['constant', 'entity.name.tag', 'entity.other.attribute-name', 'support.type.property-name'], settings: { foreground: '#af4864' } },
        { scope: ['variable'], settings: { foreground: '#3a7cdf' } },
        { scope: ['entity.name.function', 'support.function'], settings: { foreground: '#8150aa' } },
    ],
};

const docs = fileURLToPath(new URL('../', import.meta.url));
const renderers = ['wordpress', 'public'].map(directory =>
    resolve(docs, '..', directory, 'wp-content/themes/typerocket/resources/assets/highlight/render.php'),
);
const renderer = process.argv[2] ?? renderers.find(path => existsSync(path));
const phpBinary = process.argv[3] ?? 'php';

if (!renderer || !existsSync(renderer)) {
    throw new Error('TypeRocket theme renderer not found. See AGENTS.md for the local checkout layout.');
}

const cache = join(docs, 'dist');
const versions = readdirSync(docs, { withFileTypes: true }).filter(
    entry => entry.isDirectory() && /^v[0-9]+$/.test(entry.name),
);
if (!versions.length) throw new Error('No version directories in ' + docs);

const highlighter = await createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    themes: [theme],
    langs: [bash, css, git, html, http, javascript, json, nginx, php, python, ruby, scss, sql, twig, yaml],
});

const languages = new Set(highlighter.getLoadedLanguages());
const entities = {
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#39;': "'",
};
const escaped = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
let highlighted = 0;

function compileCode(html) {
    // CommonMark escapes code text, so '<' can only belong to surrounding markup.
    return html.replace(/(<pre><code class="language-([\w+-]+)">)([^<]*)(<\/code><\/pre>)/g,
        (original, open, label, contents, close) => {
            const lang = label.toLowerCase();
            if (!languages.has(lang)) return original;

            const code = contents.replace(/&(?:amp|lt|gt|quot|#039|#39);/g, entity => entities[entity]);
            const addTag = lang === 'php' && !/<\?(?:php\b|=)/i.test(code);
            const { tokens } = highlighter.codeToTokens(addTag ? '<?php\n' + code : code, {
                lang,
                theme: theme.name,
            });
            const lines = tokens.slice(addTag ? 1 : 0);
            if (lines.map(line => line.map(token => token.content).join('')).join('\n') !== code) {
                return original;
            }

            highlighted++;
            return open + lines.map(line => line.map(token => {
                const text = token.content.replace(/[&<>]/g, char => escaped[char]);
                return token.color && token.color.toLowerCase() !== '#232527'
                    ? '<span style="color:' + token.color + '">' + text + '</span>'
                    : text;
            }).join('')).join('\n') + close;
        });
}

function searchText(html) {
    const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'", nbsp: ' ' };
    return html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g, (_, name) => entities[name])
        .replace(/\s+/g, ' ')
        .trim();
}

function searchSections(slug, title, html) {
    const headings = [...html.matchAll(/<h[2-6]>\s*<a id="([^"]+)"[^>]*>.*?<\/a>(.*?)<\/h[2-6]>/gs)];
    return [ { slug, title, text: searchText(html.slice(0, headings[0]?.index ?? html.length)) },
        ...headings.map((heading, index) => ({
            slug, title, anchor: heading[1], section: searchText(heading[2].replace(/<span class="docs-pro-label">[^<]*<\/span>/g, '')),
            text: searchText(html.slice(heading.index + heading[0].length, headings[index + 1]?.index ?? html.length)),
        })),
    ];
}

// Common phrases that don't occur in the page title. An alias is indexed only if
// the matching page exists in the version being built.
const autocompleteAliases = {
    validator: ['form validation', 'validators', 'validate input'],
    'field-button-group': ['segmented control', 'segmented buttons'],
    'field-icon': ['svg icon picker'],
    'field-video': ['video picker'],
    'extension-page-builder': ['page builder', 'layout builder'],
    'data-grid': ['spreadsheet', 'grid field'],
};

function autocompleteIndex({ pages, groups }, entries) {
    const aliases = new Map(groups.flatMap(group => group.links.map(link => [link.slug, link.title])));
    const articles = Object.entries(pages).map(([slug, { title }]) => ({
        slug,
        title,
        aliases: [...new Set([aliases.get(slug), ...(autocompleteAliases[slug] ?? [])].filter(value => value && value !== title))],
        sections: [],
    }));
    const bySlug = new Map(articles.map(article => [article.slug, article]));
    for (const entry of entries) {
        if (!entry.anchor || !entry.section) continue;
        const article = bySlug.get(entry.slug);
        const pageLabels = [article.title, article.title.replace(/ Field$/, ''), ...article.aliases];
        if (pageLabels.some(label => label.toLowerCase() === entry.section.toLowerCase())) continue;
        article.sections.push([entry.anchor, entry.section]);
    }
    return articles;
}

const compiled = new Map();
const catalog = {};
const search = {};
let articles = 0;
for (const version of versions) {
    const directory = join(docs, version.name);
    const pages = {};
    search[version.name] = [];
    const groups = [];
    let group;
    for (const line of readFileSync(join(directory, '_navigation.md'), 'utf8').split(/\r?\n/)) {
        const heading = line.match(/^# (.+)$/);
        const link = line.match(/^\s*- ([\w-]+): (.+)$/);
        if (heading) {
            group = { title: heading[1], links: [] };
            groups.push(group);
        } else if (link && group) {
            group.links.push({ slug: link[1], title: link[2] });
        }
    }

    for (const file of readdirSync(directory, { withFileTypes: true })) {
        if (!file.isFile() || file.name.startsWith('_') || file.name.startsWith('.') || !file.name.endsWith('.md')) continue;
        const rendered = execFileSync(phpBinary, ['-d', 'display_errors=stderr', renderer, join(directory, file.name)], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'pipe'],
        });
        const result = JSON.parse(rendered);
        if (!compiled.has(result.hash)) compiled.set(result.hash, compileCode(result.html));
        const slug = file.name.slice(0, -3);
        const title = readFileSync(join(directory, file.name), 'utf8').match(/^Title: (.+)$/m)?.[1];
        pages[slug] = { title: title ?? slug, hash: result.hash };
        search[version.name].push(...searchSections(slug, pages[slug].title, result.html));
        articles++;
    }
    catalog[version.name] = { pages, groups };
}

mkdirSync(cache, { recursive: true });
for (const [hash, html] of compiled) {
    const destination = join(cache, hash + '.html');
    const temporary = destination + '.' + randomUUID() + '.tmp';
    try {
        writeFileSync(temporary, html, { flag: 'wx' });
        renameSync(temporary, destination);
    } finally {
        rmSync(temporary, { force: true });
    }
}
// Remove old generated fragments only after the new build has been written.
for (const file of readdirSync(cache, { withFileTypes: true })) {
    if (file.isFile() && /^[a-f0-9]{64}\.html$/.test(file.name) && !compiled.has(file.name.slice(0, -5))) {
        rmSync(join(cache, file.name));
    }
}
const preview = join(cache, 'preview');
mkdirSync(preview, { recursive: true });
for (const file of ['index.html', 'viewer.css', 'viewer.js', 'search.js']) {
    copyFileSync(new URL('./viewer/' + file, import.meta.url), join(preview, file));
}
const imageDir = resolve(dirname(renderer), '../../../public/img');
for (const logo of ['typerocket-logo.svg', 'typerocket-logo-purple.svg']) {
    copyFileSync(join(imageDir, logo), join(preview, logo));
}
for (const [version, entries] of Object.entries(search)) {
    writeFileSync(join(preview, 'search-' + version + '.json'), JSON.stringify(entries));
    const index = { version, articles: autocompleteIndex(catalog[version], entries) };
    const destination = join(cache, 'autocomplete-' + version + '.json');
    const temporary = destination + '.' + randomUUID() + '.tmp';
    try {
        writeFileSync(temporary, JSON.stringify(index), { flag: 'wx' });
        renameSync(temporary, destination);
    } finally {
        rmSync(temporary, { force: true });
    }
}
writeFileSync(join(preview, 'catalog.json'), JSON.stringify(catalog));

console.log(`Compiled ${articles} articles and highlighted ${highlighted} code blocks in ${cache}.`);
