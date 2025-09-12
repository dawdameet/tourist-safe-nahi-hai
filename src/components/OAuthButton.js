import { authStyles } from '../constants/AuthStyles';
import { useSSO } from '@clerk/clerk-expo';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback, useEffect } from 'react';
import { Platform, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const useWarmUpBrowser = () => {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
};

WebBrowser.maybeCompleteAuthSession();

export default function OAuthButton({ strategy, children, icon }) {
  useWarmUpBrowser();
  const { startSSOFlow } = useSSO();

  const onPress = useCallback(async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive({ session: createdSessionId });
      } else {
        throw new Error('Failed to create session');
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  }, [startSSOFlow, strategy]);

  return (
    <TouchableOpacity onPress={onPress} style={authStyles.secondaryButton}>
      {icon && <Ionicons name={icon} size={18} color="#ffffff" />}
      <Text style={authStyles.secondaryButtonText}>{children}</Text>
    </TouchableOpacity>
  );
}
