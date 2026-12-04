# Plan de prompturi pentru remedierea interfeței

**Site-ul Nicoletei Amihăesi · 12 pagini · 4 decembrie 2026**
Plan bazat pe [evaluarea completă](.impeccable/critique/2026-12-04T12-32-39Z__nico.md) și pe [capturile de referință](.impeccable/critique/evidence/nico-mobile-interface-2026-12-04.png), la versiunea `5565be8`.

## Cum folosești planul

1. Deschide proiectul `C:\Users\flori\Documents\nico` în Codex. Într-o conversație nouă copiază mai întâi instrucțiunile comune, apoi textul promptului dorit. În aceeași conversație poți continua cu numărul pasului.
2. Începe cu 01 și 02. Tabelul de la 02 începe cu datele deja publicate și arată separat ce mai trebuie confirmat. Dacă schimbi conversația, transmite tabelul și rezultatele pașilor de care depinde următoarea modificare.
3. Urmează în ordine pașii 03–31. Dacă lipsesc răspunsuri despre servicii, tarife sau proceduri, amână doar modificările factuale respective de la 07, 12 și 13. Poți începe imediat cu 08–11 și 16–18. Evită editarea simultană a acelorași fișiere.
4. Încheie cu 32 și 33. Bifează un pas după verificare. Marchează separat punctele în așteptare și testele care nu au putut fi rulate.

## Instrucțiuni comune de copiat o singură dată

```text
Lucrează în C:\Users\flori\Documents\nico. Site-ul static este în NICO. Citește PLAN-PROMPTURI-REMEDIERE-INTERFATA.md și raportul .impeccable/critique/2026-12-04T12-32-39Z__nico.md.

Execută pasul cerut. Pentru un pas de implementare modifică fișierele și verifică rezultatul. Identifică elementele după selectori și conținut, deoarece numerele liniilor pot varia. Dacă pasul este deja rezolvat, verifică-l și consemnează dovada. Respectă modificările locale existente și limitează diferențele la scopul pasului.

Păstrează identitatea vizuală, formulările profesionale și avertizările despre urgențe, legăturile existente, funcționarea fără JavaScript și distincția dintre propunerea unei ore și confirmarea cabinetului. Folosește doar informații aprobate pentru schimbări de preț, statut, servicii sau proceduri. Semnalează datele lipsă și continuă părțile independente.

Lucrează local. Testează cu date fictive și interceptează canalele externe. Trimiterea de mesaje, apelurile, commitul, pushul și publicarea cer o instrucțiune separată. Oprește serverele temporare la final.

Pentru fiecare pas raportează numărul, fișierele și selectorii modificați, probele efectuate, rezultatul observat și ce mai lipsește. Folosește „verificat”, „parțial”, „în așteptare” sau „deja rezolvat și verificat”. Pentru schimbările vizuale compară în browser situația înainte și după.
```

## Index și listă de verificare

**Pregătire**

