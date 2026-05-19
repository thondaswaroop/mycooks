// src/components/Input.tsx
import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { GlobalColors } from '../../styles/Colors';

type Props = {
  label: string;
  placeholder: string;
  value: string;
  leftIcon?: string;
  onChangeText?: (text: string) => void;
  keyboardType?: 'default' | 'phone-pad' | 'email-address' | 'decimal-pad' | 'numeric';
  secureTextEntry?: boolean;
  showPasswordToggle?: boolean;
  showLeftIcon?: boolean;
  multiline?: boolean;
  onTogglePassword?: () => void;

  // New props for date picker support
  isDatePicker?: boolean;
  onPress?: () => void; // for opening date picker
};

const Input = ({
  label,
  placeholder,
  value,
  onChangeText,
  leftIcon = '',
  keyboardType = 'default',
  secureTextEntry = false,
  showPasswordToggle = false,
  showLeftIcon = false,
  multiline = false,
  onTogglePassword,
  isDatePicker = false,
  onPress,
}: Props) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={20}
            color={GlobalColors.colors.primaryBlack}
            style={{ marginRight: 8, borderRightColor: GlobalColors.colors.lightGrey, borderRightWidth: 1, paddingRight: 8 }}
          />
        )}
        {isDatePicker ? (
          <TouchableOpacity style={{ flex: 1, height: multiline ? 100 : 48, justifyContent: 'center' }} onPress={onPress}>
            <Text style={{ fontSize: 16, color: value ? '#000' : '#888' }}>
              {value || placeholder}
            </Text>
          </TouchableOpacity>
        ) : (
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#888"
            value={value}
            multiline={multiline}
            height={multiline ? 100 : 48}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
          />
        )
        }
        {showPasswordToggle && (
          <TouchableOpacity onPress={onTogglePassword}>
            <Icon
              name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#888"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Poppins-Regular',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#000',
  },
});

export default Input;
