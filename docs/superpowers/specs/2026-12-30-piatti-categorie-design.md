# Piatti e categorie come entità separate

**Perché:** un unico form con liste annidate (`content/menu.json`) è scomodo in Decap CMS.

**Approvato**
- `content/categories/<slug>.md`: `title`, `order`.
- `content/dishes/<slug>.md`: `name`, `category` (slug della categoria), `price`, `description`, `enabled`, `order`.
- La relazione sta solo nel piatto; i piatti di una categoria si ricavano.
- Il sito legge i file in build (`import.meta.glob` + `yaml`) e appare come prima.
- `content/info.json` invariato. Via `menu.json` e l'import da Airtable.

**Scartati:** lista ordinata nella categoria (relazione duplicabile); `@nuxt/content` (troppo pesante).

**Scelta dell'implementatore:** un piatto la cui categoria non esiste più compare in "Altro", non sparisce.

## Piano

1. `app/utils/menu.ts`: `buildMenu(categoryFiles, dishFiles)`, con test in `scripts/menu.test.mjs`.
2. Migrazione una tantum, confrontata con il vecchio `menu.json`.
3. Raccolte Decap, `app.vue`, README.
4. `npm run generate` e confronto del testo della pagina prima/dopo.
