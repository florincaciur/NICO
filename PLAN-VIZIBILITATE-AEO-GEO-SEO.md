# Plan de vizibilitate AEO, GEO și SEO — psihoterapeutnicoletaamihaesi.ro

Data auditului: 10 august 2026

Piață: România, cu prioritate locală pentru Suceava și servicii online la nivel național

## 1. Diagnostic și decizii pentru semnalele din Google Search Console

| Semnal GSC | Cauză reală | Decizie corectă | Acțiune |
|---|---|---|---|
| `Page with redirect` pentru `http://psihoterapeutnicoletaamihaesi.ro/` | Varianta HTTP redirecționează permanent la HTTPS | Comportament dorit; URL-ul HTTP nu trebuie indexat | Păstrăm redirectul 301 și verificăm că are un singur pas |
| `Alternate page with proper canonical tag` pentru `/index.html` | GitHub Pages servește același fișier și la `/`, și la `/index.html` | Excludere normală, nu eroare. Canonicalul corect este `/` | Păstrăm canonicalul către `/`, `/` în sitemap și toate linkurile interne către `/` |
| `Discovered – currently not indexed` pentru `contact.html` | Site foarte nou; Google descoperise URL-ul, dar nu îl accesase încă | Pagina are intenție comercială și trebuie indexată | Păstrăm `index, follow`, canonical propriu, linkuri interne, sitemap și cerem indexarea după deploy |
| `Discovered – currently not indexed` pentru paginile juridice | URL-uri de utilitate cu valoare redusă ca rezultate de căutare | Trebuie accesibile utilizatorilor și crawlerelor, dar nu sunt ținte SEO | `noindex, follow` și eliminare din sitemap |

Important: butonul **Validate fix** nu este potrivit pentru excluderile intenționate `Page with redirect` și `Alternate page with proper canonical tag`. Pentru Contact se folosește **URL inspection → Test live URL → Request indexing**. Pentru paginile juridice se poate porni validarea după ce Google vede `noindex`, dar rezultatul dorit rămâne „not indexed”.

## 2. Obiective și indicatori pentru 90 de zile

### Obiective

1. Indexarea celor 7 URL-uri canonice cu valoare de căutare.
2. Creșterea vizibilității pentru căutări locale: `psiholog Suceava`, `psihoterapeut Suceava`, `psihoterapie Suceava`, plus serviciile confirmate profesional.
3. Asocierea fermă a entității „Nicoleta Amihăesi” cu locația, competențele verificate, cabinetul și sursele profesionale externe.
4. Obținerea de mențiuni și citări în răspunsuri AI pentru întrebări relevante, fără promisiuni medicale sau profesionale neverificate.
5. Transformarea traficului în solicitări măsurabile prin telefon, WhatsApp și e-mail.

### KPI de urmărit lunar

| Domeniu | KPI |
|---|---|
| Indexare | 7/7 pagini comerciale și informaționale indexate; zero URL-uri necanonice în sitemap |
| GSC | impresii, clickuri, CTR, poziție medie; separat branded vs. non-branded și local vs. online |
| Google Business Profile | afișări în Search/Maps, apeluri, clickuri spre site, solicitări de indicații |
| Conținut | număr de interogări noi, pagini cu impresii, linkuri editoriale și mențiuni de brand |
| Conversii | clickuri `tel:`, WhatsApp, e-mail și rata de solicitare a programării |
| AEO/GEO | mențiuni/citări verificate manual lunar în Google AI, ChatGPT, Bing Copilot și Perplexity pentru un set fix de întrebări |

Nu se adaugă analytics înainte de actualizarea politicii de confidențialitate și alegerea unei implementări conforme. Până atunci se folosesc GSC, Bing Webmaster Tools și statisticile Google Business Profile.

## 3. Faza 0 — primele 7 zile

### Indexare și platforme

- Retrimite `https://psihoterapeutnicoletaamihaesi.ro/sitemap.xml` în Google Search Console.
- Inspectează și solicită indexarea, pe rând, pentru `/`, `/contact.html`, `/servicii.html`, `/despre.html`, `/tarife.html`, `/articole.html` și `/referinte.html`.
- Adaugă domeniul în Bing Webmaster Tools și trimite același sitemap.
- Activează IndexNow după generarea unei chei oficiale și găzduirea cheii în rădăcina site-ului; automatizează notificarea numai pentru URL-uri modificate.
- Verifică săptămânal Security & Manual Actions, HTTPS și Core Web Vitals.

### Google Business Profile — prioritatea principală pentru local SEO

- Revendică și verifică un singur profil pentru cabinet.
- Folosește exact aceeași denumire profesională, adresă, telefon, program și URL ca pe website.
- Alege categoria principală cea mai exactă și minimum de categorii secundare necesare.
- Adaugă serviciile confirmate, tarifele care pot fi publicate, programul, fotografii profesionale reale și link direct către Contact.
- Nu introduce cuvinte-cheie artificiale în numele cabinetului.
- În răspunsurile la recenzii nu confirma niciodată că persoana a fost client/pacient și nu menționa date clinice.
- Nu oferi stimulente pentru recenzii și nu selecta doar persoanele despre care presupui că vor lăsa feedback pozitiv.

