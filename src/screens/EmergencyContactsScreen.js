import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Contacts from 'expo-contacts';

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
    warning: '#ffaa00',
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
    label: {
      fontSize: 12,
      fontWeight: '500',
      color: '#ffffff',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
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

const EmergencyContactsScreen = ({ navigation }) => {
  const [emergencyContacts, setEmergencyContacts] = useState([
    { 
      id: '1', 
      name: 'Jane Doe', 
      phone: '+1 (555) 123-4567', 
      relationship: 'Spouse',
      email: 'jane.doe@email.com',
      isPrimary: true
    },
  ]);

  const [addContactModalVisible, setAddContactModalVisible] = useState(false);
  const [editContactModalVisible, setEditContactModalVisible] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [newContact, setNewContact] = useState({
    name: '',
    phone: '',
    email: '',
    relationship: '',
  });

  const relationships = [
    'Spouse', 'Parent', 'Child', 'Sibling', 'Friend', 
    'Colleague', 'Doctor', 'Other'
  ];

  const addEmergencyContactFromPhone = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
        });
        
        if (data.length > 0) {
          const contactNames = data.slice(0, 10).map(contact => contact.name).join(', ');
          Alert.alert(
            'Select Contact',
            `Available contacts: ${contactNames}\n\nThis is a demo - in the full app you would see a contact picker.`,
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Add Demo Contact',
                onPress: () => {
                  const contact = data[0];
                  setNewContact({
                    name: contact.name || 'Unknown',
                    phone: contact.phoneNumbers?.[0]?.number || '',
                    email: contact.emails?.[0]?.email || '',
                    relationship: 'Friend',
                  });
                  setAddContactModalVisible(true);
                },
              },
            ]
          );
        } else {
          Alert.alert('No Contacts', 'No contacts found on your device.');
        }
      } else {
        Alert.alert('Permission Denied', 'Contact access is required to add emergency contacts.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to access contacts.');
    }
  };

  const addManualContact = () => {
    setNewContact({
      name: '',
      phone: '',
      email: '',
      relationship: '',
    });
    setAddContactModalVisible(true);
  };

  const saveNewContact = () => {
    if (!newContact.name.trim() || !newContact.phone.trim()) {
      Alert.alert('Error', 'Name and phone number are required.');
      return;
    }

    const contact = {
      id: Date.now().toString(),
      ...newContact,
      isPrimary: emergencyContacts.length === 0,
    };

    setEmergencyContacts(prev => [...prev, contact]);
    setAddContactModalVisible(false);
    setNewContact({ name: '', phone: '', email: '', relationship: '' });
  };

  const editContact = (contact) => {
    setEditingContact(contact);
    setNewContact({
      name: contact.name,
      phone: contact.phone,
      email: contact.email || '',
      relationship: contact.relationship,
    });
    setEditContactModalVisible(true);
  };

  const saveEditedContact = () => {
    if (!newContact.name.trim() || !newContact.phone.trim()) {
      Alert.alert('Error', 'Name and phone number are required.');
      return;
    }

    setEmergencyContacts(prev => 
      prev.map(contact => 
        contact.id === editingContact.id 
          ? { ...contact, ...newContact }
          : contact
      )
    );
    setEditContactModalVisible(false);
    setEditingContact(null);
    setNewContact({ name: '', phone: '', email: '', relationship: '' });
  };

  const removeContact = (contactId) => {
    Alert.alert(
      'Remove Contact',
      'Are you sure you want to remove this emergency contact?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setEmergencyContacts(prev => prev.filter(contact => contact.id !== contactId));
          },
        },
      ]
    );
  };

  const setPrimaryContact = (contactId) => {
    setEmergencyContacts(prev => 
      prev.map(contact => ({
        ...contact,
        isPrimary: contact.id === contactId,
      }))
    );
  };

  const testContact = (contact) => {
    Alert.alert(
      'Test Emergency Alert',
      `Send a test emergency alert to ${contact.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Test',
          onPress: () => {
            Alert.alert('Test Sent', `Test emergency alert sent to ${contact.name}.`);
          },
        },
      ]
    );
  };

  const ContactModal = ({ visible, onClose, onSave, title }) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={20} color={Theme.colors.text.secondary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalForm} showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                style={styles.textInput}
                value={newContact.name}
                onChangeText={(text) => setNewContact(prev => ({ ...prev, name: text }))}
                placeholder="Enter full name"
                placeholderTextColor={Theme.colors.text.tertiary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput
                style={styles.textInput}
                value={newContact.phone}
                onChangeText={(text) => setNewContact(prev => ({ ...prev, phone: text }))}
                placeholder="Enter phone number"
                placeholderTextColor={Theme.colors.text.tertiary}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.textInput}
                value={newContact.email}
                onChangeText={(text) => setNewContact(prev => ({ ...prev, email: text }))}
                placeholder="Enter email address"
                placeholderTextColor={Theme.colors.text.tertiary}
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Relationship</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.relationshipContainer}>
                {relationships.map((rel) => (
                  <TouchableOpacity
                    key={rel}
                    style={[
                      styles.relationshipChip,
                      newContact.relationship === rel && styles.selectedChip
                    ]}
                    onPress={() => setNewContact(prev => ({ ...prev, relationship: rel }))}
                  >
                    <Text style={[
                      styles.relationshipText,
                      newContact.relationship === rel && styles.selectedChipText
                    ]}>
                      {rel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </ScrollView>

          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={onSave}>
              <Text style={styles.saveButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.title}>Emergency Contacts</Text>
          <TouchableOpacity style={styles.addButton} onPress={addManualContact}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoText}>
            These contacts will be notified during emergency situations. Set one as primary for fastest response.
          </Text>
        </View>

        {/* Add Contact Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add New Contact</Text>
          
          <TouchableOpacity style={styles.addOptionButton} onPress={addEmergencyContactFromPhone}>
            <View style={styles.addOptionContent}>
              <Text style={styles.addOptionTitle}>From Phone Contacts</Text>
              <Text style={styles.addOptionSubtitle}>Select from your phone's contact list</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Theme.colors.text.tertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.addOptionButton} onPress={addManualContact}>
            <View style={styles.addOptionContent}>
              <Text style={styles.addOptionTitle}>Add Manually</Text>
              <Text style={styles.addOptionSubtitle}>Enter contact details manually</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={Theme.colors.text.tertiary} />
          </TouchableOpacity>
        </View>

        {/* Emergency Contacts List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Contacts ({emergencyContacts.length})
          </Text>
          
          {emergencyContacts.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>No Emergency Contacts</Text>
              <Text style={styles.emptyStateText}>
                Add emergency contacts to ensure help can reach you quickly in case of an emergency.
              </Text>
            </View>
          ) : (
            emergencyContacts.map((contact, index) => (
              <View key={contact.id} style={[
                styles.contactCard,
                index === emergencyContacts.length - 1 && styles.lastContactCard
              ]}>
                <View style={styles.contactHeader}>
                  <View style={styles.contactAvatar}>
                    <Text style={styles.contactInitial}>
                      {contact.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.contactInfo}>
                    <View style={styles.contactNameRow}>
                      <Text style={styles.contactName}>{contact.name}</Text>
                      {contact.isPrimary && (
                        <View style={styles.primaryBadge}>
                          <Text style={styles.primaryText}>Primary</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.contactRelationship}>{contact.relationship}</Text>
                  </View>
                  <View style={styles.contactActions}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => editContact(contact)}>
                      <Ionicons name="create-outline" size={16} color={Theme.colors.text.tertiary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton} onPress={() => removeContact(contact.id)}>
                      <Ionicons name="trash-outline" size={16} color={Theme.colors.danger} />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.contactDetails}>
                  <Text style={styles.contactDetailText}>{contact.phone}</Text>
                  {contact.email && (
                    <Text style={styles.contactDetailText}>{contact.email}</Text>
                  )}
                </View>

                <View style={styles.contactFooter}>
                  {!contact.isPrimary && (
                    <TouchableOpacity style={styles.setPrimaryButton} onPress={() => setPrimaryContact(contact.id)}>
                      <Text style={styles.setPrimaryText}>Set as Primary</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity style={styles.testButton} onPress={() => testContact(contact)}>
                    <Text style={styles.testText}>Test Alert</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Add Contact Modal */}
        <ContactModal
          visible={addContactModalVisible}
          onClose={() => setAddContactModalVisible(false)}
          onSave={saveNewContact}
          title="Add Emergency Contact"
        />

        {/* Edit Contact Modal */}
        <ContactModal
          visible={editContactModalVisible}
          onClose={() => setEditContactModalVisible(false)}
          onSave={saveEditedContact}
          title="Edit Emergency Contact"
        />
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
  addButton: {
    padding: Theme.spacing.sm,
    marginRight: -Theme.spacing.sm,
  },
  addText: {
    ...Theme.typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: Theme.colors.text.primary,
  },
  infoBanner: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xxl,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  infoText: {
    ...Theme.typography.caption,
    lineHeight: 20,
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
  addOptionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  addOptionContent: {
    flex: 1,
  },
  addOptionTitle: {
    ...Theme.typography.body,
    fontSize: 16,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.xs,
  },
  addOptionSubtitle: {
    ...Theme.typography.caption,
    color: Theme.colors.text.secondary,
  },
  contactCard: {
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  lastContactCard: {
    borderBottomWidth: 0,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  contactAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  contactInitial: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  contactInfo: {
    flex: 1,
  },
  contactNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  contactName: {
    ...Theme.typography.body,
    fontSize: 16,
    fontWeight: '500',
    color: Theme.colors.text.primary,
  },
  primaryBadge: {
    backgroundColor: Theme.colors.surface,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
    marginLeft: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  primaryText: {
    ...Theme.typography.small,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
  },
  contactRelationship: {
    ...Theme.typography.caption,
    color: Theme.colors.text.secondary,
  },
  contactActions: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  actionButton: {
    padding: Theme.spacing.sm,
  },
  contactDetails: {
    marginBottom: Theme.spacing.md,
    gap: Theme.spacing.xs,
  },
  contactDetailText: {
    ...Theme.typography.caption,
    color: Theme.colors.text.secondary,
  },
  contactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  setPrimaryButton: {
    paddingVertical: Theme.spacing.sm,
  },
  setPrimaryText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
  },
  testButton: {
    backgroundColor: Theme.colors.accent,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.sm,
  },
  testText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.background,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xxl,
  },
  emptyStateTitle: {
    ...Theme.typography.body,
    fontSize: 18,
    fontWeight: '500',
    marginBottom: Theme.spacing.sm,
    color: Theme.colors.text.primary,
  },
  emptyStateText: {
    ...Theme.typography.caption,
    textAlign: 'center',
    lineHeight: 20,
    color: Theme.colors.text.secondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.lg,
    padding: Theme.spacing.xl,
    width: '90%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  modalTitle: {
    ...Theme.typography.body,
    fontSize: 18,
    fontWeight: '500',
  },
  modalForm: {
    maxHeight: 400,
  },
  inputGroup: {
    marginBottom: Theme.spacing.lg,
  },
  inputLabel: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Theme.spacing.sm,
  },
  textInput: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.radius.sm,
    padding: Theme.spacing.md,
    color: Theme.colors.text.primary,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  relationshipContainer: {
    marginTop: Theme.spacing.sm,
  },
  relationshipChip: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.sm,
    backgroundColor: Theme.colors.background,
    marginRight: Theme.spacing.sm,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  selectedChip: {
    backgroundColor: Theme.colors.accent,
    borderColor: Theme.colors.accent,
  },
  relationshipText: {
    ...Theme.typography.caption,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
  },
  selectedChipText: {
    color: Theme.colors.background,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    marginTop: Theme.spacing.lg,
  },
  cancelButton: {
    flex: 1,
    padding: Theme.spacing.md,
    borderRadius: Theme.radius.sm,
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  saveButton: {
    flex: 1,
    padding: Theme.spacing.md,
    borderRadius: Theme.radius.sm,
    alignItems: 'center',
    backgroundColor: Theme.colors.accent,
  },
  cancelButtonText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text.secondary,
  },
  saveButtonText: {
    ...Theme.typography.caption,
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.background,
  },
});

export default EmergencyContactsScreen;