import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-expo';

const Web3Context = createContext();

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};

export const Web3Provider = ({ children }) => {
  const { user } = useUser();
  const [walletAddress, setWalletAddress] = useState(null);
  const [isWeb3User, setIsWeb3User] = useState(false);
  const [chainId, setChainId] = useState(null);

  useEffect(() => {
    if (user) {
      // Check if user authenticated with Web3/MetaMask
      const web3Account = user.externalAccounts?.find(
        account => account.provider === 'web3_metamask_signature'
      );
      
      if (web3Account) {
        setIsWeb3User(true);
        setWalletAddress(web3Account.externalId);
        
        // Extract chain ID if available
        const chainInfo = web3Account.publicMetadata?.chainId;
        if (chainInfo) {
          setChainId(chainInfo);
        }
      } else {
        setIsWeb3User(false);
        setWalletAddress(null);
        setChainId(null);
      }
    }
  }, [user]);

  const getShortAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const value = {
    walletAddress,
    isWeb3User,
    chainId,
    getShortAddress,
    user,
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};
