import React, { useEffect, useState } from 'react';
import {
  View, TextInput, TouchableOpacity, Image,
  FlatList, StyleSheet, ScrollView, Alert,
  Platform, Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ImagePicker from 'react-native-image-crop-picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles } from './style';
import { Button, Input, Checkbox, Text } from '../../../components';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { globalStyles } from '../../../Resources';
import CommonHeader from '../../../components/common/CommonHeader';
import { useToast } from 'react-native-toast-notifications';
import { showToast } from '../../../utils/common/ToastUtil';
import { isEmpty } from '../../../utils/validators';
import { GlobalColors } from '../../../styles/Colors';
import { menuService } from '../../../services/providers/MenuService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../constants';

const CATEGORIES = [
  { key: 'breakfast', label: 'Breakfast', icon: 'coffee' },
  { key: 'lunch', label: 'Lunch', icon: 'hamburger' },
  { key: 'dinner', label: 'Dinner', icon: 'food-turkey' },
];

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const EditItemScreen = () => {
  const route = useRoute<any>();
  const { menuItem } = route.params;
  const navigation = useNavigation();
  const toast = useToast();

  const [images, setImages] = useState<any[]>([]);
  const [itemName, setItemName] = useState(menuItem.menuname);
  const [ingredients, setIngredients] = useState(menuItem.ingredients?.join(', ') || '');
  const [price, setPrice] = useState(menuItem.price);
  const [subscription, setSubscription] = useState<'Daily' | 'Weekly'>(menuItem.subscriptiondetails?.frequency === 'weekly' ? 'Weekly' : 'Daily');
  const [selectedDays, setSelectedDays] = useState<string[]>(menuItem.subscriptiondetails?.daysofweek || []);
  const [selectedCategory, setSelectedCategory] = useState(menuItem.foodtype);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (menuItem.filename) {
      setImages([{ path: menuItem.filename }]);
    }
  }, [menuItem]);

  const pickFromGallery = () => {
    ImagePicker.openPicker({
      cropping: true,
      compressImageQuality: 0.7,
      mediaType: 'photo',
    }).then(image => {
      setImages([image]);
      setImageModalVisible(false);
    }).catch(err => console.log(err));
  };

  const pickFromCamera = () => {
    ImagePicker.openCamera({
      cropping: true,
      compressImageQuality: 0.7,
      mediaType: 'photo',
    }).then(image => {
      setImages([image]);
      setImageModalVisible(false);
    }).catch(err => console.log(err));
  };

  const toggleDaySelection = (day: string) => {
    setSelectedDays(prev =>
      prev.includes(day)
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${month}-${day}-${year}`;
  };

  const handleUpload = async () => {
    if (isEmpty(itemName)) {
      showToast('default', toast, 'Please enter item name');
      return;
    }
    if (isEmpty(ingredients)) {
      showToast('default', toast, 'Please enter ingredients');
      return;
    }
    if (isEmpty(price)) {
      showToast('default', toast, 'Please enter price');
      return;
    }

    try {
      const payload = {
        name: itemName,
        ingredients,
        price,
        mealType: selectedCategory,
        frequency: subscription.toLowerCase(),
        daysOfWeek: subscription === 'Weekly' ? selectedDays : [],
      };

      await menuService.updateMenu(menuItem.menuid, payload);

      if (images.length > 0 && images[0].path !== menuItem.filename) {
        await menuService.uploadMenuImage(menuItem.menuid, images[0]);
      }

      showToast('success', toast, 'Menu updated successfully');
      navigation.goBack();
    } catch (err: any) {
      console.log('Upload error:', err);
      showToast('error', toast, err?.message || 'Failed to update');
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: '#fff' }}
      contentContainerStyle={globalStyles.container}
      enableOnAndroid
      extraScrollHeight={Platform.OS === 'ios' ? 20 : 5}
      keyboardShouldPersistTaps="handled"
    >
      <CommonHeader title={`Edit ${selectedCategory}`} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.categoryRow}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.key}
              style={[styles.categoryBtn, selectedCategory === cat.key && styles.categoryBtnActive]}
              onPress={() => setSelectedCategory(cat.key)}
            >
              <Icon name={cat.icon} size={24} color="#000" />
              <Text style={styles.categoryLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          horizontal
          data={images.length < 1 ? ['add', ...images] : images}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) =>
            item === 'add' ? (
              <TouchableOpacity style={styles.imageUploadBtn} onPress={() => setImageModalVisible(true)}>
                <Icon name="plus" size={32} color="#aaa" />
              </TouchableOpacity>
            ) : (
              <View style={styles.imageWrapper}>
                <Image source={{ uri: item.path }} style={styles.uploadedImage} />
                <TouchableOpacity style={styles.deleteIcon} onPress={() => setImages([])}>
                  <Icon name="close-circle" size={24} color="#ff3333" />
                </TouchableOpacity>
              </View>
            )
          }
          showsHorizontalScrollIndicator={false}
          style={styles.imageList}
        />

        <Input label="Item Name" placeholder="Enter Item Name" value={itemName} onChangeText={setItemName} />
        <Input label="Ingredients" placeholder="Describe Ingredients" value={ingredients} multiline={true} onChangeText={setIngredients} />
        <Input label="Price" placeholder="$0.00" value={price} leftIcon='pricetag-outline' keyboardType="decimal-pad" onChangeText={setPrice} />

        <Text style={styles.label}>Subscription Type</Text>
        <View style={styles.subscriptionRow}>
          {['Daily', 'Weekly'].map(type => (
            <TouchableOpacity
              key={type}
              style={styles.subscriptionBtn}
              onPress={() => {
                setSubscription(type as 'Daily' | 'Weekly');
                if (type === 'Weekly') setModalVisible(true);
              }}
            >
              <View style={styles.radioCircle}>
                {subscription === type && <View style={styles.radioChecked} />}
              </View>
              <Text>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {subscription === 'Weekly' && selectedDays.length > 0 && (
          <Text variant='xSmall'>Selected Days: {selectedDays.join(', ')}</Text>
        )}

        <View style={globalStyles.mTop10}>
          <Button label="Update Item" onPress={handleUpload} icon="content-save" />
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={[globalStyles.modalContainer, { maxHeight: '65%' }]}>
            <View style={[globalStyles.modalHeader, globalStyles.flex]}>
              <Text style={globalStyles.modalTitle}>Select Days</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Icon name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>
            {WEEKDAYS.map(day => (
              <Checkbox
                key={day}
                label={day}
                isChecked={selectedDays.includes(day)}
                onToggle={() => toggleDaySelection(day)}
              />
            ))}
            <Button label="Done" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>

      <Modal
        visible={imageModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setImageModalVisible(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={[globalStyles.modalContainer, { padding: 20, maxHeight: 300 }]}>
            <View style={[globalStyles.modalHeader, globalStyles.flex]}>
              <Text style={globalStyles.modalTitle}>Select Image Source</Text>
              <TouchableOpacity onPress={() => setImageModalVisible(false)}>
                <Icon name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>
            <View style={[globalStyles.flexArround, globalStyles.mTop20]}>
              <TouchableOpacity style={styles.captureButton} onPress={pickFromGallery}>
                <Icon name='image' size={40} color={GlobalColors.colors.black} style={[globalStyles.mBottom10]} />
                <Text variant='small' color={GlobalColors.colors.black} style={globalStyles.textCenter}>Select Image</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.captureButton} onPress={pickFromCamera}>
                <Icon name='camera' size={40} color={GlobalColors.colors.black} style={globalStyles.mBottom10} />
                <Text variant='small' color={GlobalColors.colors.black} style={globalStyles.textCenter}>Open Camera and Take Photo</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAwareScrollView>
  );
};

export default EditItemScreen;
