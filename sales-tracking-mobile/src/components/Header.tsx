import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type HeaderProps = {
  title: string;
  onProfilePress: () => void;
};

const Header: React.FC<HeaderProps> = ({ title, onProfilePress }) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={onProfilePress} style={styles.avatarButton}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#0C1226',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  avatarButton: {
    borderRadius: 24,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1F2A4A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#E7ECFF',
    fontWeight: '600',
  },
});

export default Header;