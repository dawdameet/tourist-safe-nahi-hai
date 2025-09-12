import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSignIn, useSignUp } from '@clerk/clerk-expo';
import { authStyles } from '../constants/AuthStyles';

export default function Web3AuthButton({ children, icon = "wallet-outline", isSignUp = false }) {
  const { signIn, setActive: setActiveSignIn } = useSignIn();
  const { signUp, setActive: setActiveSignUp } = useSignUp();
  const [loading, setLoading] = useState(false);

  const connectMetaMask = async () => {
    // For React Native, we'll simulate getting a wallet address
    // In production, this would integrate with WalletConnect or similar
    try {
      // Simulate MetaMask connection - replace with actual wallet integration
      const mockWalletAddress = '0x' + Math.random().toString(16).substr(2, 40);
      return mockWalletAddress;
    } catch (error) {
      throw new Error('Wallet connection failed');
    }
  };

  const onPress = async () => {
    setLoading(true);
    try {
      // First get the wallet address from MetaMask
      const walletAddress = await connectMetaMask();

      if (isSignUp) {
        // Sign up flow with wallet address as identifier
        const signUpAttempt = await signUp.create({
          strategy: 'web3_metamask_signature',
          identifier: walletAddress,
        });

        if (signUpAttempt.status === 'complete') {
          await setActiveSignUp({ session: signUpAttempt.createdSessionId });
        }
      } else {
        // Sign in flow with wallet address as identifier
        const signInAttempt = await signIn.create({
          strategy: 'web3_metamask_signature',
          identifier: walletAddress,
        });

        if (signInAttempt.status === 'complete') {
          await setActiveSignIn({ session: signInAttempt.createdSessionId });
        }
      }
    } catch (err) {
      console.error('Web3 OAuth error:', err);
      
      // Handle specific MetaMask errors
      if (err.message?.includes('MetaMask')) {
        Alert.alert(
          'MetaMask Required',
          'Please install MetaMask browser extension or mobile app to continue with Web3 authentication.',
          [{ text: 'OK' }]
        );
      } else if (err.message?.includes('User rejected')) {
        Alert.alert(
          'Authentication Cancelled',
          'You cancelled the MetaMask signature request.',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'Authentication Error',
          'Failed to authenticate with MetaMask. Please try again.',
          [{ text: 'OK' }]
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={[authStyles.oauthButton, { opacity: loading ? 0.7 : 1 }]}
      onPress={onPress}
      disabled={loading}
    >
      <View style={authStyles.oauthButtonContent}>
        <Ionicons name={icon} size={20} color="#ffffff" />
        <Text style={authStyles.oauthButtonText}>
          {loading ? 'Connecting...' : children}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
