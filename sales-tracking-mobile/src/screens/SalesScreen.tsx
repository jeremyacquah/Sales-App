import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RevenueCard from '../components/RevenueCard';

const SalesScreen = () => {
  const teams = [
    { asm: 'Amit Kumar', code: 'G006', tls: 2, fses: 22, registrations: 2200 },
    { asm: 'Praveen Sharma', code: 'G004', tls: 2, fses: 22, registrations: 2200 }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Total Sales</Text>
          <TouchableOpacity style={styles.notificationIcon}>
             <Ionicons name="notifications-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.cardsRow}>
          <RevenueCard 
            title="GH₵ 42,698" 
            subtitle="Total Revenue" 
            color="#FFB300" 
            icon="wallet" 
          />
          <RevenueCard 
            title="2500" 
            subtitle="Total Registrations" 
            color="#00D287" 
            icon="people" 
          />
        </View>

        <Text style={styles.sectionTitle}>Teams</Text>

        {teams.map((team, index) => (
          <View key={index} style={styles.teamCard}>
            <View style={styles.teamCardHeader}>
              <Text style={styles.teamAsmName}>ASM : {team.asm}</Text>
              <Text style={styles.teamCode}>{team.code}</Text>
            </View>
            <View style={styles.teamCardBody}>
              <Text style={styles.teamStat}>Total TLs : {team.tls}</Text>
              <Text style={styles.teamStat}>Total FSEs : {team.fses}</Text>
              <Text style={styles.teamStat}>Total Registrations : {team.registrations.toLocaleString()}</Text>
            </View>
          </View>
        ))}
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
  container: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  notificationIcon: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
    marginHorizontal: -5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  teamCard: {
    backgroundColor: '#00B0FF',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  teamCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#00A0E9',
    padding: 12,
    paddingHorizontal: 16,
  },
  teamAsmName: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  teamCode: {
    color: '#FFF',
    fontSize: 14,
    opacity: 0.9,
  },
  teamCardBody: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderTopWidth: 0,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  teamStat: {
    color: '#555',
    fontSize: 14,
    marginBottom: 6,
  }
});

export default SalesScreen;