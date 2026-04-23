import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import SaleItem from './SaleItem';
import { Sale } from '../types';

type SaleListProps = {
  sales: Sale[];
};

const SaleList: React.FC<SaleListProps> = ({ sales }) => {
  const renderItem = ({ item }: { item: Sale }) => <SaleItem customer={item.customer} product={item.product} amount={item.amount} dateLabel={item.dateLabel} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={sales}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});

export default SaleList;