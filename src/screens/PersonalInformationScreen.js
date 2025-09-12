import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Minimal Dark Theme - Vercel-inspired
const Theme = {
  colors: {
    background: '#000000',
    surface: '#111111',
    border: '#333333',
    borderLight: '#222222',
    text: {
      primary: '#ffffff',
      secondary: '#a1a1a1',
      tertiary: '#666666',
    },
    accent: '#ffffff',
    success: '#00ff00',
    danger: '#ff0040',
  },
  typography: {
    heading: {
      fontSize: 24,
      fontWeight: '600',
      color: '#ffffff',
      letterSpacing: -0.5,
    },
    subheading: {
      fontSize: 20,
      fontWeight: '500',
      color: '#ffffff',
      letterSpacing: -0.3,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      color: '#ffffff',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400',
      color: '#a1a1a1',
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '400',
      color: '#666666',
      lineHeight: 16,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
  },
};

const PersonalInformationScreen = ({ navigation }) => {
  const [userInfo, setUserInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 987-6543',
    address: '123 Main St, City, State 12345',
    dateOfBirth: '01/15/1990',
    nationality: 'United States',
    passportNumber: 'US123456789',
    bloodType: 'O+',
  });

  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState('');

  const personalInfoFields = [
    { key: 'name', label: 'Full Name', icon: 'person-outline', required: true },
    { key: 'email', label: 'Email Address', icon: 'mail-outline', required: true },
    { key: 'phone', label: 'Phone Number', icon: 'call-outline', required: true },
    { key: 'address', label: 'Home Address', icon: 'location-outline', multiline: true },
    { key: 'dateOfBirth', label: 'Date of Birth', icon: 'calendar-outline' },
    { key: 'nationality', label: 'Nationality', icon: 'flag-outline' },
    { key: 'passportNumber', label: 'Passport Number', icon: 'card-outline' },
    { key: 'bloodType', label: 'Blood Type', icon: 'medical-outline' },
  ];

  const startEditing = (field) => {
    setEditingField(field.key);
    setTempValue(userInfo[field.key]);
  };

  const cancelEditing = () => {
    setEditingField(null);
    setTempValue('');
  };

  const saveField = () => {
    if (editingField) {
      setUserInfo(prev => ({
        ...prev,
        [editingField]: tempValue,
      }));
      setEditingField(null);
      setTempValue('');
    }
  };

  const saveAllChanges = () => {
    Alert.alert(
      'Changes Saved',
      'Your personal information has been updated.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.title}>Personal Information</Text>
          <TouchableOpacity style={styles.saveButton} onPress={saveAllChanges}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* User Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userInfo.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </Text>
          </View>
          <Text style={styles.userName}>{userInfo.name}</Text>
          <Text style={styles.userEmail}>{userInfo.email}</Text>
        </View>

        {/* Personal Information Fields */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          {personalInfoFields.map((field, index) => (
            <View key={field.key} style={[
              styles.fieldContainer,
              index === personalInfoFields.length - 1 && styles.lastField
            ]}>
              <View style={styles.fieldHeader}>
                <View style={styles.fieldLabelContainer}>
                  <Text style={styles.fieldLabel}>
                    {field.label}
                    {field.required && <Text style={styles.required}> *</Text>}
                  </Text>
                </View>
                {editingField !== field.key && (
                  <TouchableOpacity style={styles.editButton} onPress={() => startEditing(field)}>
                    <Ionicons name="create-outline" size={16} color={Theme.colors.text.tertiary} />
                  </TouchableOpacity>
                )}
              </View>

              {editingField === field.key ? (
                <View style={styles.editContainer}>
                  <TextInput
                    style={[styles.textInput, field.multiline && styles.multilineInput]}
                    value={tempValue}
                    onChangeText={setTempValue}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    placeholderTextColor={Theme.colors.text.tertiary}
                    multiline={field.multiline}
                    autoFocus
                  />
                  <View style={styles.editActions}>
                    <TouchableOpacity style={styles.cancelButton} onPress={cancelEditing}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.confirmButton} onPress={saveField}>
                      <Text style={styles.confirmText}>Save</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <Text style={styles.fieldValue}>
                  {userInfo[field.key] || '—'}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Privacy Notice */}
        <View style={styles.privacyNotice}>
          <Text style={styles.privacyTitle}>Privacy & Security</Text>
          <Text style={styles.privacyText}>
            Your information is encrypted and stored securely. Data is only used for emergency situations and safety features.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  contentContainer: {
    paddingBottom: Theme.spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.lg,
  },
  backButton: {
    padding: Theme.spacing.sm,
    marginLeft: -Theme.spacing.sm,
  },
  title: {
    ...Theme.typography.heading,
    fontSize: 20,
    fontWeight: '500',
  },
  saveButton: {
    padding: Theme.spacing.sm,
    marginRight: -Theme.spacing.sm,
  },
  saveText: {
    ...Theme.typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: Theme.colors.text.primary,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
    paddingHorizontal: Theme.spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '600',
    color: Theme.colors.text.primary,
    letterSpacing: 1,
  },
  userName: {
    ...Theme.typography.subheading,
    marginBottom: Theme.spacing.xs,
  },
  userEmail: {
    ...Theme.typography.caption,
    color: Theme.colors.text.secondary,
  },
  section: {
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xxl,
  },
  sectionTitle: {
    ...Theme.typography.body,
    fontSize: 18,
    fontWeight: '500',
    marginBottom: Theme.spacing.lg,
    color: Theme.colors.text.primary,
  },
  fieldContainer: {
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  lastField: {
    borderBottomWidth: 0,
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  fieldLabelContainer: {
    flex: 1,
  },
  fieldLabel: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  required: {
    color: Theme.colors.danger,
  },
  editButton: {
    padding: Theme.spacing.sm,
    marginRight: -Theme.spacing.sm,
  },
  fieldValue: {
    ...Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.text.primary,
    lineHeight: 22,
  },
  editContainer: {
    marginTop: Theme.spacing.sm,
  },
  textInput: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.sm,
    padding: Theme.spacing.md,
    color: Theme.colors.text.primary,
    fontSize: 16,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Theme.spacing.md,
  },
  cancelButton: {
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
  },
  confirmButton: {
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.sm,
  },
  cancelText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
  },
  confirmText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.background,
  },
  privacyNotice: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  privacyTitle: {
    ...Theme.typography.body,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.text.primary,
  },
  privacyText: {
    ...Theme.typography.small,
    lineHeight: 18,
    color: Theme.colors.text.secondary,
  },
});

export default PersonalInformationScreen;