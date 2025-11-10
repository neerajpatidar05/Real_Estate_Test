import { useState } from "react";

export const useWallet = () => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const connectWallet = async () => {
    try {
      setError(null);

      if (!(window as any).ethereum) {
        setError("MetaMask not found. Please install it from https://metamask.io/");
        return;
      }

      const accounts = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });

      setWalletAddress(accounts[0]);
    } catch (err: any) {
      if (err.code === 4001) {
        setError("Connection request was rejected by user.");
      } else {
        setError("Failed to connect wallet.");
      }
      console.error(err);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
  };

  return {
    walletAddress,
    connectWallet,
    disconnectWallet,
    error,
  };
};
