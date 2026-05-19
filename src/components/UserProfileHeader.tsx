/*  UserProfileHeader.tsx  */

import React, { useState } from 'react';
import {
    View,
    Image,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Keyboard,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import { imagesBucket } from '../Resources';
import { Text } from '../components';
import { styles } from '../screens/user/styles/commonUserStyles';


/* ─────────── Header ─────────── */
const UserProfileHeader: React.FC = () => {
    const navigation: any = useNavigation();
    const [zipCode, setZipCode] = useState('');

    const handleSearch = () => {
        Keyboard.dismiss();
        if (zipCode.length >= 4) {
            console.log('Search ZIP:', zipCode);
        }
    };

    return (
        <View>
            {/* header */}
            <View style={styles.commonHeaderWrapper}>
                {/* top bar: avatar | location | bell */}
                <View style={styles.headerBar}>
                    {/* left */}
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                        <Image source={imagesBucket.logo} style={styles.avatar} />
                    </TouchableOpacity>

                    {/* center (location info) */}
                    <View style={styles.locationCenter}>
                        <Text style={styles.locationLabel}>Deliver to</Text>
                        <Text style={styles.locationText}>Hyderabad, 500081</Text>
                    </View>

                    {/* right */}
                    <TouchableOpacity
                        style={styles.bellWrap}
                        onPress={() => navigation.navigate('NotificationScreen')}
                    >
                        <Feather name="bell" size={22} color="#000" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default UserProfileHeader;
