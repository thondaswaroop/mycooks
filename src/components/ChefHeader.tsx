import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Touchable, TouchableOpacity } from 'react-native';
import { Text } from './../components';
import Icon from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { globalStyles, imagesBucket } from '../Resources';
import { GlobalColors } from '../styles/Colors';
import { useLocation } from '../context/LocationContext';
import { useNavigation } from '@react-navigation/native';
import { getProfile } from '../services/providers/AuthService';

const ChefHeader = () => {
    const { address } = useLocation();
    const navigation: any = useNavigation();
    const [chefProfile, setChefProfile] = useState<any>({});
    const [userImage, setUserImage] = useState<any>('');
    useEffect(() => {
        getUserInfo();
    }, []);


    const getUserInfo = async (isRefresh = false) => {
        const response = await getProfile.getUserProfile();
        setUserImage(response?.image);
        setChefProfile(response);
    };


    return (
        <View style={styles.headerContainer}>
            <View style={styles.row}>
                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                    <Image
                        source={
                            userImage
                                ? { uri: `${userImage}` }
                                : imagesBucket.logo
                        }
                        style={styles.avatar}
                    />
                </TouchableOpacity>
                <View style={styles.locationInfo}>
                    <Text variant='small'>Your Location</Text>
                    <View>
                        <Text variant='caption' weight='bold' style={globalStyles.textCenter}>{address ? address : ' Getting your location...'}</Text>
                    </View>
                </View>
                <TouchableOpacity style={{ borderRadius: '50%', borderWidth: 1, borderColor: '#ccc', padding: 3 }} onPress={() => navigation.navigate('NotificationScreen')}>
                    <Feather name="bell" size={24} color="#000" style={styles.bellIcon} />
                </TouchableOpacity>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    headerContainer: {
        backgroundColor: '#D4EDF8',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        padding: 20,
        elevation: 4,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    locationInfo: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        fontSize: 12,
        color: '#555',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    city: {
        marginLeft: 5,
        fontWeight: '600',
        color: '#222',
    },
    bellIcon: {
        padding: 4,
    },
});


export default ChefHeader