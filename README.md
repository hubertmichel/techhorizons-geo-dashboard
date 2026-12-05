# TechHorizons — Dashboard GEO

Observatoire privé de la visibilité de TechHorizons : pages publiques, Google Search Console et réponses des moteurs d’IA, avec preuves, imports et historique.

Ce dépôt contient le code de la **version 2 publiée**, issue du commit Sites `5ffdabb18443ae9e2a62555d1725cbbc16f6f512`, ainsi que les instructions de prise en main. Les données de collecte et les clés de production restent dans leur environnement d’origine.

## Fonctionnalités

- Panel de 30 questions, six groupes et sept pages suivies.
- Journal des citations, réponses, sources et vérification des preuves.
- Mesures Search Console par page et par requête, traitées séparément.
- Collecte des pages publiques et tests OpenAI API, distincts des interfaces grand public.
- Imports CSV, exports CSV/JSON et archives restaurables.
- Protocole de collecte et journal d’exécution persistants.

## Installation locale

Prérequis : Node.js **22.13 ou supérieur** et npm. Depuis un clone du dépôt :

```bash
npm run install:ci
npm run dev
```

Le profil portable utilise le port `5173`. Le stockage local Wrangler est distinct de la base de production.

Pour configurer les sources localement, copier `.dev.vars.example` en `.dev.vars` et renseigner uniquement les accès nécessaires. Ne jamais commiter ce fichier. Le modèle d’exemple laisse les appels OpenAI désactivés.

## Vérification

```bash
node tests/geo.test.mjs
node tests/collection.test.mjs
npx tsc --noEmit
npm run build
```

Les deux suites de tests métier sont autonomes et utilisent des réponses simulées ; elles ne lancent aucun appel payant aux fournisseurs.

## Configuration des sources

| Paramètre | Utilisation |
| --- | --- |
| `GSC_SERVICE_ACCOUNT_JSON` | Secret JSON du compte de service autorisé sur la propriété Search Console. |
| `GSC_PROPERTY` | Propriété utilisée ; pour TechHorizons : `https://techhorizons.fr/`. |
| `OPENAI_API_KEY` | Clé serveur du projet OpenAI autorisé. |
| `GEO_OPENAI_ENABLED` | `true` pour autoriser les tests API ; désactivé dans l’exemple. |
| `GEO_OPENAI_MODEL` | Modèle des tests, par défaut `gpt-4.1-mini`. |

En production, conserver ces valeurs dans le gestionnaire de secrets de l’hébergement. Le dépôt ne contient ni clé, ni jeton d’accès au Site, ni export de la base D1.

## Collecte

`GET /api/collection` fournit le protocole, les sources prêtes et les résultats des dernières exécutions. Pour une source prête, le collecteur accepte :

```json
{"action":"run","source":"public"}
```

Les sources automatiques prises en charge sont `public`, `google` et `openai`. Une réservation en base limite chaque source à une exécution par date de Paris. Après chaque appel, relire le résultat enregistré : `alreadyRun` ne signifie pas que la collecte a réussi. Ne pas rejouer les appels IA en échec ou dont le résultat est inconnu, ni transformer une absence de données en zéro.

Les tests OpenAI sont limités à trois requêtes par jour. Bing AI Performance, Gemini, Perplexity et Copilot restent des sources distinctes accessibles par saisie ou import ; le collecteur OpenAI ne les mesure pas.

Le protocole détaillé et les limites de mesure sont décrits dans [docs/COLLECTION.md](docs/COLLECTION.md).

## Organisation du code

| Dossier ou fichier | Rôle |
| --- | --- |
| `app/` | Interface du dashboard et routes API. |
| `app/lib/geo.mjs` | Normalisation, validation et règles des indicateurs. |
| `app/lib/collection.mjs` | Collecteurs et conservation des preuves. |
| `app/lib/seed.json` | Questions, pages et sources de référence ; aucune mesure réelle. |
| `drizzle/` | Migrations de schéma D1, sans données de production. |
| `tests/` | Tests métier et collecte. |
| `worker/`, `vite.config.ts` | Exécution Vinext/Vite dans Cloudflare Workers. |
| `.openai/hosting.json` | Identité du Site existant et liaison D1 `DB`. |

## Hébergement et accès privé

L’application publiée est protégée par la politique d’accès privée de Sites, qui couvre les pages et les API. Le dépôt conserve son identité d’origine pour la maintenance ; il ne provisionne pas une nouvelle base de production et ne copie pas les accès des fournisseurs.

Pour un hébergement différent, une authentification protégeant toutes les pages et routes API doit être mise en place avant exposition, ainsi que la base D1 et ses migrations. Les en-têtes d’identité de la plateforme ne constituent pas une authentification autonome.

La publication du code sur GitHub n’installe aucun déploiement automatique et ne modifie ni le Site existant, ni son accès privé, ni sa routine de collecte.
