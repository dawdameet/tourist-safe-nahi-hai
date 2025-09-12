import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSignUp } from '@clerk/clerk-expo';
import { authStyles } from '../constants/AuthStyles';
import OAuthButton from '../components/OAuthButton';
import { GridBackground } from '../components/UIComponents';

export default function SignUpScreen({ onNavigateToSignIn, onSignUpSuccess }) {
  const { signUp, isLoaded, setActive } = useSignUp();
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded || !signUp) return;

    setLoading(true);
    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: 'email_code',
      });

      setPendingVerification(true);
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
      Alert.alert('Error', err.errors?.[0]?.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded || !signUp) return;

    setLoading(true);
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (completeSignUp.status === 'complete') {
        await setActive({ session: completeSignUp.createdSessionId });
        onSignUpSuccess();
      } else {
        console.error(JSON.stringify(completeSignUp, null, 2));
        Alert.alert('Error', 'Verification failed. Please try again.');
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
      Alert.alert('Error', err.errors?.[0]?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Email verification screen
  if (pendingVerification) {
    return (
      <GridBackground style={{ flex: 1, backgroundColor: '#000000' }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}>
          <View style={authStyles.formContainer}>
            <View style={authStyles.headerContainer}>
              <Text style={authStyles.title}>Verify your email</Text>
              <Text style={authStyles.subtitle}>
                Enter the verification code sent to your email address
              </Text>
            </View>

            <View style={authStyles.form}>
              <View style={authStyles.inputGroup}>
                <Text style={authStyles.label}>Verification code</Text>
                <TextInput
                  style={authStyles.input}
                  placeholder="Enter the verification code"
                  placeholderTextColor="#666666"
                  value={code}
                  onChangeText={setCode}
                  keyboardType="number-pad"
                />
              </View>

              <TouchableOpacity 
                style={[authStyles.button, { opacity: loading ? 0.7 : 1 }]} 
                onPress={onVerifyPress} 
                disabled={loading}
              >
                <Ionicons name="checkmark-circle-outline" size={18} color="#000000" />
                <Text style={authStyles.buttonText}>
                  {loading ? 'Verifying...' : 'Verify'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </GridBackground>
    );
  }

  // Sign up screen
  return (
    <GridBackground style={{ flex: 1, backgroundColor: '#000000' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}>
        <View style={authStyles.formContainer}>
          <View style={authStyles.headerContainer}>
            <Text style={authStyles.title}>Create Account</Text>
            <Text style={authStyles.subtitle}>Join Tourist Safety for secure travel protection</Text>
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
                placeholder="Create a password"
                placeholderTextColor="#666666"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity 
              style={[authStyles.button, { opacity: loading ? 0.7 : 1 }]} 
              onPress={onSignUpPress} 
              disabled={loading}
            >
              <Ionicons name="person-add-outline" size={18} color="#000000" />
              <Text style={authStyles.buttonText}>
                {loading ? 'Creating Account...' : 'Sign Up'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={authStyles.textButton}
              onPress={onNavigateToSignIn}
            >
              <Text style={authStyles.textButtonText}>
                Already have an account? Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </GridBackground>
  );
}
