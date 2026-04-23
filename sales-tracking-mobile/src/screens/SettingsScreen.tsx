import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';

const SettingsScreen = ({ navigation }: any) => {
  const { products, logout } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi Sahgal! <Text>👋</Text></Text>
          <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={styles.logoutText}>Log Out</Text>
            <Ionicons name="log-out-outline" size={18} color="#00B0FF" />
          </TouchableOpacity>
        </View>

        <View style={styles.menuContainer}>
          <TouchableOpacity 
            style={[styles.menuButton, styles.primaryButton]}
            onPress={() => navigation.navigate('Main', { screen: 'AddProduct' })}
          >
            <Text style={styles.primaryButtonText}>Add Product</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.primaryButton]}
            onPress={() => navigation.navigate('Main', { screen: 'EnterSales' })}
          >
            <Text style={styles.primaryButtonText}>Enter Sales</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Saved Products</Text>
          {products.length === 0 ? (
            <Text style={styles.noProductsText}>No products saved yet.</Text>
          ) : (
            products.map((product) => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productIconContainer}>
                  <Ionicons name="cube-outline" size={24} color="#00B0FF" />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productCode}>Code: {product.code}</Text>
                </View>
                <Text style={styles.productPrice}>GH₵ {product.price}</Text>
              </View>
            ))
          )}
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
  menuContainer: {
    alignItems: 'center',
  },
  menuButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#00B0FF',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outlineButtonCyan: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#00B0FF',
  },
  outlineButtonCyanText: {
    color: '#00B0FF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  outlineButtonOrange: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FF7043',
  },
  outlineButtonOrangeText: {
    color: '#FF7043',
    fontSize: 16,
    fontWeight: 'bold',
  },
  productsSection: {
    marginTop: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  noProductsText: {
    color: '#888',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  productIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E6F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  productCode: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00B0FF',
  }
});

export default SettingsScreen;