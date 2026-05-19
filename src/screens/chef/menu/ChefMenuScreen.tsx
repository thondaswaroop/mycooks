import React, { useEffect, useState } from 'react';
import {
  View, FlatList, Image, TouchableOpacity, RefreshControl,
  Alert
} from 'react-native';
import { Text } from '../../../components';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../commonChefStyles';
import ChefHeader from '../../../components/ChefHeader';
import { globalStyles } from '../../../Resources';
import { menuService } from '../../../services/providers/MenuService';
import { loggerService } from '../../../utils/commonUtil';
import { commonApiService } from '../../../services/providers/CommonService';
import { useLoader } from '../../../utils/common/LoaderContext';
import { GlobalColors } from '../../../styles/Colors';
import { showToast } from '../../../utils/common/ToastUtil';
import { useToast } from 'react-native-toast-notifications';

const CATEGORIES = [
  { key: 'breakfast', label: 'Breakfast', icon: 'coffee' },
  { key: 'lunch', label: 'Lunch', icon: 'hamburger' },
  { key: 'dinner', label: 'Dinner', icon: 'food-turkey' },
];

type MenuItem = {
  menuname: string;
  price: string | null;
  subscriptiondetails: {
    daysofweek: string[] | null;
    frequency: string;
  };
  foodtype: string;
  filename: string;
  menuid: string;
  description?: string;
};

const ChefMenuScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('breakfast');
  const [allMenuItems, setAllMenuItems] = useState<MenuItem[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigation: any = useNavigation();
  const { showLoader, hideLoader } = useLoader();
  const toast = useToast();

  useEffect(() => {
    getMenuItems();
  }, []);

  const getMenuItems = async (isRefresh = false) => {
    if (!isRefresh) showLoader();
    try {
      const response = await menuService.getMenuList();
      setAllMenuItems(response);
      loggerService('default', getMenuItems.name, 'Success fetching menu list', response);
    } catch (error) {
      loggerService('error', getMenuItems.name, 'Error fetching menu list', error);
    } finally {
      if (!isRefresh) hideLoader();
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    getMenuItems(true);
  };

  const filteredMenuItems = allMenuItems.filter(
    (item) => item.foodtype.toLowerCase() === selectedCategory.toLowerCase()
  );

  const formatSubscriptionDays = (subscriptiondetails: MenuItem['subscriptiondetails']) => {
    if (!subscriptiondetails) return 'N/A';
    if (subscriptiondetails.frequency.toLowerCase() === 'daily') return 'Daily';
    if (subscriptiondetails.daysofweek?.length) {
      return subscriptiondetails.daysofweek.join(', ');
    }
    return 'N/A';
  };

  const deleteMenuItem = async (menuData: any) => {
    Alert.alert('Are you sure?', 'This action cannot be undone.', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        onPress: () => confirmDeleteMenuItem(menuData),
        style: 'destructive',
      },
    ]);

  }

  const confirmDeleteMenuItem = async (menuData: any) => {

    const subscriptionid = menuData.subscriptionid;
    const menuId = menuData.menuid;

    showLoader();

    menuService.deleteMenuItem(menuId, subscriptionid).then((response: any) => {
      hideLoader();
      showToast('default', toast, response.message);
      loggerService('default', 'Product Delete Success', response);
      // Refresh the menu items after deletion
      getMenuItems();
    }).catch((error: any) => {
      hideLoader();
      loggerService('error','Product Delete error : ',error);
    });
  }

  const renderCategory = (category: typeof CATEGORIES[0]) => (
    <TouchableOpacity
      key={category.key}
      style={[
        styles.categoryButton,
        selectedCategory === category.key && styles.activeCategory,
      ]}
      onPress={() => setSelectedCategory(category.key)}
    >
      <Icon
        name={category.icon}
        size={24}
        color={selectedCategory === category.key ? '#000' : '#666'}
      />
      <Text style={styles.categoryLabel}>{category.label}</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.orderCard}>
      <TouchableOpacity activeOpacity={0.9}>
        <View style={styles.orderRow}>
          <Image
            source={commonApiService.getImageSource(item.filename)}
            style={styles.foodImage}
            onError={() => console.warn('Image failed to load:', item.filename)}
          />
          <View style={styles.orderDetails}>
            <Text variant="caption" weight="bold">{item.menuname}</Text>
            <Text variant="xSmall">{item.description || 'Delicious food item.'}</Text>
            <Text variant="xSmall">Subscription: {formatSubscriptionDays(item.subscriptiondetails)}</Text>
            <View style={globalStyles.flex}>
              <Text variant="small">{item.price ? `${item.price}` : 'Price N/A'}</Text>
              <View style={styles.iconActions}>
                <TouchableOpacity onPress={() => navigation.navigate('EditItemScreen', { menuItem: item })}>
                  <Icon name="square-edit-outline" size={20} color={GlobalColors.colors.primaryColor} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteMenuItem(item)}>
                  <Icon name="trash-can-outline" size={20} color={GlobalColors.colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <ChefHeader />
      <View style={styles.body}>
        <View style={globalStyles.flexStart}>
          <Text
            variant="subtitle"
            weight="bold"
            style={[globalStyles.mBottom10]}
          >
            {`${CATEGORIES.find(c => c.key === selectedCategory)?.label} Menu`}
          </Text>
        </View>
        <View style={styles.categoriesRow}>{CATEGORIES.map(renderCategory)}</View>
        <FlatList
          data={filteredMenuItems}
          keyExtractor={(item) => item.menuid}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              colors={[GlobalColors.colors.secondaryColor]}
              tintColor={GlobalColors.colors.secondaryColor}
            />
          }
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 20 }}>
              No items available for this category.
            </Text>
          }
        />
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate('AddItemScreen', { category: selectedCategory })
        }
      >
        <Icon
          name="plus-circle-outline"
          size={20}
          color="#fff"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.addButtonText}>
          Add {CATEGORIES.find(c => c.key === selectedCategory)?.label}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ChefMenuScreen;
