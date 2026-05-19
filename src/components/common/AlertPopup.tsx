import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GlobalColors } from '../../styles/Colors';

interface AlertPopupProps {
  visible: boolean;
  title?: string;
  message: string;
  type?: 'info' | 'confirm' | 'error' | 'success';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

const AlertPopup: React.FC<AlertPopupProps> = ({
  visible,
  title,
  message,
  type = 'info',
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
}) => {
  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {title && <Text style={styles.title}>{title}</Text>}
          <Text style={styles.message}>{message}</Text>

          <View style={styles.buttonRow}>
            {type === 'confirm' ? (
              <>
                <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
                  <Text style={styles.cancelText}>{cancelText || 'Cancel'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
                  <Text style={styles.confirmText}>{confirmText || 'Continue'}</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity style={styles.okBtn} onPress={onConfirm}>
                <Text style={styles.okText}>OK</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AlertPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: GlobalColors.colors.darkTrasnparent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '80%',
    backgroundColor: GlobalColors.colors.white,
    borderRadius: 12,
    padding: 20,
  },
  title: {
    color: GlobalColors.colors.black,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    color: GlobalColors.colors.primaryGrey,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  confirmBtn: {
    backgroundColor: GlobalColors.colors.primaryColor,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  confirmText: { color: GlobalColors.colors.white, fontWeight: 'bold' },
  cancelBtn: {
    backgroundColor: '#444',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  cancelText: { color: '#ccc', fontWeight: '600' },
  okBtn: {
    backgroundColor: '#ff4081',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  okText: { color: GlobalColors.colors.white, fontWeight: 'bold' },
});
