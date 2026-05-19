// Checkbox.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface Props {
  label: string;
  isChecked: boolean;
  onToggle: () => void;
}

const Checkbox = ({ label, isChecked, onToggle }: Props) => {
  return (
    <TouchableOpacity style={styles.row} onPress={onToggle}>
      <Icon
        name={isChecked ? 'checkbox-marked' : 'checkbox-blank-outline'}
        size={24}
        color={isChecked ? '#00B2D9' : '#444'}
      />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  label: {
    fontSize: 16,
    marginLeft: 12,
    color: '#000',
  },
});

export default Checkbox;
