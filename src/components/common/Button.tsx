// src/components/Button.tsx
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { GlobalColors } from '../../styles/Colors';

type Props = {
  label: string;
  onPress: () => void;
  icon?:string;
  disabled?: boolean;
};

const Button = ({ label, onPress, disabled = false,icon='' }: Props) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      {icon && (
        <Icon name={icon} size={20} color={GlobalColors.colors.white} style={{ marginRight: 8 }} />
      )}
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 50,
    flexDirection: 'row',
    backgroundColor: '#00B2D9',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    backgroundColor: '#aaa',
  },
});

export default Button;
