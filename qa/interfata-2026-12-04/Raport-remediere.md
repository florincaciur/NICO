# Raport de remediere a interfeței

**Nicoleta Amihăesi · 4 decembrie 2026 · versiune inițială `5565be8` · resurse finale `20261204e`**

Toți cei 33 de pași ai planului au fost verificați. Cabinetul a confirmat datele de contact, politica de anulare, preluarea individuală a cazurilor, durata și tariful de bază.

[Planul de lucru](../../PLAN-PROMPTURI-REMEDIERE-INTERFATA.md) · [Capturi inițiale](../../.impeccable/critique/evidence/nico-mobile-interface-2026-12-04.png) · [Aceleași zone după remedierea vizuală, înaintea adăugării CUI-ului](dupa.png) · [Acasă pe mobil](acasa-mobil.png)

## Testele inițiale și finale

| Probă | Inițial | După modificări |
|---|---|---|
| `node scripts/audit-site.mjs` | 12 pagini, 10 adrese canonice indexabile, 10 în sitemap | 12 adrese canonice indexabile, toate în sitemap. Legături, ancore, titluri, JSON-LD și reguli de indexare verificate. |
| `python scripts/test-programare.py` | 60 de combinații, test trecut | 84 de combinații, test trecut. Lățimi de 320, 360, 390, 681, 768, 1024 și 1440 px. |
| `git diff --check` | Versiunea urmărită în Git era curată | Trecut. Git a emis doar notificări despre convenția LF/CRLF pe Windows. |
| Inspecție Chrome | Tăieri de text, meniu prea înalt, pictograme de 150 px | Capturi pentru toate cele 12 pagini la 390 × 844 și 1440 × 900. Probe separate pentru poziția orizontală, control din tastatură, mișcare redusă și lipsa JavaScript. |
| Zoom Chrome | Problema fusese reprodusă la lățime îngustă | Zoom real de 400% pentru Confidențialitate și profil, de la 1280 la 320 px CSS. |
| Revenire și canale | Previzualizarea se ascundea la revenire | Revenire reală verificată cu documentul păstrat în memoria Chrome. WhatsApp, e-mailul și permisiunea clipboardului au fost simulate. |

Verificările s-au făcut local pe Windows în Chrome. Când browserul descarcă pagina din memorie, utilizatorul verifică din nou mesajul. Explicația extensibilă permite citirea informației despre date direct în formular. Schița nu este salvată persistent. Destinația și apariția hărții au fost verificate cu solicitările externe interceptate. Testarea pe dispozitive fizice, livrarea mesajelor și verificarea unei publicări pe domeniu sunt în afara acestor probe.

## Datele folosite la pasul 02

Datele din versiunea de plecare au fost comparate cu răspunsurile cabinetului din 4 decembrie 2026.

| Subiect și public | Acțiune în site | Durată și preț | Sursă și stare |
|---|---|---|---|
| CBT individual pentru adulți, la cabinet sau online | Cerere cu oră propusă, confirmare directă | 50 min, tarif de bază 250 lei | Acasă, Contact, Tarife, ghiduri și OfferCatalog. Publicat consecvent. |
| CBT individual pentru minori | Părintele sau reprezentantul legal sună înainte | Preluarea fiecărui caz și formatul întâlnirii se confirmă individual. | FAQ, ghid pentru adolescenți, Contact. Publicat. |
| Cupluri și familii | Telefon pentru verificarea disponibilității | Durata și prețul se confirmă | Servicii și Tarife. Preluarea solicitărilor este confirmată. |
| Evaluare pentru copii, adolescenți sau adulți | Clarificarea scopului și competenței la telefon | De confirmat | Servicii. Tipurile de avize și rapoarte rămân necunoscute. |
| Consiliere psihologică | Telefon | 50 min, tarif de bază 250 lei | Servicii. Include sprijinul pentru persoane cu boli fizice. |
| ↳ Sprijin pentru persoane cu boli fizice | Telefon | 50 min, tarif de bază 250 lei | Tarife și llms.txt. Suma este confirmată. |
| Terapie ocupațională pentru adulți cu dizabilități intelectuale | Telefon | De confirmat | Servicii. Preluarea solicitărilor este confirmată. |
| Reintegrare socială în relație cu Serviciul de Probațiune | Clarificare cu instituția și cabinetul | 50 min, tarif de bază 250 lei | Tarife și llms.txt. Suma este confirmată. |
| DBT pentru adolescenți | Articol educativ și surse | Fără ofertă de înscriere | Servicii și ghid pentru părinți. Caracterul educativ este explicit. |

