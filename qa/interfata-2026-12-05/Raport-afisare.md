# Verificarea afișării și planul editorial

5 decembrie 2026

## Ce a fost modificat

Identitatea de prezentare folosește „Psihoterapeut” în antet, subsol, profil, text alternativ pentru portret, metadate și date structurate. Statutul de practicant în supervizare rămâne precizat. Denumirea juridică înregistrată „Cabinet individual de psihologie”, titlul Colegiului și al registrului oficial sunt transcrise exact.

Homepage-ul are șapte secțiuni compacte. Au fost retrase ilustrația decorativă, blocul separat de repere, fundalurile cu gradiente și traseele repetate către aceleași ghiduri. Informațiile despre durată, tarif și acces se află lângă acțiunile relevante. Articolul DBT rămâne accesibil printr-o intrare scurtă.

Portretul de desktop are o ramă dreptunghiulară discretă. Suprafețele folosesc culori calme și delimitări simple. Introducerile, cardurile și subsolul sunt mai compacte. Harta de pe Contact se încarcă la cerere și are o prezentare textuală.

## Lățimi după tipul conținutului

- Container exterior de maximum 1.180 px pentru liste de servicii, comparații și grile.
- Text de articol și document de 72ch, măsurat la 660 px în Chrome la lățimea de 1.440 px.
- Ghidurile au text de 660 px și informații secundare într-o coloană de 320 px la 1.440 px. Coloanele trec în flux vertical sub 850 px.
- Formularul măsoară 696 px, iar cardul de contact 428 px pe ecranul de 1.440 px.
- Mobilul folosește margini laterale de minimum 14 px și coloane adaptate conținutului.

## Măsurători ale paginilor

Înălțimile includ întregul document, inclusiv subsolul, cu primul răspuns FAQ deschis. Valorile sunt în pixeli CSS. Capturile și măsurătorile au fost realizate în aceeași versiune Chrome și cu aceleași dimensiuni.

| Pagină | Mobil 390 px, inițial | Mobil 390 px, final | Desktop 1440 px, inițial | Desktop 1440 px, final |
|---|---|---|---|---|
| Acasă | 7493 | 3767 | 6020 | 3056 |
| Despre mine | 5377 | 3973 | 3589 | 2807 |
| Servicii | 6788 | 5861 | 5410 | 4476 |
| Tarife | 5106 | 4336 | 3691 | 3037 |
| Articole | 5917 | 4837 | 4530 | 3857 |
| Referințe profesionale | 4948 | 3844 | 2930 | 2238 |
| Contact | 4696 | 3715 | 3295 | 2529 |
| Confidențialitate | 2517 | 2107 | 2183 | 1889 |
| Termeni | 2633 | 2199 | 2417 | 2037 |
| CBT în Suceava | 3650 | 3095 | 2414 | 2313 |
| Psihoterapie online | 3688 | 3101 | 2567 | 2305 |
| Ghid pentru părinți | 3581 | 3026 | 2518 | 2367 |

Homepage-ul a scăzut cu 49,7% pe mobil și cu 49,2% pe desktop. Pe tabletă, la 768 px, a scăzut de la 6.488 la 3.167 px. Spațierea secțiunilor este de regulă 28 px pe mobil și 48 px pe desktop. Reducerea provine atât din spațiere, cât și din reunirea conținutului repetat.

## Verificări

| Probă | Rezultat |
|---|---|
| Audit static | 12 pagini, 12 adrese canonice, 12 adrese în sitemap, JSON-LD și ancore valide |
| Teste în Chrome | 120 de combinații de pagină și lățime, de la 320 la 1.920 px |
| Limitele textului | Măsurate pe fiecare pagină în conținut și subsol, inclusiv când containerul exterior taie depășirile |
| Meniu | Landscape, derulare, acces la ultima acțiune, Escape și revenire la desktop |
| Formular și ghiduri | Validare, format preselectat, restaurare, clipboard, fus orar și cereri expirate |
| Hartă | Descărcare la cerere, înlocuirea prezentării cu iframe și destinația corectă |
| JavaScript dezactivat | Conținut lizibil, meniu accesibil, FAQ și contact direct |
| Canale de contact | Destinații WhatsApp și e-mail verificate prin simulare |
| Git | Verificare a spațiilor la final de rând trecută |

Inspecția vizuală a inclus toate cele 12 pagini la 390 și 1440 px, cu o verificare intermediară la 768 px. Verificarea folosește Chrome pe Windows și dimensiuni emulate. Dispozitivele fizice iOS și Android și livrarea efectivă a mesajelor nu au fost testate.

Detectorul Impeccable a semnalat regula globală pentru Inter și umbrele colorate. Fontul de corp folosește acum familia sistemului, iar umbra antetului a fost retrasă. Semnalele despre lipsa spațierii orizontale au fost evaluate în contextul containerului interior, care păstrează marginile măsurate.

## Dovezi

- [Homepage inițial pe mobil](home-initial-390.jpg)
- [Homepage final pe mobil](home-final-390.jpg)
- [Homepage inițial pe desktop](home-initial-1440.jpg)
- [Homepage final pe desktop](home-final-1440.jpg)
- [Cele 12 pagini pe mobil](pagini-final-390.jpg)
- [Cele 12 pagini pe desktop](pagini-final-1440.jpg)
- [Planul celor 100 de întrebări](../../PLAN-DEZVOLTARE-100-INTREBARI-PSIHOTERAPIE.md)

## Planul editorial

Documentul conține exact 100 de întrebări numerotate, în 10 teme. Fiecare întrebare are o destinație și indicații de redactare. Cele 30 de destinații includ 25 de articole noi și 5 pagini existente. Pagina centrală adaugă a 26-a adresă nouă. Etapele, sursele, legăturile interne și modelul de articol sunt precizate în plan.

Selecția este editorială, susținută de ghiduri de informare și de temele recurente din FAQ-urile cabinetelor. Raportul Search Console pentru 4 septembrie–3 decembrie 2026 conține 66 de clicuri, 274 de afișări și 15 interogări vizibile. Cererea observată despre cost, Suceava, contact și pregătire susține prioritățile lotului 1.

## Publicare

Interfața a fost publicată în versiunea `632dff3`. Fluxul GitHub Pages și verificarea automată a domeniului au trecut. [Rezultatul publicării](https://github.com/florincaciur/NICO/actions/runs/47518711747)
