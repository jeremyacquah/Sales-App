import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Platform, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AddEmployeeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Employee Code</Text>
        <Ionicons name="checkmark-circle" size={24} color="#00E676" style={styles.checkIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Select ASM</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>E006</Text>
            <Ionicons name="chevron-down" size={20} color="#888" />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Select TL</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>T002</Text>
            <Ionicons name="chevron-down" size={20} color="#888" />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Enter E Code</Text>
          <TextInput 
            style={styles.input} 
            placeholder="E002"
            placeholderTextColor="#333"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Enter Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Rahul Kumar"
            placeholderTextColor="#333"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Date of Join</Text>
          <TextInput 
            style={styles.input} 
            placeholder="08/07/2022"
            placeholderTextColor="#333"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Phone No.</Text>
          <TextInput 
            style={styles.input} 
            placeholder="9999999999"
            placeholderTextColor="#333"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Daily Rev</Text>
          <TextInput 
            style={styles.input} 
            placeholder="2,000"
            placeholderTextColor="#333"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Daily Reg</Text>
          <TextInput 
            style={styles.input} 
            placeholder="12"
            placeholderTextColor="#333"
            keyboardType="numeric"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    color: '#000',
  },
  checkIcon: {
    marginLeft: 10,
  },
  container: {
    padding: 20,
  },
  formGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    width: 120,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  inputText: {
    fontSize: 16,
    color: '#333',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
});

export default AddEmployeeScreen;
