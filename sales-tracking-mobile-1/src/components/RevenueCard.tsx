import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type RevenueCardProps = {
  label: string;
  value: number;
  growth: string;
};

const RevenueCard: React.FC<RevenueCardProps> = ({ label, value, growth }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.revenueValue}>${value.toLocaleString()}</Text>
      <Text style={styles.growthText}>{growth} vs last period</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1B2550',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  cardLabel: {
    color: '#B4BDE1',
    fontSize: 14,
  },
  revenueValue: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
    marginTop: 6,
  },
  growthText: {
    color: '#5BE49B',
    marginTop: 6,
    fontWeight: '600',
  },
});

export default RevenueCard;