import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSignIn } from '@clerk/clerk-expo';
import { authStyles } from '../constants/AuthStyles';
import OAuthButton from '../components/OAuthButton';
import { GridBackground } from '../components/UIComponents';

export default function SignInScreen({ onNavigateToSignUp, onSignInSuccess }) {
  const { signIn, isLoaded, setActive } = useSignIn();
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignInPress = async () => {
    if (!isLoaded || !setActive) return;

    setLoading(true);
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === 'complete') {
        await setActive({
          session: signInAttempt.createdSessionId,
        });
        onSignInSuccess();
      } else {
        console.error(JSON.stringify(signInAttempt, null, 2));
        Alert.alert('Error', 'Sign in failed. Please try again.');
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
      Alert.alert('Error', err.errors?.[0]?.message || 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GridBackground style={{ flex: 1, backgroundColor: '#000000' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}>
        <View style={authStyles.formContainer}>
          <View style={authStyles.headerContainer}>
            <Text style={authStyles.title}>Welcome Back</Text>
            <Text style={authStyles.subtitle}>Sign in to your Tourist Safety account</Text>
          </View>

          {/* OAuth Button */}
          <View style={{ marginBottom: 24 }}>
            <OAuthButton strategy="oauth_google" icon="logo-google">
              Continue with Google
            </OAuthButton>
          </View>

          {/* Divider */}
          <View style={authStyles.divider}>
            <View style={authStyles.dividerLine} />
            <Text style={authStyles.dividerText}>or</Text>
            <View style={authStyles.dividerLine} />
          </View>

          <View style={authStyles.form}>
            <View style={authStyles.inputGroup}>
              <Text style={authStyles.label}>Email address</Text>
              <TextInput
                style={authStyles.input}
                placeholder="Enter your email address"
                placeholderTextColor="#666666"
                value={emailAddress}
                onChangeText={setEmailAddress}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={authStyles.inputGroup}>
              <Text style={authStyles.label}>Password</Text>
              <TextInput
                style={authStyles.input}
                placeholder="Enter your password"
                placeholderTextColor="#666666"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity 
              style={[authStyles.button, { opacity: loading ? 0.7 : 1 }]} 
              onPress={onSignInPress} 
              disabled={loading}
            >
              <Ionicons name="log-in-outline" size={18} color="#000000" />
              <Text style={authStyles.buttonText}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={authStyles.textButton}
              onPress={onNavigateToSignUp}
            >
              <Text style={authStyles.textButtonText}>
                Don't have an account? Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </GridBackground>
  );
}