- [ ] [01 · Stabilește punctul de plecare](#pas-01)
- [ ] [02 · Centralizează datele de confirmat cu cabinetul](#pas-02)

**P1 · Servicii și tarife**

- [ ] [03 · Înlocuiește traseul de pe Acasă cu alegeri explicite](#pas-03)
- [ ] [04 · Afișează cele șapte servicii fără derulare orizontală](#pas-04)
- [ ] [05 · Retrage codul traseului și al caruselelor](#pas-05)
- [ ] [06 · Reorganizează comparația de tarife](#pas-06)
- [ ] [07 · Aliniază sumele și disponibilitatea în toate sursele](#pas-07)

**P1 · Mobil și navigație**

- [ ] [08 · Repară cele patru etape de pe Despre mine](#pas-08)
- [ ] [09 · Afișează integral titlurile documentelor](#pas-09)
- [ ] [10 · Permite derularea meniului în poziție orizontală](#pas-10)
- [ ] [11 · Corectează starea și controlul meniului din tastatură](#pas-11)

**P1 · Documente și încredere**

- [ ] [12 · Finalizează informația publică de confidențialitate](#pas-12)
- [ ] [13 · Completează anularea și reprogramarea în Termeni](#pas-13)
- [ ] [14 · Pune registrul profesional primul și elimină nota despre backlinkuri](#pas-14)
- [ ] [15 · Leagă profilul profesional de sursa de verificare](#pas-15)

**P2 · Formular și ghiduri**

- [ ] [16 · Redimensionează pictogramele de contact](#pas-16)
- [ ] [17 · Dă mai mult spațiu formularului](#pas-17)
- [ ] [18 · Elimină decalajul dublu la programare](#pas-18)
- [ ] [19 · Preselectează formatul ședinței în cele două ghiduri](#pas-19)
- [ ] [20 · Păstrează telefonul ca prim pas pentru părinți](#pas-20)
- [ ] [21 · Restaurează schița după revenirea din Confidențialitate](#pas-21)
- [ ] [22 · Explică utilizarea datelor în formular](#pas-22)
- [ ] [23 · Adaugă copierea mesajului și alternativa manuală](#pas-23)

**P2 · Acasă, Articole și contact rapid**

- [ ] [24 · Adu portretul în primul ecran pe telefon](#pas-24)
- [ ] [25 · Pune indexul articolelor înaintea ghidurilor](#pas-25)
- [ ] [26 · Elimină suprapunerea comenzilor de contact pe mobil](#pas-26)
- [ ] [27 · Crește contrastul simbolului WhatsApp](#pas-27)

**P3 · Finisaje vizuale**

- [ ] [28 · Mărește descriptorul profesional de sub nume](#pas-28)
- [ ] [29 · Scurtează rândurile din notificări](#pas-29)
- [ ] [30 · Elimină etichetele care repetă titlul](#pas-30)
- [ ] [31 · Afișează durata și publicul fără animație](#pas-31)

**Verificare finală**

- [ ] [32 · Adaugă verificările care ar fi prins defectele](#pas-32)
- [ ] [33 · Validează toate cele 12 pagini și închide raportul](#pas-33)

## Pregătire

<a id="pas-01"></a>

### 01 · Stabilește punctul de plecare

Primul pas.

```text
Citește raportul și compară versiunea curentă cu 5565be8.
Notează HEAD, modificările locale și cele 12 pagini.
Rulează node scripts/audit-site.mjs și python scripts/test-programare.py din rădăcină.
Folosește Chrome și Playwright cu serviciile externe interceptate.
Reproduce cele patru defecte din captura raportului la dimensiunile indicate.
Identifică ce s-a rezolvat deja și ce erori existau înaintea intervenției.
Livrează lista cu rezultatele inițiale, fără modificări în surse.
```

<a id="pas-02"></a>

### 02 · Centralizează datele de confirmat cu cabinetul

**Pași anteriori** · 01

```text
Compară NICO/index.html, servicii.html, tarife.html, contact.html, referinte.html, cele trei ghiduri și documentele cabinetului aprobate explicit pentru site.
Fă un tabel cu serviciul, publicul, disponibilitatea, acțiunea permisă, durata, prețul, sursa și data confirmării.
Include separat reintegrarea socială și consilierea pentru boli fizice, ambele afișate la 250 lei.
Distinge consilierea generală de denumirea specifică din Tarife până la clarificare.
Notează identitatea oficială, adresa, contactul pentru date personale și procedura de anulare/reprogramare.
Marchează fiecare câmp drept „confirmat”, „publicat, de reconfirmat” sau „necunoscut”.
O mențiune pe site dovedește ce s-a publicat.
Cere doar confirmările lipsă, într-un singur mesaj.
Continuă lucrările independente.
Livrează tabelul în chat, fără modificări în site.
```

## P1 · Servicii și tarife

<a id="pas-03"></a>

### 03 · Înlocuiește traseul de pe Acasă cu alegeri explicite

**Pași anteriori** · 01–02

```text
În NICO/index.html înlocuiește traseul numerotat și caruselul alăturat cu o listă vizibilă.
Pentru ședința individuală CBT folosește „Propune o dată și o oră” către contact.html#programare.
Pentru adolescenți oferă „Citește ghidul pentru părinți”.
Pentru cuplu, familie și alte solicitări care necesită confirmare folosește „Sună pentru detalii” către tel:+40726297306.
Mută linkul DBT în resurse, cu „Citește articolul” către articole.html#dbt-adolescenti.
Păstrează ancorele #parcurs-servicii, #servicii, #servicii-principale și #dbt-adolescenti pe zonele corespunzătoare.
Verifică în browser traseul adultului, al părintelui și al cititorului la 390 și 1440 px, inclusiv fără JavaScript.
Codul comun al caruselelor se curăță la 05.
```

<a id="pas-04"></a>

### 04 · Afișează cele șapte servicii fără derulare orizontală

**Pași anteriori** · 02

```text
În NICO/servicii.html și NICO/css/style.css transformă caruselul într-o listă de secțiuni cu titluri și acțiuni, imediat după introducere.
Mută „Înainte de prima ședință” după listă.
Păstrează #psihoterapie, #cuplu, #familie, #evaluare, #consiliere, #ocupationala și #reintegrare.
Menține separat secțiunea educativă #dbt-adolescenti cu sursele și informația despre urgențe.
Verifică accesul direct la fiecare ancoră, inclusiv cu JavaScript dezactivat.
Titlul vizat trebuie să fie vizibil sub antet și fiecare opțiune accesibilă fără glisare laterală.
```

<a id="pas-05"></a>

### 05 · Retrage codul traseului și al caruselelor

**Pași anteriori** · 03 și 04

```text
Caută în toate paginile utilizările data-journey, data-service-carousel, data-carousel-* și ale claselor aferente.
În NICO/js/app.js și NICO/css/style.css elimină doar logica, controalele, textele și regulile rămase fără utilizări.
Verifică separat clasele comune precum .service-card și .cards.
Dacă un carusel este încă folosit, păstrează-i funcționarea și afișează „1 din 7” când este vizibilă o singură poziție.
Testează FAQ, meniul, ghidurile, harta la cerere și linkurile vechi.
Raportează ce cod a rămas și unde este folosit.
```

<a id="pas-06"></a>

### 06 · Reorganizează comparația de tarife

**Pași anteriori** · 02

```text
În NICO/tarife.html, pune imediat după introducere comparația serviciilor.
Evidențiază ședința individuală CBT, 50 de minute, 250 lei orientativ conform informației publicate, cu variantele la cabinet și online.
Afișează numele, durata cunoscută, prețul și pasul următor pe rânduri compacte cu etichete lizibile pe telefon.
Mută .paths sub comparație.
Pentru prețurile care se stabilesc la telefon folosește „Se confirmă telefonic”.
Păstrează separat decizia asupra celor două sume de 250 lei de la 07.
Verifică la 390 px că lista începe înaintea ghidurilor și fiecare preț se poate asocia fără echivoc serviciului său.
```

<a id="pas-07"></a>

### 07 · Aliniază sumele și disponibilitatea în toate sursele

**Pași anteriori** · 02, 03, 04 și 06 · date confirmate pentru schimbările factuale

```text
Aplică tabelul confirmat la 02.
Pentru reintegrare socială și consiliere pentru boli fizice decide separat, conform răspunsului cabinetului, dacă se afișează suma sau „Se confirmă telefonic”.
Distinge prețul de disponibilitatea serviciului.
Verifică formulările din Acasă, FAQ, Servicii, Tarife, Contact și ghiduri, apoi metadatele, JSON-LD inclusiv OfferCatalog, NICO/llms.txt și NICO/llms-full.txt.
Modifică doar aparițiile afectate de decizia confirmată.
DBT rămâne material educativ în lipsa unei oferte confirmate.
Livrează o comparație pe servicii între textul vizibil și datele structurate.
Pentru fiecare valoare necunoscută indică exact ce decizie lipsește, fără să inventezi ori să ștergi automat un preț.
```

## P1 · Mobil și navigație

<a id="pas-08"></a>

### 08 · Repară cele patru etape de pe Despre mine

**Pași anteriori** · 01

```text
În NICO/despre.html elimină stilul inline care impune două coloane pe grupul „Un proces în patru repere”.
În NICO/css/style.css folosește o clasă dedicată cu repeat(2,minmax(0,1fr)) și o singură coloană la maximum 680 px.
Verifică cele patru texte, în special „Evaluare” și „Consolidare”, la 320, 360 și 390 px.
Verifică și 681 și 1440 px.
Măsoară marginile textului și ale cardurilor, inclusiv când secțiunea ascunde depășirile.
```

<a id="pas-09"></a>

### 09 · Afișează integral titlurile documentelor

**Pași anteriori** · 01

```text
Adaugă o clasă comună titlurilor din NICO/confidentialitate.html și NICO/termeni.html.
În CSS aplică la maximum 680 px font-size:clamp(2rem,8.5vw,3rem) și overflow-wrap:anywhere ca rezervă.
Păstrează titlul românesc integral.
Verifică la 320, 360, 390 px și la zoom 400% pornind de la 1280 px.
Ultimele litere din „confidențialitate” trebuie să fie vizibile.
Precizează dacă ai testat zoom real sau numai lățimea echivalentă.
```

<a id="pas-10"></a>

### 10 · Permite derularea meniului în poziție orizontală

**Pași anteriori** · 01

```text
În NICO/css/style.css folosește aceeași variabilă pentru înălțimea antetului și poziția meniului mobil.
Pornește de la 76 px pe telefon și 86 px la lățimile intermediare, apoi verifică înălțimea reală.
Limitează panoul la calc(100dvh - var(--nav-height)), cu overflow-y:auto și overscroll-behavior:contain.
Aplică regula meniului interactiv.
La 667 × 375 și 844 × 390 trebuie să ajungi la ultimul link derulând în meniu, cu butonul de închidere accesibil.
Testează și după derularea paginii, apoi fără JavaScript.
```

<a id="pas-11"></a>

### 11 · Corectează starea și controlul meniului din tastatură

**Pași anteriori** · 10

```text
În NICO/js/app.js folosește o singură rutină de deschidere și închidere.
Sincronizează aria-expanded, .is-open, .menu-open și „Deschide meniul” / „Închide meniul”.
Închide la Escape, la alegerea unui link și la trecerea peste 1120 px.
La Escape readu focusul pe buton.
La schimbarea lățimii evită mutarea focusului pe un element ascuns.
Verifică Tab, Shift+Tab, Escape, trecerea 1120 → 1121 → 1120 px și accesul la pagină după închidere.
Pe documentele cu antet simplu scriptul trebuie să ruleze fără erori.
```

## P1 · Documente și încredere

<a id="pas-12"></a>

### 12 · Finalizează informația publică de confidențialitate

**Pași anteriori** · 02 · identitate și contact confirmate

```text
În NICO/confidentialitate.html înlocuiește instrucțiunea „Înainte de publicarea comercială” cu informații aprobate despre operator, sediul profesional și contactul pentru date personale.
Descrie fidel pregătirea locală a mesajului, transmiterea textului către aplicația aleasă, trimiterea efectivă de către utilizator și alternativa telefonică.
Verifică din previzualizarea programării că politica este accesibilă și datele sunt ușor de găsit.
Dacă lipsesc informații oficiale, livrează separat textul propus și câmpurile de confirmat.
Nu insera substituenți pe pagina publică și nu declara documentul validat juridic.
```

<a id="pas-13"></a>

### 13 · Completează anularea și reprogramarea în Termeni

**Pași anteriori** · 02 · procedură confirmată

```text
În NICO/termeni.html înlocuiește nota „Înainte de lansare” cu datele aprobate și pașii reali pentru anulare sau schimbarea orei.
Indică exact canalul convenit și cum se confirmă schimbarea.
Include termene sau costuri numai dacă au fost comunicate de cabinet.
Aliniază indicația din NICO/contact.html cu procedura confirmată și actualizează data documentului când se aprobă conținutul.
Verifică legăturile de telefon sau e-mail și concordanța cu explicația confirmării manuale.
Dacă procedura lipsește, marchează numai această parte în așteptare.
```

<a id="pas-14"></a>

### 14 · Pune registrul profesional primul și elimină nota despre backlinkuri

**Pași anteriori** · 02

```text
În NICO/referinte.html elimină paragraful despre linkuri outbound și backlinkuri.
Pune Registrul unic al psihologilor înaintea clinicii și aparițiilor media.
Grupează numele, codul publicat 32392, statutul profesional și linkul oficial într-o secțiune cu id="atestare".
Păstrează separat sursele clinice și ancora #surse-dbt.
Verifică destinația registrului și data sursei.
Dacă nu poți revalida statutul, păstrează formularea datată și precizează limita în raportul de lucru.
```

<a id="pas-15"></a>

### 15 · Leagă profilul profesional de sursa de verificare

**Pași anteriori** · 14

```text
În NICO/despre.html adaugă lângă statutul profesional și cod linkul „Verifică atestarea profesională” către referinte.html#atestare.
Folosește aceeași destinație pentru linkurile despre atestare din ghiduri, când scopul lor este verificarea statutului.
Păstrează linkurile către studiile clinice la destinația corespunzătoare.
Testează cu tastatura și la 390 px traseul Despre mine → secțiunea de atestare → registrul oficial.
```

## P2 · Formular și ghiduri

<a id="pas-16"></a>

### 16 · Redimensionează pictogramele de contact

**Pași anteriori** · 01

```text
În NICO/css/style.css setează width:24px și height:24px pe .contact-list svg.
Aliniază conținutul .contact-list li la începutul rândului.
Verifică telefonul, e-mailul, adresa și programul la 390 și 1440 px.
Pictogramele trebuie să măsoare 24 × 24 px, rândurile să urmărească înălțimea textului, iar adresa de e-mail să rămână lizibilă.
Raportează înălțimea blocului de contact înainte și după.
```

<a id="pas-17"></a>

### 17 · Dă mai mult spațiu formularului

**Pași anteriori** · 16

```text
În NICO/css/style.css separă regulile pentru .contact-grid de .intro-grid și .about-grid.
Peste 960 px folosește minmax(0,1.3fr) minmax(0,.8fr) și align-items:start.
Până la 960 px păstrează o coloană.
În NICO/contact.html păstrează lângă formular durata, prețul și explicația confirmării.
Verifică la 390, 960, 961 și 1440 px că data și ora încap, contactul se citește și formularul are pe desktop coloana mai largă.
Controlează și Acasă și Despre mine pentru efecte nedorite.
```

<a id="pas-18"></a>

### 18 · Elimină decalajul dublu la programare

**Pași anteriori** · 17

```text
În NICO/css/style.css elimină scroll-margin-top:6rem de pe #programare dacă rădăcina păstrează scroll-padding-top:96px.
Verifică la 390 și 1440 px accesul din meniu, dintr-un ghid și prin adresa directă contact.html#programare.
Titlul și începutul formularului trebuie să fie vizibile imediat sub antet, fără decalajul cumulat de 192 px.
Controlează și #location-title și o ancoră din Articole.
```

<a id="pas-19"></a>

### 19 · Preselectează formatul ședinței în cele două ghiduri

**Pași anteriori** · 01

```text
Actualizează ambele butoane din NICO/psihoterapie-online.html către contact.html?format=online#programare și pe cele din NICO/psihoterapie-cbt-suceava.html către contact.html?format=cabinet#programare.
În NICO/js/programare.js acceptă la intrarea inițială exclusiv „online” și „cabinet”, mapate la opțiunile „online” și „la cabinet în Suceava”.
Selecția rămâne editabilă.
La revenire păstrează opțiunea vizitatorului.
Ignoră parametrii necunoscuți și păstrează alegerea neutră pe acces direct.
Verifică fiecare caz și faptul că formatul corect ajunge în previzualizare.
Data și ora rămân în formular.
```

<a id="pas-20"></a>

### 20 · Păstrează telefonul ca prim pas pentru părinți

**Pași anteriori** · 02–04

```text
În NICO/psihoterapie-adolescenti-suceava.html verifică acțiunea din introducere, din panoul final și din navigație.
Cele două acțiuni principale pentru părinte trebuie să deschidă tel:+40726297306.
Dacă navigația generică trimite la formularul individual, explicitează „Ședință individuală” sau oferă pe această pagină „Sună pentru detalii”.
Păstrează întrebările despre participare, confidențialitate și alegerea metodei.
Verifică traseul Acasă → ghid → telefon și linkul educativ DBT fără lansarea unui apel.
```

<a id="pas-21"></a>

### 21 · Restaurează schița după revenirea din Confidențialitate

**Pași anteriori** · 19

```text
În NICO/js/programare.js înlocuiește resetarea necondiționată la pageshow.
Separă actualizarea datei minime de invalidarea previzualizării.
La restaurarea documentului, afișează schița deja verificată numai dacă valorile coincid și data și ora sunt încă valide în Europe/Bucharest.
La expirare arată eroarea lângă ora sau data afectată, asociaz-o câmpului și mută focusul acolo.
La editare invalidează schița.
Revalidează înainte de fiecare canal extern.
Folosește memoria documentului, fără stocare persistentă.
Testează Back cu documentul restaurat, revenirea după expirare, o schimbare de zi, editarea și o încărcare nouă.
Raportează separat comportamentul când browserul reconstruiește pagina.
```

<a id="pas-22"></a>

### 22 · Explică utilizarea datelor în formular

**Pași anteriori** · 21 · corelează cu 12

```text
În NICO/contact.html adaugă lângă previzualizare o explicație extensibilă prin details și summary, de exemplu „Cum sunt folosite datele mele?”.
Reia pe scurt informația tehnică verificată despre generarea mesajului în browser, aplicația externă și trimiterea de către utilizator.
Păstrează linkul distinct „Politica de confidențialitate”.
Evită duplicarea documentului integral.
Deschide și închide explicația cu tastatura.
Verifică faptul că mesajul, câmpurile și butoanele rămân disponibile fără a părăsi pagina.
```

<a id="pas-23"></a>

### 23 · Adaugă copierea mesajului și alternativa manuală

**Pași anteriori** · 21 și 22

```text
În NICO/contact.html și NICO/js/programare.js adaugă „Copiază mesajul”, type="button", lângă previzualizare.
Tratează separat acțiunea de copiere.
În handlerul delegat acceptă explicit doar „wa” și „email” pentru navigare, ca butonul nou să nu deschidă e-mailul.
La click copiază textul exact al schiței valide și anunță reușita prin role="status".
Dacă API-ul clipboard lipsește sau refuză accesul, selectează mesajul și afișează instrucțiunea de copiere manuală.
Testează ambele situații, o oră expirată, editarea și cele două canale simulate.
Copierea trebuie să păstreze schița și să producă zero navigări externe.
```

## P2 · Acasă, Articole și contact rapid

<a id="pas-24"></a>

### 24 · Adu portretul în primul ecran pe telefon

**Pași anteriori** · 03

```text
În NICO/index.html și NICO/css/style.css folosește portretul existent într-un format compact lângă prezentare pe mobil.
Refolosește picture și imaginile responsive, actualizând sizes dacă este necesar.
Ascunde ornamentul în versiunea compactă și setează .hero-note svg la 22 × 22 px.
La 390 × 844 trebuie să se vadă chipul, tariful și acțiunea principală.
Verifică la 320 și 1440 px citirea introducerii, încadrarea feței și încărcarea unei singure versiuni potrivite a portretului.
```

<a id="pas-25"></a>

### 25 · Pune indexul articolelor înaintea ghidurilor

**Pași anteriori** · 01

```text
În NICO/articole.html folosește H1 „Articole și ghiduri”.
Imediat după introducere pune linkuri descriptive către „Atacul de panică” (#atac-panic), „Evaluarea psihologică” (#evaluare-psihologica) și „DBT pentru adolescenți” (#dbt-adolescenti).
Mută .paths după index.
Păstrează conținutul clinic, sursele, ancorele și un singur H1.
Testează la 390 px alegerea fiecărui subiect, revenirea cu Back și accesul direct din altă pagină.
```

<a id="pas-26"></a>

### 26 · Elimină suprapunerea comenzilor de contact pe mobil

**Pași anteriori** · 03, 04, 06 și 25

```text
Pe Acasă, Despre mine, Servicii, Tarife și Articole scoate WhatsApp și SMS din poziția fixă atunci când ar acoperi conținutul.
Folosește linkuri cu text în pagină sau în subsol, reutilizând contactele existente.
Asigură acces direct pe Articole.
Evită dublarea linkurilor în navigarea cu Tab.
La 320, 390 și 768 px derulează paginile și verifică vizibilitatea textului, a butoanelor și a focusului.
Testează destinațiile prin inspecție, fără trimiterea vreunui mesaj.
```

<a id="pas-27"></a>

### 27 · Crește contrastul simbolului WhatsApp

**Pași anteriori** · 26

```text
În NICO/css/style.css găsește toate stările butonului WhatsApp care folosesc alb pe #25D366.
Pentru simbolul alb încearcă #137340.
Măsoară contrastul din culorile efectiv randate în stările normală, hover și focus.
Urmărește minimum 3:1 pentru simbol și minimum 4,5:1 dacă există text obișnuit.
Păstrează numele accesibil al linkului.
Raportează raportul măsurat înainte și după pe componentele care sunt încă afișate.
```

## P3 · Finisaje vizuale

<a id="pas-28"></a>

### 28 · Mărește descriptorul profesional de sub nume

**Pași anteriori** · 10 și 11

```text
În NICO/css/style.css mărește .brand-copy small de la 9 px la 12 px pe mobil.
Ajustează spațiul dintre litere și între elemente dacă este necesar.
Verifică antetul și subsolul la 320, 390 și 681 px, inclusiv antetul simplificat al documentelor cu butonul Contact.
Numele, descriptorul și comanda de navigare trebuie să încapă fără tăiere sau suprapunere.
```

<a id="pas-29"></a>

### 29 · Scurtează rândurile din notificări

**Pași anteriori** · 06 și 25

```text
În NICO/css/style.css limitează lățimea textului notificărilor lungi la aproximativ 70ch, aplicând max-inline-size textului sau unui element interior.
Ajustează local în paginile cu .notice unde este necesar.
Verifică pe Tarife, Servicii și Articole la 390 și 1440 px.
Informația despre urgențe, prețurile și legăturile din text trebuie să rămână lizibile și complete.
```

<a id="pas-30"></a>

### 30 · Elimină etichetele care repetă titlul

**Pași anteriori** · 03–06 și 25

```text
Verifică pe toate cele 12 pagini etichetele .eyebrow de deasupra titlurilor.
Elimină doar repetițiile exacte sau lipsite de informație, începând cu „Contact” deasupra paginii de programare.
Păstrează etichetele care precizează publicul sau natura informativă, inclusiv „Ghid pentru părinți” și „Informare · DBT pentru adolescenți”.
Verifică ierarhia titlurilor și spațierea după eliminare.
Enumeră punctual textele retrase.
```

<a id="pas-31"></a>

### 31 · Afișează durata și publicul fără animație

**Pași anteriori** · 03

```text
În NICO/index.html afișează „50 min” și „Copii, adolescenți și adulți” static.
Retrage data-counter și data-suffix de pe valorile informative, eliminând și repetițiile de text.
În NICO/js/app.js elimină funcția și observatorul de numărare dacă nu mai au utilizări.
Verifică la încărcare, la derulare, cu mișcare redusă și fără JavaScript că durata afișată este întotdeauna 50 de minute.
```

## Verificare finală

<a id="pas-32"></a>

### 32 · Adaugă verificările care ar fi prins defectele

**Pași anteriori** · 08–11, 19–23 și 26

```text
Extinde punctual scripts/test-programare.py pentru regresiile pe care testul document.scrollWidth nu le acoperă.
La 320, 360 și 390 px verifică limitele textului din titlul politicii și din toate cele patru etape ale profilului.
Testează meniul în poziție orizontală, Escape și trecerea peste 1120 px.
Acoperă formatul din ghiduri, Back și expirarea schiței, copierea permisă/refuzată și lipsa navigării la copiere.
Folosește o oră de test fixată și interceptează WhatsApp, e-mailul și serviciile externe.
Păstrează verificările existente pentru date, fus orar și funcționare fără JavaScript.
Raportează distinct ce necesită inspecție vizuală.
```

<a id="pas-33"></a>

### 33 · Validează toate cele 12 pagini și închide raportul

**Pași anteriori** · 01–32 · verifică și pașii rămași în așteptare

```text
Rulează node scripts/audit-site.mjs, python scripts/test-programare.py și git diff --check.
Verifică vizual toate paginile la 390 × 844 și 1440 × 900 și defectele inițiale la dimensiunile lor.
Verifică și 320 px, 667 × 375, zoom, tastatură, mișcare redusă și JavaScript dezactivat.
Urmează traseele adult online, părinte, comparare tarife, verificare profesională și cerere → confidențialitate → revenire.
Controlează ancorele, un singur H1, canonical, JSON-LD, regulile de indexare, încărcarea hărții la cerere și accesul la informațiile despre urgențe.
Dacă ai schimbat resurse comune, verifică politica proiectului pentru versiunile CSS/JS și concordanța cu deploymentMarker din scripts/audit-live-site.mjs.
Compară din nou cu raportul fiecare dintre pașii 03–31.
Livrează un tabel cu numărul, rezultatul, dovada și ce lipsește.
Corectează regresiile în aria lucrării și repetă verificările afectate.
Diferențiază implementarea locală verificată, datele de confirmat și verificările neefectuate.
Publicarea și verificarea ulterioară pe domeniu sunt operațiuni distincte.
```

## Model de rezultat pentru verificarea finală

| Pas | Stare | Fișiere și zone modificate | Probă și rezultat observat | Date sau teste în așteptare |
|---|---|---|---|---|
| 08 | De completat | Etapele de pe Despre mine | Verifică marginile textului la 320, 360 și 390 px | De completat |

În raportul final, adaugă câte un rând pentru fiecare modificare 03–31. Menționează versiunea testată și separă rezultatele automate de inspecția vizuală. Un test neexecutat rămâne deschis.
