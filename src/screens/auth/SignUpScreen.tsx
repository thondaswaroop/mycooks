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
import { isEmpty, isValidEmail } from '../../utils/validators';
import { useToast } from 'react-native-toast-notifications';
import { showToast } from '../../utils/common/ToastUtil';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { authService } from '../../services/providers/AuthService';
import { USER_TYPES } from '../../constants';

const SignUpScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const toast = useToast();
  const { showLoader, hideLoader } = useLoader();

  const handleSignUp = () => {
    showLoader();

    // Validate inputs
    if (isEmpty(firstName)) {
      showToast('default', toast, 'Please Enter First Name');
      hideLoader();
      return;
    }
    if (isEmpty(lastName)) {
      showToast('default', toast, 'Please Enter Last Name');
      hideLoader();
      return;
    }
    if (isEmpty(phoneNumber)) {
      showToast('default', toast, 'Please Enter Phone Number');
      hideLoader();
      return;
    }
    if (phoneNumber.length < 10 || phoneNumber.length > 10 || !/^\d+$/.test(phoneNumber)) {
      showToast('default', toast, 'Please Enter Valid Phone Number');
      hideLoader();
      return;
    }
    if (isEmpty(email) || !isValidEmail(email)) {
      showToast('default', toast, 'Please Enter a Valid Email');
      hideLoader();
      return;
    }
    if (zipCode.length != 5) {
      showToast('default', toast, 'Zipcode must be at least 5 numbers');
      hideLoader();
      return;
    }
    if (isEmpty(password)) {
      showToast('default', toast, 'Please Enter Password');
      hideLoader();
      return;
    }
    if (password.length < 4) {
      showToast('default', toast, 'Password must be at least 4 characters');
      hideLoader();
      return;
    }
    if (password !== confirmPassword) {
      showToast('default', toast, 'Passwords do not match');
      hideLoader();
      return;
    }

    // Proceed with sign-up service call
    authService.userSignUp({
      firstName,
      lastName,
      phone: phoneNumber,
      emailaddress: email,
      street,
      city,
      role: USER_TYPES.USER,
      state,
      zipcode: zipCode,
      fullAddress,
      password,
      deviceToken:'fcm_{{$randomUUID}}'
    }).then((response: any) => {
      hideLoader();
      if (response) {
        successSignUp();
      } else {
        showToast('default', toast, response?.message || 'Sign Up failed');
      }
    }).catch((error: any) => {
      hideLoader();
      console.log('error', error);
      showToast('default', toast, error?.message || 'Sign Up failed');
    });
  };

  const successSignUp = async () => {
    dispatch(setIsUserLoggedIn(true));
    dispatch(setIsUserLoginType(1));
    navigation.navigate('Home'); // Or wherever you want to redirect
  };

  const openLogin = () => {
    navigation.navigate('SignIn'); // To login screen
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
        <Image source={imagesBucket.logo} style={[globalStyles.logoImage, { width: 100, height: 100 }]} />
      </View>

      <View style={[globalStyles.mBottom10]}>
        <Text variant="title" weight="bold" style={globalStyles.left}>Sign Up</Text>
      </View>

      <View style={{ marginBottom: 10 }}>
        <Text variant="caption">Already have an account? </Text>
        <TouchableOpacity onPress={openLogin}>
          <Text variant="caption">
            You can continue to <Text style={authenticationStyles.link}>Login here!</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <View style={globalStyles.mBottom20}>
        <View style={globalStyles.flex}>
          <Input
            label="Enter your First Name"
            placeholder="First Name"
            value={firstName}
            onChangeText={setFirstName}
          />

          <Input
            label="Enter your Last Name"
            placeholder="Last Name"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <Input
          label="Enter your Phone Number"
          placeholder="Phone Number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />

        <Input
          label="Enter your Email Address"
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Input
          label="Enter Street"
          placeholder="Street"
          value={street}
          onChangeText={setStreet}
        />

        <Input
          label="Enter City"
          placeholder="City"
          value={city}
          onChangeText={setCity}
        />

        <Input
          label="Enter State"
          placeholder="State"
          value={state}
          onChangeText={setState}
        />

        <Input
          label="Enter Zip Code"
          placeholder="Zip Code"
          value={zipCode}
          onChangeText={setZipCode}
          keyboardType="phone-pad"
        />

        <Input
          label="Enter Full Address"
          placeholder="Full Address"
          value={fullAddress}
          onChangeText={setFullAddress}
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

        <Input
          label="Confirm your Password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showPassword}
          showPasswordToggle
          onTogglePassword={() => setShowPassword(prev => !prev)}
        />
      </View>

      <View style={globalStyles.mBottom30}>
        <Button label="Sign Up" onPress={handleSignUp} />
      </View>
    </KeyboardAwareScrollView>
  );
};

export default SignUpScreen;
