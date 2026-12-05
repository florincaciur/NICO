import fs from 'node:fs';
import assert from 'node:assert/strict';

const root = 'NICO';
const plan = fs.readFileSync('PLAN-PROMPTURI-DEZVOLTARE-100-INTREBARI.md', 'utf8');
const registry = JSON.parse(fs.readFileSync('qa/editorial-2026-12-05/registru-intrebari.json', 'utf8'));
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const plain = value => decode(value.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const steps = [...plan.matchAll(/^### (\d{2}) ·/gm)].map(match => Number(match[1]));
assert.deepEqual(steps, Array.from({ length: 46 }, (_, i) => i + 1), 'All 46 prompts must be ordered and unique');
assert.deepEqual(registry.map(row => row.number), Array.from({ length: 100 }, (_, i) => i + 1));
assert.equal(new Set(registry.map(row => row.article)).size, 30);
assert.equal(new Set(registry.map(row => row.groupId)).size, 10);
assert.equal(new Set(registry.map(row => `${row.url}#${row.anchor}`)).size, 100);
const hub = fs.readFileSync(`${root}/intrebari-psihoterapie.html`, 'utf8').split('<main')[1].split('</main>')[0];
const published = registry.filter(row => row.state === 'implementat');
for (const row of registry) {
  assert.ok(plan.includes(row.question), `Prompt omits question ${row.number}`);
  assert.ok(plan.toLocaleLowerCase('ro').includes(row.angle.toLocaleLowerCase('ro')), `Prompt omits writing scope ${row.number}`);
  const prompt = plan.split(new RegExp(`^### ${String(row.prompt).padStart(2, '0')} ·`, 'm'))[1]?.split(/^### /m)[0];
  assert.ok(prompt?.includes(row.question), `Question ${row.number} is not in its assigned prompt`);
  if (row.state !== 'implementat') continue;
  const html = fs.readFileSync(`${root}/${row.url}`, 'utf8');
  const start = html.match(new RegExp(`<(section|h2)[^>]*\\bid="${row.anchor}"[^>]*>`));
  assert.ok(start, `Missing primary anchor ${row.url}#${row.anchor}`);
  const tail = html.slice(start.index + start[0].length);
  const heading = start[1] === 'h2' ? tail.split('</h2>')[0] : tail.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1];
  assert.equal(plain(heading ?? ''), row.question, `Question heading mismatch ${row.number}`);
  const answer = tail.split('</h2>')[1]?.split(/<h2|<\/article>/)[0];
  assert.ok(plain(answer ?? '').length >= 100, `Question ${row.number} has no substantive answer`);
  assert.ok(hub.includes(`href="${row.url}#${row.anchor}"`), `Hub omits question ${row.number}`);
}
assert.equal([...hub.matchAll(/href="[^"#]+#intrebare-\d{3}"/g)].length, published.length);
const newArticles = ['ce-este-psihoterapia', 'cum-alegi-psihoterapeutul', 'prima-sedinta-psihoterapie',
  'confidentialitate-psihoterapie', 'durata-si-progres-psihoterapie'];
const counts = {};
for (const slug of newArticles) {
  const html = fs.readFileSync(`${root}/${slug}.html`, 'utf8');
  const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(article);
  const content = article.split('<section id="surse">')[0].replace(/<p class="source-note">[\s\S]*?<\/p>/g, '');
  counts[slug] = plain(content).split(' ').length;
  assert.ok(counts[slug] >= 650, `${slug} should meet the editorial content scope`);
  assert.ok(html.includes('class="article-toc"') && html.includes('intrebari-psihoterapie.html'));
  assert.ok(article.includes('servicii.html#psihoterapie'), `${slug} must link to the relevant service`);
  assert.ok(article.includes('contact.html#programare'));
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1])['@graph']);
  const schema = graphs.find(node => node['@type'] === 'Article');
  assert.equal(schema.author['@type'], 'Organization');
  assert.ok(!schema.reviewedBy, 'Do not attribute an unperformed clinical review');
  for (const citation of schema.citation) assert.ok(article.includes(`href="${citation}"`));
  const related = article.split('id="lecturi-conexe"')[1]?.split('</ul>')[0];
  const links = [...related.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(links).size, links.length, `${slug}: duplicate related reading`);
  assert.ok(links.every(link => link.split('#')[0] !== `${slug}.html`));
}
for (const file of ['llms.txt', 'llms-full.txt']) {
  const text = fs.readFileSync(`${root}/${file}`, 'utf8');
  for (const slug of [...newArticles, 'intrebari-psihoterapie']) assert.ok(text.includes(`/${slug}.html`));
}
console.log(`Editorial audit passed: 46 prompts; 100 questions; 30 destinations; ${published.length} answers published locally.`);
console.log(JSON.stringify({ contentWords: counts }, null, 2));
