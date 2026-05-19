import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 14,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  cartImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 4,
  },
  qtyText: {
    marginHorizontal: 12,
    fontSize: 14,
    fontWeight: '600',
  },

  /* Subscription */
  subscriptionBox: {
    marginTop: 20,
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 10,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },

  /* Delivery */
  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  deliveryBtn: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F1F7FA',
    width: width / 3.5,
  },
  deliveryBtnActive: {
    borderWidth: 2,
    borderColor: '#00BEE7',
    backgroundColor: '#E6F9FC',
  },
  deliveryIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  deliveryLabel: {
    fontSize: 12,
    marginTop: 6,
  },

  /* Summary */
  summary: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 8,
  },

  /* Footer */
  footer: {
    position: 'absolute',
    bottom: 0,
    width: width,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  proceedBtn: {
    backgroundColor: '#00BEE7',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  proceedText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
