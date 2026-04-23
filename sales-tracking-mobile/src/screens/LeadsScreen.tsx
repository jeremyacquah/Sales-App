import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Platform, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const LeadsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi Rahul! <Text>👋</Text></Text>
          <TouchableOpacity style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Log Out</Text>
            <Ionicons name="log-out-outline" size={18} color="#00B0FF" />
          </TouchableOpacity>
        </View>

        <View style={styles.idCardContainer}>
          <View style={styles.idCard}>
            <View style={styles.idCardTop}>
              <Text style={styles.companyName}>GASTOS</Text>
              <Text style={styles.companySub}>PRIVATE LIMITED</Text>
            </View>
            
            <View style={styles.profileSection}>
              <View style={styles.profileImagePlaceholder}>
                <Ionicons name="person" size={50} color="#E0E0E0" />
              </View>
            </View>

            <View style={styles.idCardBody}>
              <View style={styles.infoCol}>
                <Text style={styles.empName}>Rahul Kumar</Text>
                <Text style={styles.empRole}>Business Growth Expert</Text>
                <Text style={styles.empCode}>E002</Text>
              </View>
              <View style={styles.verticalTextContainer}>
                <Text style={styles.verticalText}>SALES</Text>
              </View>
            </View>

            <View style={styles.idCardFooter}>
              <Text style={styles.contactNo}>Contact No. : 99999 99999</Text>
              <Text style={styles.activeSinceLabel}>active since</Text>
              <Text style={styles.activeSinceDate}>28/06/2022</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    color: '#00B0FF',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  idCardContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  idCard: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  idCardTop: {
    backgroundColor: '#0A2540',
    padding: 25,
    alignItems: 'center',
  },
  companyName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  companySub: {
    color: '#FFFFFF',
    fontSize: 10,
    letterSpacing: 1,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: -40,
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  idCardBody: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
  },
  infoCol: {
    flex: 1,
  },
  empName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  empRole: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  empCode: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00B0FF',
    marginTop: 15,
  },
  verticalTextContainer: {
    justifyContent: 'center',
  },
  verticalText: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#E0E0E0',
    transform: [{ rotate: '90deg' }],
  },
  idCardFooter: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  contactNo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  activeSinceLabel: {
    fontSize: 12,
    color: '#888',
  },
  activeSinceDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00B0FF',
    marginTop: 2,
  },
});

export default LeadsScreen;