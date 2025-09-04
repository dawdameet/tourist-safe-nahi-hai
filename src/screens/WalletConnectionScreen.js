import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const WalletConnectionScreen = ({ navigation }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectedWallet, setConnectedWallet] = useState(null);

  const walletOptions = [
    {
      id: 'metamask',
      name: 'MetaMask',
      icon: 'wallet',
      color: '#F6851B',
      description: 'Connect with MetaMask wallet',
      popular: true,
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      icon: 'link',
      color: '#3B99FC',
      description: 'Connect with WalletConnect protocol',
      popular: true,
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      icon: 'card',
      color: '#0052FF',
      description: 'Connect with Coinbase Wallet',
      popular: false,
    },
    {
      id: 'trust',
      name: 'Trust Wallet',
      icon: 'shield',
      color: '#3375BB',
      description: 'Connect with Trust Wallet',
      popular: false,
    },
  ];

  const connectWallet = async (walletId) => {
    setIsConnecting(true);
    try {
      // Simulate wallet connection process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful connection
      const mockWalletData = {
        address: '0x742d35Cc6634C0532925a3b8D0C0C0532925a3b8',
        tokenId: 'TSC-' + Math.random().toString(36).substr(2, 8).toUpperCase(),
        network: 'Polygon',
        balance: '0.0 MATIC',
      };
      
      setConnectedWallet(mockWalletData);
      
      Alert.alert(
        'Wallet Connected Successfully!',
        `Your Tourist Safety ID has been created:\n${mockWalletData.tokenId}`,
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('Home'),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Connection Failed',
        'Failed to connect wallet. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsConnecting(false);
    }
  };

  const skipWalletConnection = () => {
    Alert.alert(
      'Skip Wallet Connection?',
      'You can connect your wallet later in settings. Some blockchain features will not be available.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Skip for Now', 
          onPress: () => navigation.navigate('Home'),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient colors={['#1a1a1a', '#2a2a2a']} style={styles.gradient}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={styles.title}>Blockchain ID</Text>
          <TouchableOpacity style={styles.skipButton} onPress={skipWalletConnection}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.blockchainIcon}>
            <Ionicons name="cube" size={40} color="#8B5CF6" />
          </View>
          <Text style={styles.infoTitle}>Secure Tourist Identity</Text>
          <Text style={styles.infoDescription}>
            Connect your wallet to create a blockchain-based tourist ID. This provides:
          </Text>
          
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="shield-checkmark" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>Verified tourist identity</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="globe" size={20} color="#2196F3" />
              <Text style={styles.featureText}>Global recognition</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="lock-closed" size={20} color="#FF9800" />
              <Text style={styles.featureText}>Tamper-proof records</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="medical" size={20} color="#F44336" />
              <Text style={styles.featureText}>Emergency verification</Text>
            </View>
          </View>
        </View>

        {/* Connected Wallet Display */}
        {connectedWallet && (
          <View style={styles.connectedWallet}>
            <View style={styles.connectedHeader}>
              <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              <Text style={styles.connectedTitle}>Wallet Connected</Text>
            </View>
            <View style={styles.walletInfo}>
              <Text style={styles.walletLabel}>Address:</Text>
              <Text style={styles.walletValue}>{connectedWallet.address}</Text>
            </View>
            <View style={styles.walletInfo}>
              <Text style={styles.walletLabel}>Tourist ID:</Text>
              <Text style={styles.walletValue}>{connectedWallet.tokenId}</Text>
            </View>
            <View style={styles.walletInfo}>
              <Text style={styles.walletLabel}>Network:</Text>
              <Text style={styles.walletValue}>{connectedWallet.network}</Text>
            </View>
          </View>
        )}

        {/* Wallet Options */}
        {!connectedWallet && (
          <View style={styles.walletsContainer}>
            <Text style={styles.walletsTitle}>Choose Your Wallet</Text>
            
            {walletOptions.map((wallet) => (
              <TouchableOpacity
                key={wallet.id}
                style={[
                  styles.walletOption,
                  wallet.popular && styles.popularWallet,
                ]}
                onPress={() => connectWallet(wallet.id)}
                disabled={isConnecting}
              >
                <View style={styles.walletContent}>
                  <View style={[styles.walletIcon, { backgroundColor: wallet.color }]}>
                    <Ionicons name={wallet.icon} size={24} color="#ffffff" />
                  </View>
                  <View style={styles.walletDetails}>
                    <View style={styles.walletHeader}>
                      <Text style={styles.walletName}>{wallet.name}</Text>
                      {wallet.popular && (
                        <View style={styles.popularBadge}>
                          <Text style={styles.popularText}>Popular</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.walletDescription}>{wallet.description}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#666666" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Loading State */}
        {isConnecting && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Connecting wallet...</Text>
            <Text style={styles.loadingSubtext}>Please confirm in your wallet app</Text>
          </View>
        )}

        {/* Continue Button (when wallet is connected) */}
        {connectedWallet && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.continueButtonText}>Continue to App</Text>
            <Ionicons name="arrow-forward" size={20} color="#ffffff" />
          </TouchableOpacity>
        )}

        {/* Info Footer */}
        <View style={styles.footer}>
          <Ionicons name="information-circle" size={16} color="#666666" />
          <Text style={styles.footerText}>
            Your wallet connection is secure and encrypted. We never store your private keys.
          </Text>
        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  contentContainer: {
    flexGrow: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: {
    color: '#888888',
    fontSize: 16,
    fontWeight: '500',
  },
  infoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  blockchainIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  infoDescription: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  featuresList: {
    alignSelf: 'stretch',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  featureText: {
    color: '#cccccc',
    fontSize: 14,
    marginLeft: 12,
  },
  connectedWallet: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  connectedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  connectedTitle: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  walletInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  walletLabel: {
    color: '#888888',
    fontSize: 14,
  },
  walletValue: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  walletsContainer: {
    marginBottom: 32,
  },
  walletsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  walletOption: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  popularWallet: {
    borderColor: '#4CAF50',
    borderWidth: 1,
  },
  walletContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  walletIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  walletDetails: {
    flex: 1,
  },
  walletHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  walletName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginRight: 8,
  },
  popularBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  popularText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
  },
  walletDescription: {
    fontSize: 14,
    color: '#888888',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#888888',
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 25,
    marginBottom: 24,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 20,
  },
  footerText: {
    color: '#888888',
    fontSize: 12,
    lineHeight: 16,
    marginLeft: 8,
    flex: 1,
  },
});

export default WalletConnectionScreen;
