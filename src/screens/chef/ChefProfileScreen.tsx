import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { Text, AlertPopup } from '../../components';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { globalStyles } from '../../Resources';
import { useDispatch } from 'react-redux';
import { authService, getProfile } from '../../services/providers/AuthService';
import { useLoader } from '../../utils/common/LoaderContext';
import { GlobalColors } from '../../styles/Colors';
import ChefProfileHeader from '../../components/ChefProfileHeader';
import { useAlert } from '../../context/AlertContext';

const ChefProfileScreen = () => {
  const dispatch = useDispatch();
  const { showLoader, hideLoader } = useLoader();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [chefProfile, setChefProfile] = useState<any>({});
  const { showAlert } = useAlert();

  useEffect(() => {
    getUserInfo();
  }, []);

  const getUserInfo = async (isRefresh = false) => {
    if (!isRefresh) showLoader();
    try {
      const response = await getProfile.getUserProfile();
      setChefProfile(response);
    } catch (error) {
      console.error('Error fetching user info:', error);
    } finally {
      if (!isRefresh) hideLoader();
      if (isRefresh) setIsRefreshing(false);
    }
  };

  const logout = async () => {
    await authService.logout(dispatch);
  };


  const logoutAction = async () => {
    showAlert({
      title: 'Confirm',
      message: 'Are you sure you want to logout?',
      type: 'confirm',
      confirmText: 'Yes',
      cancelText: 'No',
      onConfirm: () => logout(),
    })
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    getUserInfo(true);
  }

  return (
    <ScrollView style={globalStyles.container}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          colors={[GlobalColors.colors.secondaryColor]}
          tintColor={GlobalColors.colors.secondaryColor}
        />
      }
    >
      {/* Header */}
      <ChefProfileHeader image={chefProfile?.image} name={`${chefProfile?.firstname} ${chefProfile?.lastname}`} email={chefProfile?.emailaddress} />


      {/* My Activity Section */}
      <Text variant='body' style={[globalStyles.mLeft20, globalStyles.padding]}>My Activity</Text>
      <View style={styles.cards}>
        <MenuItem icon="bell" label="View Notifications" onPress={() => { }} />
        <MenuItem icon="file-document-outline" label="View Menu" onPress={() => { }} />
        <MenuItem icon="bookmark-outline" label="View Subscriptions" onPress={() => { }} />
      </View>

      {/* Other Information Section */}
      <Text variant='body' style={styles.sectionTitle}>Other Information</Text>
      <View style={styles.cards}>
        <MenuItem icon="help-circle-outline" label="Help" onPress={() => { }} />
        <MenuItem icon="logout" label="Log out" onPress={logoutAction} />
        <MenuItem icon="lock-outline" label="Privacy Policy" onPress={() => { }} />
      </View>
    </ScrollView>
  );
};

// Reusable Menu Item Component
const MenuItem = ({
  icon,
  label,
  onPress,
}: {
  icon: string;
  label: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <MaterialCommunityIcons name={icon} size={22} color={GlobalColors.colors.primaryBlack} />
    <Text variant='caption' style={[globalStyles.mLeft20, globalStyles.mTop5]}>{label}</Text>
    <Feather name="chevron-right" size={20} color={GlobalColors.colors.secondaryBlack} style={{ marginLeft: 'auto' }} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  cards: {
    backgroundColor: '#f9f9f9',
    marginHorizontal: 20,
    borderRadius: 12,
    paddingVertical: 8,
    elevation: 2,
  },
  sectionTitle: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
});

export default ChefProfileScreen;
