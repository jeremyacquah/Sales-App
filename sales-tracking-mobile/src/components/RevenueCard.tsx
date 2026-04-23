import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type RevenueCardProps = {
  title: string;
  subtitle: string;
  color: string;
  icon: string;
};

const RevenueCard: React.FC<RevenueCardProps> = ({ title, subtitle, color, icon }) => {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon as any} size={18} color={color} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 5,
    minHeight: 110,
    justifyContent: 'flex-end',
  },
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 16,
    right: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.9,
  },
});

export default RevenueCard;