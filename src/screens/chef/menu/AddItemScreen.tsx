// AddMenuScreen.tsx
import React, { useEffect, useState } from 'react';
import {
    View, TextInput, TouchableOpacity, Image,
    FlatList, StyleSheet, ScrollView, Alert,
    Platform, Modal
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ImagePicker from 'react-native-image-crop-picker';
import { useNavigation } from '@react-navigation/native';
import { styles } from './style';
import { Button, Input, Checkbox, Text, CustomDatePicker } from '../../../components';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { globalStyles } from '../../../Resources';
import CommonHeader from '../../../components/common/CommonHeader';
import { useToast } from 'react-native-toast-notifications';
import { showToast } from '../../../utils/common/ToastUtil';
import { isEmpty } from '../../../utils/validators';
import { GlobalColors } from '../../../styles/Colors';
import { useRoute, RouteProp } from '@react-navigation/native';
import { menuService } from '../../../services/providers/MenuService';
import { loggerService } from '../../../utils/commonUtil';


import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../constants';

const CATEGORIES = [
    { key: 'breakfast', label: 'Breakfast', icon: 'coffee' },
    { key: 'lunch', label: 'Lunch', icon: 'hamburger' },
    { key: 'dinner', label: 'Dinner', icon: 'food-turkey' },
];

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const AddItemScreen = ({ route }: any) => {
    const { category } = route.params;

    const navigation = useNavigation();
    const toast = useToast();

    const [images, setImages] = useState<any[]>([]);
    const [itemName, setItemName] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [price, setPrice] = useState('');
    const [subscription, setSubscription] = useState<'Daily' | 'Weekly' | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedDays, setSelectedDays] = useState<string[]>([]);
    const [imageModalVisible, setImageModalVisible] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(category);
    const [imagesAddingCount, setImageAddCount] = useState(1);

    const [startDate, setStartDate] = useState<Date>(new Date());
    const [endDate, setEndDate] = useState<Date>(new Date());
    const [datePickerMode, setDatePickerMode] = useState<'start' | 'end' | null>(null);
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    


    useEffect(() => {
        const todayDate = new Date();
        const nextYear = new Date(todayDate);
        nextYear.setFullYear(todayDate.getFullYear() + 1); // this mutates `nextYear`, returns timestamp
        setEndDate(nextYear); // now passing correct Date object
    }, []);


    const pickFromGallery = () => {
        ImagePicker.openPicker({
            cropping: true,
            compressImageQuality: 0.7,
            mediaType: 'photo',
        }).then(image => {
            setImages(prev => [...prev, image]);
            setImageModalVisible(false);
        }).catch(err => console.log(err));
    };

    const pickFromCamera = () => {
        ImagePicker.openCamera({
            cropping: true,
            compressImageQuality: 0.7,
            mediaType: 'photo',
        }).then(image => {
            setImages(prev => [...prev, image]);
            setImageModalVisible(false);
        }).catch(err => console.log(err));
    };

    const handleImagePick = () => {
        if (images.length >= imagesAddingCount) return;
        setImageModalVisible(true);
    };

    const updateSubscription = (type: any) => {
        if (type === 'Weekly') {
            setModalVisible(true);
        }
        setSubscription(type as 'Daily' | 'Weekly');
    }

    const toggleDaySelection = (day: string) => {
        setSelectedDays(prev =>
            prev.includes(day)
                ? prev.filter(d => d !== day)
                : [...prev, day]
        );
    };

    const formatDate = (date: Date) => {
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${month}-${day}-${year}`;
    };

    const openPickerFor = (mode: 'start' | 'end') => {
        setDatePickerMode(mode);
        setIsDatePickerVisible(true);
    };

    const handleDateConfirm = (date: Date) => {
        if (datePickerMode === 'start') setStartDate(date);
        else if (datePickerMode === 'end') setEndDate(date);

        setIsDatePickerVisible(false);
    };

    const handleDateCancel = () => {
        setIsDatePickerVisible(false);
    };


    const handleDeleteImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
    };

    const renderImage = ({ item, index }: any) => (

        <View style={styles.imageWrapper}>
            <Image source={{ uri: item.path }} style={styles.uploadedImage} />
            <TouchableOpacity style={styles.deleteIcon} onPress={() => handleDeleteImage(index)}>
                <Icon name="close-circle" size={24} color="#ff3333" />
            </TouchableOpacity>
        </View>
    );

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
        if (!subscription) {
            showToast('default', toast, 'Please select subscription type');
            return;
        }
        if (subscription === 'Weekly' && selectedDays.length === 0) {
            showToast('default', toast, 'Please select at least one day');
            return;
        }

        try {

            const chefId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
            if (!chefId) throw new Error('Chef ID not found');

            const payload: any = {
                name: itemName,
                ingredients,
                price,
                mealType: selectedCategory,
                frequency: subscription.toLowerCase(),
                startdate: formatDate(startDate),
                enddate: formatDate(endDate),
                chefId,
            };

            if (subscription.toLowerCase() == 'weekly') {
                payload.daysofweek = selectedDays.join(', ')
            }

            // Step 1: Submit Menu
            const res:any = await menuService.addMenu(payload);
            console.log('resres',res);
            const menuId = res?.menuid;
            if (!menuId) throw new Error('Menu ID not returned');

            // Step 2: Upload Image (first image only for now)
            if (images.length > 0) {
                const imgResponse: any = await menuService.uploadMenuImage(menuId, images[0]); // assuming images[0] is a valid path
                console.log('imgResponseimgResponse',imgResponse);
            }

            showToast('success', toast, 'Menu added successfully');
            navigation.goBack();
        } catch (err: any) {
            console.log('Upload error:', err);
            showToast('error', toast, err?.message || 'Failed to upload');
        }
    }

    return (
        <KeyboardAwareScrollView
            style={{ flex: 1, backgroundColor: '#fff' }}
            contentContainerStyle={globalStyles.container}
            enableOnAndroid
            extraScrollHeight={Platform.OS === 'ios' ? 20 : 5}
            keyboardShouldPersistTaps="handled"
        >
            <CommonHeader title={`Add ${selectedCategory}`} />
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
                    data={images.length < imagesAddingCount ? ['add', ...images] : images}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item, index }) =>
                        item === 'add' ? (
                            <TouchableOpacity style={styles.imageUploadBtn} onPress={handleImagePick}>
                                <Icon name="plus" size={32} color="#aaa" />
                            </TouchableOpacity>
                        ) : renderImage({ item, index: imagesAddingCount > 1 ? index - 1 : index })
                    }
                    showsHorizontalScrollIndicator={false}
                    style={styles.imageList}
                />

                <Input label="Item Name" placeholder="Enter Item Name" value={itemName} onChangeText={setItemName} />
                <Input label="Ingredients" placeholder="Describe Ingredients" value={ingredients} multiline={true} onChangeText={setIngredients} />
                <Input label="Price" placeholder="$0.00" value={price} leftIcon='pricetag-outline' keyboardType="decimal-pad" onChangeText={setPrice} />
                <View style={globalStyles.mTop10}>
                    <Text>Subscription Info</Text>
                    <Input label="Select Start Date" placeholder="MM-DD-YYYY" value={startDate ? formatDate(startDate) : ''} leftIcon='calendar-outline' isDatePicker={true}
                        onPress={() => openPickerFor('start')} />
                    <Input
                        label="End Date"
                        value={endDate ? formatDate(endDate) : ''}
                        placeholder="Select End Date"
                        leftIcon="calendar-outline"
                        isDatePicker={true}
                        onPress={() => openPickerFor('end')}
                    />
                </View>

                <Text style={styles.label}>Subscription Type</Text>
                <View style={styles.subscriptionRow}>
                    {['Daily', 'Weekly'].map(type => (
                        <TouchableOpacity
                            key={type}
                            style={styles.subscriptionBtn}
                            onPress={() => updateSubscription(type)}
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
                    <Button label="Upload Item" onPress={handleUpload} icon="save-outline" />
                </View>
            </ScrollView>

            {/* Days Modal */}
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

            {/* Image Source Modal */}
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

            {/* <CustomDatePicker
                visible={isDatePickerVisible}
                date={datePickerMode === 'start' ? startDate : endDate}
                mode="date"
                onConfirm={handleDateConfirm}
                onCancel={handleDateCancel}
            /> */}
        </KeyboardAwareScrollView>
    );
};

export default AddItemScreen;