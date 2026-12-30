# Menu Banana

Sito statico Nuxt. I contenuti si modificano da `/admin` (Decap CMS);
ogni salvataggio è un commit su `main` che fa ripartire la build Netlify.

- `content/dishes/*.md`: un piatto per file; `category` è il nome del file della categoria.
- `content/categories/*.md`: una categoria per file.
- `content/info.json`: le info utili.

```bash
npm install
npm run dev
node --test scripts/*.test.mjs
```

## Accesso all'admin (DecapBridge, una volta sola)

1. Crea un fine-grained token GitHub limitato a questo repo, permesso **Contents: read and write**.
2. Su https://decapbridge.com aggiungi il sito (`biroplane/banana`) e incolla il token.
3. Copia il blocco `backend` generato in `public/admin/config.yml`.
4. Invita l'editor via email.

Alla scadenza del token il salvataggio smette di funzionare: creane uno nuovo e aggiornalo su DecapBridge.
