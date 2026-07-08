# Gigi MVP — 1-hour prototype

Une première base testable pour Gigi : une page de chat + backend API qui recherche dans les fichiers gloobles Hotels, Tips et Destinations.

## Inclus

- Interface de chat type iMessage / WhatsApp.
- Route backend `/api/recommend`.
- Recherche locale dans :
  - 396 hôtels depuis `Hotel Curation - Bot AI.xlsx`
  - 9 260 tips depuis `tip_export_20-03-2026_10_22[33].xlsx`
  - 539 destinations depuis `destination_export_20-03-2026_17_08.xlsx`
- Règles Gigi : recommandations courtes, conseil comme un ami, option moins chère si possible, alerte saisonnalité / météo / logistique.
- Bouton placeholder `Request booking`.
- Prêt pour Vercel.

## Déploiement sans terminal

Lis `DEPLOY_VERCEL_FR.md`.

## Lancement local si besoin

```bash
cd gigi-mvp
npm install
npm run dev
```

Puis ouvrir : http://localhost:3000

## Prochaine étape

1. Ajouter OpenAI pour reformuler les résultats avec le ton Gigi.
2. Brancher Contentful pour les tips en live.
3. Brancher le booking engine pour disponibilités / tarifs.
4. Ajouter mémoire client et avantages Voyager / Virtuoso.
