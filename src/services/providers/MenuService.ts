// src/services/providers/MenuService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { httpService } from '../api/Api';
import { STORAGE_KEYS } from '../../constants/enums';
import { commonApiService } from './CommonService';
import { loggerService } from '../../utils/commonUtil';
import { Platform } from 'react-native';

export interface AddMenuPayload {
  name: string;
  ingredients: string;
  price: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  frequency: 'daily' | 'weekly';
  daysOfWeek?: string[];
  startDate: string;
  endDate: string;
  images: string[];
}

export const menuService = {
  addMenu: async (menuData: any) => {
    return httpService.post('menu/add', menuData);
  },
  updateMenu: async (menuId: string, data: any) => {
    return httpService.put(`menu/update/${menuId}`, data);
  },
  uploadMenuImage: async (menuId: string, image: any) => {
    const formData = new FormData();
    const uri = Platform.OS === 'android' ? image.path : image.path.replace('file://', '');
    const name = image.filename || `upload_${Date.now()}.${image.mime.split('/')[1] || 'jpg'}`;
    const type = image.mime || 'image/jpeg';

    formData.append('image', { uri, name, type });

    return httpService.postFile(`image/upload/menu/${menuId}`, formData);
  },

  addMenuFormData: async (data: AddMenuPayload) => {
    const chefId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
    if (!chefId) throw new Error('Chef ID not found');

    const form = new FormData();
    form.append('name', data.name);
    form.append('ingredients', data.ingredients);
    form.append('price', data.price);
    form.append('mealType', data.mealType);
    form.append('frequency', data.frequency);
    form.append('chefId', chefId);
    form.append('startdate', data.startDate);
    form.append('enddate', data.endDate);

    if (data.frequency === 'weekly' && data.daysOfWeek?.length) {
      form.append('daysofweek', data.daysOfWeek.join(', '));
    }

    data.images.forEach((path, idx) => {
      const fileName = path.split('/').pop() || `photo_${idx}.jpg`;
      const file: any = {
        uri: Platform.OS === 'android' ? path : path.replace('file://', ''),
        name: fileName,
        type: 'image/jpeg',
      };
      form.append('image', file);
    });

    const token = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    return httpService.postFile<any>('menu/add', form, headers);
  },

  getMenuList: async () => {
    const chefId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
    if (!chefId) throw new Error('Chef ID not found');

    const menuList = await httpService.get<any>(`menu/${chefId}/menus/`);
    loggerService('default', 'Chef Menu List', menuList);
    const menuListWithImages = await Promise.all(
      menuList.data.map(async (menuItem: any) => {
        const imageData = await commonApiService.fetchImageById(menuItem.imageid);
        return {
          ...menuItem,
          filename: imageData,
        };
      })
    );

    return menuListWithImages;
  },

  async deleteMenuItem(menuId: any, menuSubscription: any) {
    return httpService.delete<any>(`menu/delete/${menuId}/${menuSubscription}`);
  },
};
