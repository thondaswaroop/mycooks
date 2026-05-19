import React, { useState } from "react";
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Text, Button } from "../../components";
import { styles } from "./styles/itemViewStyles";
import { resolveImage } from "../../utils/commonUtil";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { globalStyles } from "../../Resources";
import CommonHeader from "../../components/common/CommonHeader";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slice/cartSlice";
import { showToast } from "../../utils/common/ToastUtil";
import { useToast } from "react-native-toast-notifications";

const ItemViewScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { dish } = route.params; // comes from navigation
  const dispatch = useDispatch();
  const toast = useToast();

  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: dish.id,
        name: dish.name,
        price: dish.price,
        img: dish.img,
        quantity,
        notes,
        supportsWeekly: dish.supportsWeekly,
      })
    );
    showToast("success", toast, "Item added to your cart");
    navigation.goBack();
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={{ paddingBottom: 80 }}
      enableOnAndroid
      extraScrollHeight={Platform.OS === "ios" ? 20 : 5}
      keyboardShouldPersistTaps="handled"
    >
      <CommonHeader title={dish.name} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Hero Image with Price Badge */}
        <View style={styles.imageWrapper}>
          <Image source={resolveImage(dish.img)} style={styles.mainImage} />
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>${dish.price.toFixed(2)}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={{ padding: 16 }}>
          <Text
            style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}
          >
            {dish.name}
          </Text>
          <Text
            style={{ fontSize: 14, color: "#666", marginBottom: 16 }}
            numberOfLines={3}
          >
            {dish.description}
          </Text>

          {/* Quantity selector */}
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Icon name="remove" size={20} color="#000" />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Icon name="add" size={20} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Notes input */}
          <TextInput
            placeholder="Add special notes..."
            placeholderTextColor="#888"
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            multiline
          />

          {/* Add to Cart Button */}
          <Button label="Add to Cart" onPress={handleAddToCart} />
        </View>
      </ScrollView>
    </KeyboardAwareScrollView>
  );
};

export default ItemViewScreen;
