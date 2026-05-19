import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './../components';
import Feather from 'react-native-vector-icons/Feather';
import { imagesBucket } from '../Resources';
import { GlobalColors } from '../styles/Colors';

const ChefProfileHeader = ({ image, name, email }: any) => {
    return (
        <View style={styles.headerContainer}>
            <View style={styles.headerBg} />
            <View style={styles.profileWrapper}>
                <Image
                    source={
                        image
                            ? { uri: `${image}` }
                            : imagesBucket.avatar
                    }
                    style={styles.avatar}
                />
                <View style={styles.userInfo}>
                    <Text variant="body">{name ? name : ''}</Text>
                    <Text variant="link">{email ? email : ''}</Text>
                </View>
                <TouchableOpacity>
                    <Feather name="edit-2" size={20} color={GlobalColors.colors.secondaryColor} />
                </TouchableOpacity>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    headerContainer: {
        paddingBottom: 20,
    },
    headerBg: {
        height: 100,
        backgroundColor: '#90e0ef',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    profileWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -40,
        marginHorizontal: 20,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 16,
    },
    userInfo: {
        flex: 1,
    },
});


export default ChefProfileHeader