**Atestarea și denumirea din registru.** La 4 decembrie am verificat în RUP I, ediția din 24 noiembrie 2026, numele, codul 32392, competența CBT și statutul de practicant în supervizare. În RUP II, ediția din 12 octombrie 2026, apar „AMIHĂESI NICOLETA, Cabinet individual de psihologie” și 1SV17874. [Colegiul Psihologilor din România](https://www.copsi.ro/index.php/registre)

**Date administrative.** Contact publică Strada Victor Babeș, Suceava, telefonul 0726 297 306 și e-mailul nicoletaamihaesi@yahoo.com. Cabinetul a confirmat CUI 54006851, calitatea de operator și ambele canale pentru cereri privind datele.

## Rezultatul fiecărui pas

Căile HTML, CSS și JS din tabel sunt relative la `NICO`. Directorul `scripts` se află în rădăcina proiectului.

| Pas | Stare | Fișiere sau componente | Rezultat și probă |
|---|---|---|---|
| 01 | Verificat | Proiect și teste inițiale | Versiunea 5565be8. Auditul static și cele 60 de combinații au trecut. Cele patru defecte din capturi au fost reproduse. |
| 02 | Verificat | HTML, ghiduri, llms, document intern și registre | Datele publicate și cele confirmate sunt în tabelul de mai sus. |
| 03 | Verificat | index.html · #servicii | Trei alegeri vizibile. DBT duce la articol. Am verificat legăturile către cerere, părinte și telefon, inclusiv accesul fără JavaScript. |
| 04 | Verificat | servicii.html · .service-list | Șapte secțiuni cu ancore înaintea ghidurilor. Testate destinațiile cu și fără JavaScript. Primul titlu este la y=605 px pe telefonul de 390 px. |
| 05 | Verificat | js/app.js, css/style.css | Traseul și ambele carusele au fost retrase. Numerotarea din profil folosește .process-number. FAQ, meniul și harta la cerere funcționează. |
| 06 | Verificat | tarife.html · .fee-list | Comparația începe înaintea ghidurilor. Primul serviciu apare la y=599 px pe telefon. Un singur rând pentru consiliere, care include sprijinul pentru persoane cu boli fizice. |
| 07 | Verificat | Acasă, Despre mine, Servicii, Tarife, FAQ, OfferCatalog, llms.txt, llms-full.txt | Șapte servicii, șapte rânduri de preț. OfferCatalog descrie tariful de bază de 250 RON pentru CBT individual, consiliere și reintegrare. Durata acestor ședințe este de 50 de minute. |
| 08 | Verificat | despre.html · .process-steps | La 320 px marginea din dreapta a celui de-al doilea card a trecut de la 394 la 306 px. Patru texte complete, inclusiv la zoom 400%. |
| 09 | Verificat | confidentialitate.html, termeni.html · .legal-hero | La 390 px marginea dreaptă a textului titlului a trecut de la 403 la 235 px. La zoom 400% textul încape în 320 px. |
| 10 | Verificat | css/style.css · .main-nav | La 667 × 375 și 844 × 390 meniul se derulează, iar ultima acțiune devine complet vizibilă. Antetul rămâne accesibil după derularea paginii. |
| 11 | Verificat | js/app.js · setMenuOpen | Tab, Shift+Tab, Escape, focus pe buton, alegerea unui link și schimbarea 1120 → 1121 → 1120 px verificate. Tranziția de vizibilitate care întârzia primul Tab a fost eliminată. |
| 12 | Verificat | confidentialitate.html | Denumire, calitatea de operator, CUI și adresă verificate. Telefonul și e-mailul aprobate sunt accesibile prin link. |
| 13 | Verificat | termeni.html, contact.html, tarife.html, ghiduri | Regula publicată cere contactarea psihoterapeutului cu minimum 24 de ore înainte. Noua oră se confirmă direct. |
| 14 | Verificat | referinte.html · #atestare | Registrul este primul. Am consultat ambele părți RUP. Nota despre backlinkuri a fost eliminată. Ancora #surse-dbt este separată. |
| 15 | Verificat | despre.html și cele trei ghiduri | Link către #atestare în dreptul profilului. Traseul din Despre mine a fost testat cu Enter, inclusiv la 390 px. |
| 16 | Verificat | css/style.css · .contact-list svg | Pictograme 24 × 24 px. După toate ajustările, cardul de contact pe telefon a scăzut de la 1.119 la 774 px, inclusiv rândul cu CUI înălțime. |
| 17 | Verificat | css/style.css · .contact-grid | La 1440 px formularul a trecut de la 417 la 696 px lățime, cardul de la 653 la 428 px. Verificat pragul 960/961 px. |
| 18 | Verificat | css/style.css · #programare | Ancora se așază la circa 96 px de marginea superioară la 320, 390 și 1440 px. Verificat accesul din meniu, din ghiduri și prin link direct. |
| 19 | Verificat | Ghidurile online și CBT, js/programare.js | Ambele butoane și meniul preselectează formatul relevant. Un parametru necunoscut lasă alegerea neutră. Selecția manuală ajunge în schiță. |
| 20 | Verificat | Ghidul pentru adolescenți | Meniul și cele două acțiuni principale trimit la telefon. Linkul DBT deschide articolul. Destinațiile au fost inspectate fără apel. |
| 21 | Verificat | js/programare.js · pageshow | Test real Chrome cu document restaurat, inclusiv format schimbat manual. Expirarea zilei și a orei au fost testate cu ceas fix. La reconstruirea documentului, mesajul se verifică din nou. |
| 22 | Verificat | contact.html · details, summary | Explicația despre date se deschide cu Enter. Schița și acțiunile rămân pe pagină. Există link separat către politică. |
| 23 | Verificat | contact.html și js/programare.js · copy | Am simulat copierea reușită și refuzul accesului. S-au verificat mesajul identic, selecția manuală și lipsa navigării externe. |
| 24 | Verificat | index.html și css/style.css · .hero | La 390 × 844 chipul începe la y=109 px, iar butonul la y=453 px. Tariful este vizibil. O singură resursă de portret încărcată pe dimensiunile testate. |
| 25 | Verificat | articole.html · .topic-links | Cele trei subiecte apar înaintea ghidurilor. Primul la y=221 px. Toate ancorele și revenirea în browser au fost testate. |
| 26 | Verificat | Acasă, Despre mine, Servicii, Tarife, Articole · .floating-contact | Contactele sunt în flux până la 1360 px, cu eliminarea dublurilor pe mobil. Am verificat prezența WhatsApp și SMS și poziționarea la 320, 390, 768 și 1440 px. |
| 27 | Verificat | css/style.css · WhatsApp | Alb pe verde #137340. Contrastul a crescut de la 1,98 la 5,91. Aceleași culori măsurate în stările normală, hover și focus. |
| 28 | Verificat | css/style.css · .brand-copy small | 12 px pe mobil. Pe documentele înguste, monograma se ascunde până la 360 px pentru a păstra numele și Contact pe același rând. |
| 29 | Verificat | css/style.css · .notice | Limită 70ch. Măsurat 528 px pe ecranul de 1440 px. Pe Tarife explicațiile sunt în introducere și în rândurile comparației. |
| 30 | Verificat | Titluri și etichete | Eliminate repetițiile Contact, Servicii, Listă de prețuri, Document informativ, Resurse și Evaluare. Numele de pe Acasă devine prezentare lângă portret. Etichetele pentru părinți și materialele DBT își păstrează rolul. |
| 31 | Verificat | index.html și js/app.js · repere | Durata și publicul sunt statice. Codul de numărare a fost eliminat. Valoarea 50 min este prezentă de la încărcare. |
| 32 | Verificat | scripts/test-programare.py | 84 de combinații, limite reale ale textului, meniul, ghidurile, schița, revenirea, clipboardul și canalele simulate. Teste trecute. |
| 33 | Verificat | 12 pagini, CSS, JavaScript și scripts/audit-live-site.mjs | Audit static, browser, git diff --check, zoom real, trasee, ancore, 112 și hartă la cerere verificate. Versiunea resurselor și indicatorul pentru verificarea ulterioară pe domeniu coincid. |

## Verificări după confirmările cabinetului

Auditul static, testele de browser pe 84 de combinații și verificarea diferențelor în Git au trecut. Am comparat cele 7 servicii, cele 7 rânduri de preț, cele 3 oferte în RON, FAQ, codul fiscal și adresa cu textele vizibile și rezumatele pentru motoarele de căutare. Am verificat marginile textului pe 5 pagini la 320, 390, 768, 961 și 1440 px. Toate cele 25 de verificări au trecut.

## Verificarea vizuală și publicarea

La ultima inspecție locală, 12 pagini au fost parcurse la 390 și 1440 px. Au fost controlate 194 de secțiuni, articole și subsoluri cumulate pe cele două dimensiuni. Textele secțiunilor se afișează de la încărcare, inclusiv în articolele lungi. [Capturi pe telefon](inspectie-local-390.jpg) · [Capturi pe desktop](inspectie-local-1440.jpg)
Pe domeniul public au fost parcurse aceleași 12 pagini la lățimile de 390 și 1440 px. [Capturi publice pe telefon](inspectie-public-390.jpg) · [Capturi publice pe desktop](inspectie-public-1440.jpg)

La citirea sitemapului, Search Console a identificat două adrese aflate în afara elementului XML principal. Corecția le include în același `urlset` cu celelalte zece. Auditul static și cel de producție folosesc acum un parser XML înainte de comparația cu lista de pagini canonice.

## Producție și indexare · 5 decembrie 2026

GitHub Pages a publicat versiunea `2776d38`. Auditul pe domeniu a trecut, iar cele 29 de fișiere publice, inclusiv cele 12 pagini HTML, au fost identice cu fișierele din commit. [Publicarea și verificarea pe domeniu](https://github.com/florincaciur/NICO/actions/runs/47434313995)

Google Search Console a procesat sitemapul corectat cu starea **Success** și **12 pagini descoperite**. Tabelul consemnează rezultatul inspecției individuale a fiecărei adrese și confirmarea primită pentru fiecare cerere. [Raportul sitemapurilor](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Apsihoterapeutnicoletaamihaesi.ro)

| Pagină | Rezultatul inspecției URL | Acțiune |
|---|---|---|
| Acasă | Indexată | Confirmată individual |
| Despre mine | Indexată | Confirmată individual |
| Servicii | Indexată | Confirmată individual |
| Tarife | Indexată | Confirmată individual |
| Articole | Indexată | Confirmată individual |
| Referințe profesionale | Indexată | Confirmată individual |
| Contact | Descoperită, în așteptarea indexării | Cerere de indexare acceptată |
| Psihoterapie CBT în Suceava | URL necunoscut la momentul inspecției | Cerere de indexare acceptată |
| Psihoterapie individuală online | URL necunoscut la momentul inspecției | Cerere de indexare acceptată |
| Psihoterapie pentru adolescenți în Suceava | URL necunoscut la momentul inspecției | Cerere de indexare acceptată |
| Confidențialitate | URL necunoscut la momentul inspecției | Cerere de indexare acceptată |
| Termeni și condiții | Exclusă la accesarea anterioară din cauza directivei `noindex` | Directiva publică a fost corectată, cerere de indexare acceptată |

Cabinetul a răspuns tuturor întrebărilor factuale din plan. Următoarea actualizare a statutului celor șase cereri depinde de procesarea Google.
