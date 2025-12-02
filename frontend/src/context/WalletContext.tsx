import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { IAccount, ClientFactory, DefaultProviderUrls, CHAIN_ID, JsonRpcProvider } from '@massalabs/massa-web3';
import { getWallets, IWallet } from '@massalabs/wallet-provider';

interface UserProfile {
  name: string;
  bio: string;
  role: 'client' | 'freelancer' | 'dao' | 'guest';
  address: string;
}

interface WalletContextType {
  account: IAccount | null;
  isConnected: boolean;
  userProfile: UserProfile | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  client: JsonRpcProvider | null;
  wallet: IWallet | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<IAccount | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [client, setClient] = useState<JsonRpcProvider | null>(null);
  const [wallet, setWallet] = useState<IWallet | null>(null);

  useEffect(() => {
    // Initialize client
    const initClient = async () => {
      try {
        const massaClient = await ClientFactory.createDefaultClient(
          DefaultProviderUrls.BUILDNET,
          CHAIN_ID.BuildNet,
          true
        );
        setClient(massaClient as JsonRpcProvider);
      } catch (error) {
        console.error('Failed to initialize client:', error);
      }
    };
    initClient();

    // Check for existing connection
    const storedAccount = localStorage.getItem('massa_wallet_account');
    if (storedAccount) {
      try {
        const parsed = JSON.parse(storedAccount);
        // Try to restore connection
        restoreConnection();
      } catch (e) {
        console.error('Failed to restore account:', e);
      }
    }
  }, []);

  const restoreConnection = async () => {
    try {
      const wallets = await getWallets();
      if (wallets.length > 0) {
        const firstWallet = wallets[0];
        const connected = await firstWallet.connect();
        if (connected) {
          const accounts = await firstWallet.accounts();
          if (accounts && accounts.length > 0) {
            setWallet(firstWallet);
            setAccount(accounts[0]);
            setIsConnected(true);
            
            // Load profile
            const storedProfile = localStorage.getItem(`profile_${accounts[0].address}`);
            if (storedProfile) {
              setUserProfile(JSON.parse(storedProfile));
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to restore connection:', error);
    }
  };

  const connectWallet = async () => {
    try {
      // Get available wallets (Massa Station, Bearby, etc.)
      const wallets = await getWallets();
      
      if (wallets.length === 0) {
        alert('No wallets found. Please install Massa Station or Bearby wallet.');
        return;
      }

      // Use the first available wallet (prefer Massa Station)
      const selectedWallet = wallets.find(w => w.name().includes('Station')) || wallets[0];
      
      // Connect to wallet
      const connected = await selectedWallet.connect();
      if (!connected) {
        alert('Failed to connect to wallet. Please approve the connection.');
        return;
      }

      // Get accounts
      const accounts = await selectedWallet.accounts();
      if (!accounts || accounts.length === 0) {
        alert('No accounts found in wallet.');
        return;
      }

      const massaAccount = accounts[0];
      setWallet(selectedWallet);
      setAccount(massaAccount);
      setIsConnected(true);
      localStorage.setItem('massa_wallet_account', JSON.stringify({
        address: massaAccount.address,
        publicKey: massaAccount.publicKey,
      }));
      
      // Create provider with account
      if (massaAccount) {
        const provider = JsonRpcProvider.buildnet(massaAccount);
        setClient(provider);
      }
      
      // Load or create profile
      const storedProfile = localStorage.getItem(`profile_${massaAccount.address}`);
      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert(`Failed to connect wallet: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setIsConnected(false);
    setUserProfile(null);
    setWallet(null);
    localStorage.removeItem('massa_wallet_account');
    
    // Reinitialize client without account
    ClientFactory.createDefaultClient(
      DefaultProviderUrls.BUILDNET,
      CHAIN_ID.BuildNet,
      true
    ).then(client => setClient(client as JsonRpcProvider)).catch(console.error);
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    if (account) {
      const newProfile = { ...userProfile, ...profile, address: account.address } as UserProfile;
      setUserProfile(newProfile);
      localStorage.setItem(`profile_${account.address}`, JSON.stringify(newProfile));
    }
  };

  return (
    <WalletContext.Provider
      value={{
        account,
        isConnected,
        userProfile,
        connectWallet,
        disconnectWallet,
        updateProfile,
        client,
        wallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