### Verificări de reputabilitate înainte de extinderea conținutului

- Înlocuiește notele provizorii din Termeni și Confidențialitate cu denumirea juridică, CUI-ul, adresa profesională și politica reală de anulare/reprogramare, după verificare juridică.
- Confirmă formularea exactă a titulaturii și a competențelor din atestatele curente. În special, aliniază utilizarea termenilor „psiholog”, „psihoterapeut”, „CBT” și „DBT” cu drepturile și stadiul profesional actual.
- Afișează codul profesional și specialitățile numai în forma verificabilă în registrele profesionale.
- Creează o pagină scurtă „Politică editorială”: cine scrie, cine verifică, data actualizării, sursele și limita conținutului medical.

## 4. Arhitectura SEO recomandată

Pagina actuală Servicii acoperă multe intenții într-un singur URL. Se recomandă pagini distincte doar când există conținut suficient de unic și competența este confirmată. Nu se creează pagini de tip doorway care repetă același text pentru orașe diferite.

### Pagini de servicii — ordinea recomandată

1. `/psiholog-suceava/` — intenție locală generală, diferența psiholog/psihoterapie, cui se adresează, locație, programare.
2. `/psihoterapie-suceava/` — proces, prima ședință, format, durată, tarif și limite.
3. `/psihoterapie-online/` — disponibilitate în România, cerințe tehnice, confidențialitate și situațiile în care online nu este adecvat.
4. `/psihoterapie-copii-adolescenti-suceava/` — rolul părintelui, evaluare, confidențialitate, semnale pentru solicitarea ajutorului.
5. `/terapie-cbt-suceava/` — explicație verificată, proces și surse primare.
6. `/terapie-dbt-adolescenti/` — numai cu descriere exactă a formării/competenței și fără promisiuni de rezultat.
7. `/evaluare-psihologica-suceava/` — tipurile de evaluare pentru care există competență, pași și documente necesare.
8. Pagini pentru cuplu/familie numai dacă serviciile, formarea și tarifele sunt confirmate.

Fiecare pagină trebuie să includă:

- un răspuns direct de 40–70 de cuvinte imediat după H1;
- cui se adresează și cui nu se adresează;
- pașii procesului și ce se întâmplă la prima întâlnire;
- format, locație, durată și tarif sau modul de confirmare a tarifului;
- 4–6 întrebări reale, cu răspunsuri concise;
- autor, dată de publicare, dată de revizuire și surse primare;
- linkuri spre Contact, Tarife și pagina profesională relevantă;
- `Service`, `BreadcrumbList` și, unde conținutul vizibil corespunde, date structurate potrivite.

### Cluster editorial — 12 săptămâni

| Săptămâna | Subiect cu intenție reală |
|---|---|
| 1 | Cum alegi un psiholog în Suceava: criterii verificabile |
| 2 | Prima ședință de psihoterapie: ce se întâmplă și ce poți întreba |
| 3 | Psiholog, psihoterapeut și psihiatru: diferențe și când apelezi la fiecare |
| 4 | Psihoterapie online: confidențialitate, cadru și limite |
| 5 | Atacul de panică: semne, evaluare și când este necesară urgența |
| 6 | Reglarea emoțională la adolescenți: rolul familiei |
| 7 | Evaluarea psihologică a copilului: etape și colaborarea cu părinții |
| 8 | CBT pe înțelesul tuturor: ce este și ce nu este |
| 9 | DBT și adolescenții: abilități, evaluare și limite |
| 10 | Cum discuți cu un adolescent despre mersul la psiholog |
| 11 | Terapia de cuplu: obiective realiste și prima întâlnire |
| 12 | Semne că este util să ceri sprijin psihologic și când se apelează 112 |

Fiecare articol trebuie să răspundă unei întrebări principale, să evite diagnosticarea cititorului și să trimită către o pagină de serviciu relevantă, nu doar către homepage.

## 5. AEO — optimizare pentru motoare de răspuns

- Începe fiecare pagină cu definiția/răspunsul, apoi dezvoltă explicația.
- Folosește subtitluri formulate ca întrebări naturale din România.
- Publică răspunsuri scurte, independente și ușor de extras, fără sloganuri în locul informației.
- Menține FAQ-ul vizibil identic cu datele structurate; nu marca întrebări care nu apar pe pagină.
- Include tariful, durata, orașul, formatul online/fizic și metoda de programare în text HTML, nu numai în imagini sau JavaScript.
- Leagă afirmațiile medicale de ghiduri și studii primare; precizează clar când o concluzie depinde de evaluare.
- Adaugă „Ultima revizuire” numai când conținutul a fost verificat efectiv.

## 6. GEO — optimizare pentru motoare generative

