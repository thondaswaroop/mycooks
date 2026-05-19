// style.ts
import { StyleSheet } from 'react-native';
import { GlobalColors } from '../../../styles/Colors';

export const styles = StyleSheet.create({
  scrollContainer: { padding: 16 },
  captureButton: {
    width:150,
    height:150,
    borderRadius:'50%',
    backgroundColor:GlobalColors.colors.primaryColor,
    padding:20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 16 },
  categoryBtn: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#e0f7fa',
    width: 90,
  },
  categoryBtnActive: {
    backgroundColor: '#b2ebf2',
  },
  categoryLabel: { marginTop: 4, fontSize: 12, fontWeight: '600' },
  imageList: { marginVertical: 10 },
  imageWrapper: { marginRight: 12, position: 'relative' },
  uploadedImage: { width: 120, height: 80, borderRadius: 10 },
  deleteIcon: {
    position: 'absolute',
    top: -3,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  imageUploadBtn: {
    width: 120, height: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  label: { marginTop: 12, fontWeight: '600', marginBottom: 4 },
  subscriptionRow: { flexDirection: 'row', marginVertical: 12, gap: 20 },
  subscriptionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  radioCircle: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 2, borderColor: '#00BCD4',
    justifyContent: 'center', alignItems: 'center',
  },
  radioChecked: {
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: '#00BCD4',
  }
});
