import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { Text } from '../../components';
import { styles } from './styles/cartStyles';
import { resolveImage } from '../../utils/commonUtil';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import UserProfileHeader from '../../components/UserProfileHeader';
import { useToast } from 'react-native-toast-notifications';
import { imagesBucket } from '../../Resources';
import { useSelector, useDispatch } from 'react-redux';
import { selectCart, updateQuantity, removeFromCart } from '../../redux/slice/cartSlice';


const DELIVERY_FEE = 3.5;
const TAX_RATE = 0.08;

// Sample cart data
const initialCart = [
  {
    id: 1,
    name: 'Paneer Tikka Masala',
    price: 15.49,
    quantity: 1,
    img: 'https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg',
    supportsWeekly: true,
  },
  {
    id: 2,
    name: 'Spring Rolls',
    price: 11.29,
    quantity: 2,
    img: 'https://myfoodstory.com/wp-content/uploads/2022/04/Crispy-Babycorn-Chilli-4-1.jpg',
    supportsWeekly: false,
  },
];

const deliveryOptions = [
  { id: 'doordash', label: 'DoorDash', icon: imagesBucket.doordash },
  { id: 'ubereats', label: 'Uber Eats', icon: imagesBucket.ubereats },
  { id: 'pickup', label: 'Pickup', icon: imagesBucket.doordash },
];

const CartScreen: React.FC = () => {
  const navigation = useNavigation();
  const toast = useToast();
  const [subscription, setSubscription] = useState<'Daily' | 'Weekly' | null>(null);
  const [deliveryMethod, setDeliveryMethod] = useState<string | null>(null);


  const cart = useSelector(selectCart);
  const dispatch = useDispatch();



  const handleUpdateQty = (id: number, change: number) => {
    dispatch(updateQuantity({ id, change }));
  };
  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleSubscriptionChange = (type: 'Daily' | 'Weekly') => {
    if (type === 'Weekly') {
      const invalidItem = cart.find((item) => !item.supportsWeekly);
      if (invalidItem) {
        toast.show(`"${invalidItem.name}" does not support Weekly subscription`, {
          type: 'danger',
        });
        return;
      }
    }
    setSubscription(type);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: '#F9FAFB' }}
      contentContainerStyle={{ paddingBottom: 100 }}
      enableOnAndroid
      extraScrollHeight={Platform.OS === 'ios' ? 20 : 5}
      keyboardShouldPersistTaps="handled"
    >
      <UserProfileHeader />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Cart Items */}
        {cart.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={resolveImage(item.img)} style={styles.cartImage} />
            <View style={styles.itemDetails}>
              <Text weight="bold" style={styles.itemName}>
                {item.name}
              </Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => handleUpdateQty(item.id, -1)}
                >
                  <Icon name="remove" size={18} color="#000" />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => handleUpdateQty(item.id, 1)}
                >
                  <Icon name="add" size={18} color="#000" />
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={() => handleRemove(item.id)}>
              <Icon name="trash-outline" size={22} color="red" />
            </TouchableOpacity>
          </View>
        ))}

        {/* Subscription Box */}
        <View style={styles.subscriptionBox}>
          <Text weight="bold" style={styles.sectionTitle}>Subscription</Text>
          {['Daily', 'Weekly'].map((type) => (
            <TouchableOpacity
              key={type}
              style={styles.radioRow}
              onPress={() => handleSubscriptionChange(type as 'Daily' | 'Weekly')}
            >
              <Icon
                name={
                  subscription === type ? 'radio-button-on' : 'radio-button-off'
                }
                size={20}
                color="#00BEE7"
              />
              <Text style={{ marginLeft: 6 }}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Delivery Options */}
        <View style={{ marginTop: 20 }}>
          <Text weight="bold" style={styles.sectionTitle}>Delivery Options</Text>
          <View style={styles.deliveryRow}>
            {deliveryOptions.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.deliveryBtn,
                  deliveryMethod === opt.id && styles.deliveryBtnActive,
                ]}
                onPress={() => setDeliveryMethod(opt.id)}
              >
                <Image source={resolveImage(opt.icon)} style={styles.deliveryIcon} />
                <Text style={styles.deliveryLabel}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Price Summary */}
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text>Subtotal</Text>
            <Text>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Delivery Fee</Text>
            <Text>${DELIVERY_FEE.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Sales Tax (8%)</Text>
            <Text>${tax.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRowTotal}>
            <Text weight="bold">Total</Text>
            <Text weight="bold">${total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Proceed Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.proceedBtn}
          disabled={!subscription || !deliveryMethod}
          onPress={() =>
            navigation.navigate('Checkout', { cart, subscription, deliveryMethod })
          }
        >
          <Text style={styles.proceedText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default CartScreen;
