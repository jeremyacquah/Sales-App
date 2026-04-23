import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Platform, TouchableOpacity, TextInput, ScrollView, Alert, Modal, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext, Product } from '../context/AppContext';

const EnterSalesScreen = ({ navigation }: any) => {
  const { products, addSale } = useAppContext();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [totalAmount, setTotalAmount] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  useEffect(() => {
    if (selectedProduct && quantity) {
      const total = parseFloat(selectedProduct.price) * parseInt(quantity, 10);
      if (!isNaN(total)) {
        setTotalAmount(total.toFixed(2));
      }
    }
  }, [selectedProduct, quantity]);

  const handleSubmit = () => {
    if (!selectedProduct || !customerName || !quantity || !totalAmount) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }
    
    const newSale = {
      id: Date.now().toString(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity,
      totalAmount,
      customerName,
      customerPhone,
      date: new Date().toLocaleDateString()
    };

    addSale(newSale);

    Alert.alert("Success", "Sale recorded successfully!");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enter Sales</Text>
        <Ionicons name="checkmark-circle" size={24} color="#00E676" style={styles.checkIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Select Product</Text>
          <TouchableOpacity style={styles.inputContainer} onPress={() => setModalVisible(true)}>
            <Text style={[styles.inputText, !selectedProduct && { color: '#888' }]}>
              {selectedProduct ? selectedProduct.name : 'Choose a product'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#888" />
          </TouchableOpacity>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Quantity Sold</Text>
          <TextInput 
            style={styles.input} 
            placeholder="1"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Total Amount (GH₵)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="0.00"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={totalAmount}
            onChangeText={setTotalAmount}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Customer Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. John Doe"
            placeholderTextColor="#888"
            value={customerName}
            onChangeText={setCustomerName}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Customer Phone</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g. 0241234567"
            placeholderTextColor="#888"
            keyboardType="phone-pad"
            value={customerPhone}
            onChangeText={setCustomerPhone}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Date</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputText}>Today</Text>
            <Ionicons name="calendar-outline" size={20} color="#888" />
          </View>
        </View>
        
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Sale</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Product Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select a Product</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            {products.length === 0 ? (
              <View style={styles.emptyProducts}>
                <Text style={styles.emptyProductsText}>No products available.</Text>
                <Text style={styles.emptyProductsSubtext}>Please add products first in the Menu.</Text>
              </View>
            ) : (
              <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.productItem}
                    onPress={() => {
                      setSelectedProduct(item);
                      setModalVisible(false);
                    }}
                  >
                    <View>
                      <Text style={styles.productItemName}>{item.name}</Text>
                      <Text style={styles.productItemCode}>{item.code}</Text>
                    </View>
                    <Text style={styles.productItemPrice}>GH₵ {item.price}</Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </View>
      </Modal>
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
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  inputText: {
    fontSize: 16,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#00B0FF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '70%',
    minHeight: '40%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyProducts: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyProductsText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  emptyProductsSubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  productItemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  productItemCode: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  productItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00B0FF',
  }
});

export default EnterSalesScreen;
