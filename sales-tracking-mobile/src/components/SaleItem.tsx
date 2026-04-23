import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type SaleItemProps = {
  customer: string;
  product: string;
  amount: number;
  dateLabel: string;
};

const SaleItem: React.FC<SaleItemProps> = ({ customer, product, amount, dateLabel }) => {
  return (
    <View style={styles.saleRow}>
      <View style={styles.dot} />
      <View style={styles.saleMeta}>
        <Text style={styles.saleCustomer}>{customer}</Text>
        <Text style={styles.saleProduct}>{product}</Text>
      </View>
      <View style={styles.saleAmountWrap}>
        <Text style={styles.saleAmount}>${amount.toLocaleString()}</Text>
        <Text style={styles.saleDate}>{dateLabel}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  saleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4C7CFF',
    marginRight: 10,
  },
  saleMeta: {
    flex: 1,
  },
  saleCustomer: {
    color: '#E8EEFF',
    fontWeight: '600',
  },
  saleProduct: {
    color: '#98A4C8',
    marginTop: 2,
    fontSize: 12,
  },
  saleAmountWrap: {
    alignItems: 'flex-end',
  },
  saleAmount: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  saleDate: {
    color: '#98A4C8',
    marginTop: 2,
    fontSize: 12,
  },
});

export default SaleItem;