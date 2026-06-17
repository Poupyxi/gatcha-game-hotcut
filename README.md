# Pingoo Machine V1

Application React + Vite pour tester une machine gacha sur Solana Devnet.

## Fonctionnalités

- Connexion Phantom et Solflare via Solana Wallet Adapter
- Paiement réel en SOL Devnet vers la lotbox configurée
- Mode démo sans transaction
- Catégories animées et boosters 0.1 / 0.2 / 0.5 / 1 / 5 SOL
- Reveal basé sur un pourcentage de luck par rapport au prix du booster
- Dashboard local pour modifier les ratios et les fourchettes de luck de chaque booster
- Sauvegarde des paramètres dans localStorage

## Formule de valeur

```text
valeur de la carte = prix du booster × (1 + luck % / 100)
```

Exemple : booster à 5 SOL et luck +30 % = carte simulée à 6.5 SOL.

## Lancer en local

```bash
npm install --legacy-peer-deps
npm run dev
```

Puis ouvrir :

```text
http://localhost:5173
```

## Dashboard

Depuis la navigation, cliquer sur `Dashboard`, ou ouvrir :

```text
http://localhost:5173/#dashboard
```

Le dashboard permet de régler, pour chaque booster :

- Jackpot
- Win
- Break-even
- Loss
- Ultra loss
- probabilité de chaque tier
- luck minimum et maximum de chaque tier

La somme des probabilités doit être égale à 100 % pour chaque booster.

## Configuration réseau

Copier `.env.example` vers `.env` pour personnaliser le RPC et la lotbox :

```bash
cp .env.example .env
```

Valeurs par défaut :

```env
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com
VITE_TREASURY_ADDRESS=5KzPJNwXiSzxNpMbBpMP1JrVVhBGT7CJsGygLhLFFLeW
```

## Important

Le paiement SOL est réel sur Devnet. Le reveal, la sélection du NFT, l'achat du NFT, le transfert du NFT et le remboursement restent simulés.

Le dashboard V1 utilise localStorage. Il n'est pas sécurisé pour une production publique : un utilisateur peut modifier les valeurs depuis son navigateur. Pour la production, déplacer la configuration dans un backend protégé avec authentification administrateur.
# gatcha-game-hotcut
