import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Input, Button, Text } from '../../components';
import { useNavigation } from '@react-navigation/native';
import { authenticationStyles, globalStyles, imagesBucket } from '../../Resources';
import { useDispatch } from 'react-redux';
import { setIsUserLoggedIn, setIsUserLoginType } from '../../redux/slice/AuthSlice';
import { useLoader } from '../../utils/common/LoaderContext';
import { isEmpty } from '../../utils/validators';
import { useToast } from 'react-native-toast-notifications';
import { showToast } from '../../utils/common/ToastUtil';
import { GlobalColors } from '../../styles/Colors';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { authService } from '../../services/providers/AuthService';

const SignInScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigation:any = useNavigation();
  const dispatch = useDispatch();
  const toast = useToast();
  const { showLoader, hideLoader } = useLoader();

  const handleLogin = async () => {
    showLoader();

    try {
      if (isEmpty(username)) throw new Error('Please Enter Phone Number');
      if (isEmpty(password)) throw new Error('Please Enter Password');
      if (username.length !== 10 || !/^\d+$/.test(username)) throw new Error('Please Enter Valid Phone Number');
      if (password.length < 4) throw new Error('Password must be at least 4 characters');

      const response = await authService.userLogin(username, password);
      console.log('responseresponse',response);

      if (response && response.token) {
        // Dispatch Redux login states for normal user (loginType = 1)
        dispatch(setIsUserLoggedIn(true));
        dispatch(setIsUserLoginType(1));
        
      } else {
        showToast('default', toast, response?.message || 'Login failed');
      }
    } catch (error: any) {
      showToast('default', toast, error?.message || 'Login failed');
    } finally {
      hideLoader();
    }
  };

  const openRegister = () => {
    navigation.navigate('SignUp');
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: '#fff' }}
      contentContainerStyle={authenticationStyles.container}
      enableOnAndroid
      extraScrollHeight={Platform.OS === 'ios' ? 40 : 100}
      keyboardShouldPersistTaps="handled"
    >
      <View style={globalStyles.logoContainer}>
        <Image source={imagesBucket.logo} style={globalStyles.logoImage} />
      </View>

      <View style={globalStyles.mBottom10}>
        <Text variant="heading" weight="bold">
          Sign in
        </Text>
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text variant="caption">If you don't have an account register</Text>
        <TouchableOpacity onPress={openRegister}>
          <Text variant="caption">
            You can <Text style={authenticationStyles.link}>Register here !</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <Input
        label="Enter your Phone Number"
        placeholder="Phone number"
        value={username}
        onChangeText={setUsername}
        keyboardType="phone-pad"
      />

      <Input
        label="Enter your Password"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}
        showPasswordToggle
        onTogglePassword={() => setShowPassword(prev => !prev)}
      />

      <View style={authenticationStyles.forgotWrapper}>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text variant="caption" color={GlobalColors.colors.primaryColor}>
            Forgot Password
          </Text>
        </TouchableOpacity>
      </View>

      <Button label="Sign in" onPress={handleLogin} />

      <View style={authenticationStyles.centerWrapper}>
        <Text variant="caption">Are you a Chef? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('ChefSignIn')}>
          <Text variant="caption" style={authenticationStyles.link}>
            Sign In Here
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
};

export default SignInScreen;
