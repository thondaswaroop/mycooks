import AsyncStorage from '@react-native-async-storage/async-storage';
import { httpService } from '../api/Api';
import { IS_LOGGEDIN, LOGIN_TYPES, STORAGE_KEYS, USER_TYPES } from '../../constants/enums';
import { setLogoutAction } from '../../redux/slice/AuthSlice';
import { loggerService } from '../../utils/commonUtil';

export const authService = {
  async chefLogin(phone: string, password: string) {
    const response = await httpService.post<any>('login', {
      phone,
      password,
      role: USER_TYPES.CHEF,
    });
    loggerService('default','Chef Login Response : ',response);

    const token = response?.token;
    const refreshToken = response?.refreshToken;
    const chefId = response?.id;

    if (token && chefId) {
      await AsyncStorage.multiSet([
        [STORAGE_KEYS.TOKEN, token],
        [STORAGE_KEYS.REFRESH_TOKEN, refreshToken],
        [STORAGE_KEYS.USER_ID, chefId],
        [STORAGE_KEYS.LOGIN_TYPE, LOGIN_TYPES.CHEF],
        [STORAGE_KEYS.IS_USER_LOGGEDIN, IS_LOGGEDIN.YES],
      ]);
    }

    return response;
  },

  async userLogin(phone: string, password: string) {
    const response = await httpService.post<any>('login', {
      phone,
      password,
      role: USER_TYPES.USER,
    });
    loggerService('default','User Login Response : ',response);

    const token = response?.token;
    const refreshToken = response?.refreshToken;
    const userId = response?.id;

    if (token && userId) {
      await AsyncStorage.multiSet([
        [STORAGE_KEYS.TOKEN, token],
        [STORAGE_KEYS.REFRESH_TOKEN, refreshToken],
        [STORAGE_KEYS.USER_ID, userId],
        [STORAGE_KEYS.LOGIN_TYPE, LOGIN_TYPES.USER],
        [STORAGE_KEYS.IS_USER_LOGGEDIN, IS_LOGGEDIN.YES],
      ]);
    }

    return response;
  },

  async userSignUp(userResponse: any) {
    const response = await httpService.post<any>('register', userResponse);
    return response;
  },

  async logout(dispatch: Function) {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.TOKEN,
      STORAGE_KEYS.REFRESH_TOKEN,
      STORAGE_KEYS.USER_ID,
      STORAGE_KEYS.LOGIN_TYPE,
      STORAGE_KEYS.IS_USER_LOGGEDIN,
    ]);
    dispatch(setLogoutAction());
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
  },

  async getRefreshToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  async getLoginType(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.LOGIN_TYPE);
  },

  async isLoggedIn(): Promise<boolean> {
    const flag = await AsyncStorage.getItem(STORAGE_KEYS.IS_USER_LOGGEDIN);
    return flag === IS_LOGGEDIN.YES;
  },
};



export const getProfile = {
  async getUserProfile() {
    const userID = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
    const loginType = await AsyncStorage.getItem(STORAGE_KEYS.LOGIN_TYPE);
    if (!userID) return null;

    if (loginType == LOGIN_TYPES.CHEF) {
      return await httpService.get<any>(`chef/${userID}`);
    } else {
      return await httpService.get<any>(`user/${userID}`);
    }
  },

  async updateChefProfile(data: any) {
    const chefId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
    if (!chefId) return null;

    return await httpService.put<any>(`chef/${chefId}`, data);
  },
}
