import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { Input, Button, Text } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { globalStyles, imagesBucket } from '../../Resources';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { setIsUserLoggedIn } from '../../redux/slice/AuthSlice';
import { useLoader } from '../../utils/common/LoaderContext';
import { isEmpty } from '../../utils/validators';
import { useToast } from 'react-native-toast-notifications';
import { showToast } from '../../utils/common/ToastUtil';
import { GlobalColors } from '../../styles/Colors';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const ForgotPasswordScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const toast = useToast();
  const { showLoader, hideLoader } = useLoader();

  const sendOtp = () => {
    showLoader();

    if (isEmpty(username)) {
      showToast('default', toast, 'Please Enter Phone Number');
      hideLoader();
      return;
    }

    setTimeout(() => {
      hideLoader();
      successLogin();
    }, 2000);
  };

  const successLogin = async () => {
    // await AsyncStorage.setItem('myCooks_isUserLoggedIn', '1');
    // await AsyncStorage.setItem('myCooks_LoginType', '2');
    // dispatch(setIsUserLoggedIn(true));
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: '#fff' }}
      contentContainerStyle={styles.container}
      enableOnAndroid
      extraScrollHeight={Platform.OS === 'ios' ? 40 : 100}
      keyboardShouldPersistTaps="handled"
    >
      <View style={globalStyles.logoContainer}>
        <Image source={imagesBucket.logo} style={globalStyles.logoImage} />
      </View>

      <View style={globalStyles.mBottom10}>
        <Text variant="heading" weight="bold">Forget Password ?</Text>
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text variant="caption">Please Fill your Phone Number so that you can validate your phone number for resetting your password</Text>
      </View>
      <View style={globalStyles.mBottom20}>

        <Input
          label="Enter your Phone Number"
          placeholder="Phone number"
          value={username}
          onChangeText={setUsername}
          keyboardType="phone-pad"
        />
      </View>
      <View style={globalStyles.mBottom10}>
        <Button label="Send OTP" onPress={sendOtp} />
      </View>

      <TouchableOpacity
        style={styles.forgotWrapper}
        onPress={() => navigation.navigate('SignIn')}
      >
        <Text variant="caption" color={GlobalColors.colors.primaryColor}>
          Back to Sign In
        </Text>
      </TouchableOpacity>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#fff',
  },
  link: {
    color: '#00B2D9',
    fontWeight: '600',
  },
  forgotWrapper: {
    alignItems: 'flex-end',
    marginTop: 8,
    marginBottom: 24,
  },
});

export default ForgotPasswordScreen;
