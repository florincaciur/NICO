# Cabinet de psihologie Nicoleta Amihăesi

Site static în limba română, publicat la [psihoterapeutnicoletaamihaesi.ro](https://psihoterapeutnicoletaamihaesi.ro/).

## Conținut și verificări

Directorul `NICO/` conține paginile, imaginile și fișierele pentru motoarele de căutare. Formularul de programare pregătește mesajul în browser. Vizitatorul îl trimite din WhatsApp sau din aplicația de e-mail.

- `node scripts/audit-site.mjs` verifică paginile, legăturile interne, resursele, datele structurate și adresele canonice din sitemap.
- `python scripts/test-programare.py` testează navigarea și formularul în Chrome cu Playwright.
- `node scripts/audit-live-site.mjs` verifică domeniul public după lansare.

GitHub Pages publică directorul `NICO/` prin fluxul [pages.yml](.github/workflows/pages.yml) la actualizarea ramurii `main`.