- Păstrează `robots.txt` permisiv, `llms.txt` și `llms-full.txt` actualizate; wildcardul permite crawlerele noi.
- Menține un singur `@id` stabil pentru persoană, cabinet și website în toate blocurile JSON-LD.
- Consolidează entitatea prin surse externe relevante care folosesc același nume, oraș, telefon și URL.
- Publică pagini citabile cu fapte explicite: „cine”, „unde”, „ce servicii”, „în ce format”, „cât durează”, „cum se programează”.
- Include în `llms-full.txt` data ultimei actualizări și lista paginilor de servicii noi pe măsură ce sunt publicate.
- Verifică lunar 10 întrebări fixe în principalele motoare AI și notează: apare sau nu brandul, URL-ul citat, informații greșite și concurenți citați.
- Nu presupune că `llms.txt` produce automat vizibilitate; mențiunile editoriale externe și consistența entității au pondere practică mai mare.

## 7. Reputabilitate și recunoaștere

### Semnale pe website

- identitate juridică și profesională completă;
- atestate, specialități și stadiul formărilor formulate exact;
- pagină Despre cu experiență cronologică verificabilă;
- surse profesionale externe cu dată de acces și explicația relevanței;
- fotografie profesională proprie, adresă reală și program actual;
- politică editorială și politică de corectare a erorilor;
- surse primare pentru afirmațiile de sănătate;
- mesaj de urgență vizibil pe paginile relevante;
- Termeni și Confidențialitate revizuite de un specialist, fără texte provizorii;
- HTTPS, accesibilitate, performanță și absența erorilor de consolă/linkurilor rupte.

### Recunoaștere externă

- actualizează profilurile existente Bleu Medical, RoTerapie și alte registre reale cu URL-ul canonic;
- solicită includerea website-ului în profilul profesional din sursele unde este permis;
- păstrează aceeași formă a numelui și aceeași titulatură peste tot;
- contribuie editorial la publicații locale sau profesionale cu materiale educaționale, biografie scurtă și link de autor;
- participă la interviuri/podcasturi locale pe subiecte educaționale și cere o pagină web permanentă care citează sursele;
- evită directoarele fără control editorial, pachetele de linkuri, advertorialele în masă și recenziile cumpărate.

## 8. Promovare organică în România

### Canal 1 — Local Search și Google Maps

- profil complet, fotografii reale actualizate lunar și servicii corect definite;
- o postare utilă pe săptămână, derivată din articolul publicat pe site;
- link spre pagina exactă de serviciu, cu parametri UTM numai după stabilirea politicii de măsurare;
- întrebări și răspunsuri factuale despre program, locație, format online și proces;
- solicitarea neutră a recenziilor autentice, dacă este permisă de regulile profesionale aplicabile; fără recompense și fără presiune.

### Canal 2 — Conținut propriu și distribuție

- publică un articol solid pe săptămână timp de 12 săptămâni;
- transformă fiecare articol în 2–3 postări scurte pentru Facebook și în răspunsuri educaționale pentru comunități relevante;
- distribuie numai acolo unde regulile comunității permit și răspunde util înainte de a promova linkul;
- actualizează articolele care obțin impresii, dar CTR mic, pe baza interogărilor din GSC.

### Canal 3 — Parteneriate și PR local

- clinici, organizații educaționale, ONG-uri și publicații locale relevante;
- ghiduri sau evenimente educaționale comune, fără divulgarea relațiilor terapeutice;
- pagină web permanentă pentru fiecare apariție, nu doar o postare socială efemeră;
- biografie identică și link către pagina relevantă de pe site.

### Canal 4 — Comunități și cerere națională pentru online

- conținut dedicat întrebărilor despre psihoterapia online, nu pagini copiate pentru fiecare județ;
- colaborări editoriale cu platforme românești relevante și legitime;
- prezență în directoare profesionale verificate, cu profil complet și link canonic;
- răspunsuri educaționale, fără diagnostic public și fără solicitarea persoanelor vulnerabile în conversații private nesolicitate.

## 9. Calendar de implementare

| Interval | Livrabile |
|---|---|
| Zilele 1–7 | Validări GSC, sitemap Google/Bing, Google Business Profile, date juridice/profesionale verificate |
| Zilele 8–30 | Primele 3 pagini de servicii, politică editorială, 4 articole, profiluri externe corectate |
| Zilele 31–60 | Următoarele 3–5 pagini de servicii, 4 articole, 2 colaborări editoriale locale, audit AEO/GEO |
| Zilele 61–90 | Restul clusterului editorial, optimizare pe date GSC, PR local, audit reputație și raport KPI |

## 10. Reguli de calitate

- Nu se creează conținut sau date structurate pentru servicii neconfirmate.
- Nu se publică rezultate garantate, superlative neverificabile sau comparații depreciative cu alți profesioniști.
- Nu se cumpără linkuri sau recenzii și nu se publică testimoniale fără verificarea cadrului profesional și a confidențialității.
- Nu se blochează în `robots.txt` paginile cu `noindex`; crawlerul trebuie să poată vedea directiva.
- Sitemap-ul conține numai URL-uri canonice care se doresc în rezultatele de căutare.
- Orice modificare importantă este testată local, publicată, verificată pe URL-ul live și apoi urmărită în GSC.
