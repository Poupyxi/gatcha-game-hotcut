import React, { useCallback, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { SolflareWalletAdapter } from '@solana/wallet-adapter-solflare';
import { clusterApiUrl } from '@solana/web3.js';
import App from './App.jsx';
import './styles.css';

function readableWalletError(error) {
  const message = error?.message || String(error || 'Erreur de connexion inconnue');

  if (/User rejected|rejected the request|declined/i.test(message)) {
    return 'Connexion annulée dans le wallet.';
  }
  if (/WalletNotReadyError|not ready|not installed/i.test(message)) {
    return 'Wallet non détecté. Vérifie que Phantom est installé, déverrouillé et autorisé sur localhost.';
  }
  if (/already pending|request already pending/i.test(message)) {
    return 'Une demande de connexion est déjà ouverte. Valide-la ou ferme-la, puis réessaie.';
  }
  if (/Unexpected error|Failed to connect/i.test(message)) {
    return 'Impossible de connecter le wallet. Déverrouille Phantom puis recharge la page.';
  }

  return message;
}

function SolanaProviders() {
  const network = WalletAdapterNetwork.Devnet;
  const endpoint = useMemo(
    () => import.meta.env.VITE_SOLANA_RPC_URL || clusterApiUrl(network),
    [network],
  );

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter({ network }),
    ],
    [network],
  );

  const [walletError, setWalletError] = useState('');

  const handleWalletError = useCallback((error) => {
    console.error('Wallet adapter error:', error);
    setWalletError(readableWalletError(error));
  }, []);

  return (
    <ConnectionProvider endpoint={endpoint} config={{ commitment: 'confirmed' }}>
      <WalletProvider
        wallets={wallets}
        autoConnect={false}
        onError={handleWalletError}
        localStorageKey="pingoo-wallet-adapter"
      >
        <App
          walletConnectionError={walletError}
          clearWalletConnectionError={() => setWalletError('')}
        />
      </WalletProvider>
    </ConnectionProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<SolanaProviders />);
