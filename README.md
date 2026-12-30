# Menu Banana

Sito statico Nuxt. I contenuti stanno in `content/*.json` e si modificano da `/admin` (Decap CMS);
ogni salvataggio è un commit su `main` che fa ripartire la build Netlify.

```bash
npm install
npm run dev
```

## Accesso all'admin (DecapBridge, una volta sola)

1. Crea un fine-grained token GitHub limitato a questo repo, permesso **Contents: read and write**.
2. Su https://decapbridge.com aggiungi il sito (`biroplane/banana`) e incolla il token.
3. Copia il blocco `backend` generato in `public/admin/config.yml`.
4. Invita l'editor via email.

Alla scadenza del token il salvataggio smette di funzionare: creane uno nuovo e aggiornalo su DecapBridge.

## Import da Airtable (una volta sola)

Esporta in CSV dalla "Grid view" le tabelle del menu e delle info, poi:

```bash
node scripts/import-airtable.mjs menu.csv info.csv
```

Test dello script: `node --test scripts/`
