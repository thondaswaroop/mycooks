import { View, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialIcons'
import Text from './Text';
import { useNavigation } from '@react-navigation/native';
import { GlobalColors } from '../../styles/Colors';
import { Image } from 'react-native';
import { imagesBucket } from '../../Resources';

type Props = {
    title?: string;
    back?: boolean;
}

const CommonHeader = ({
    title = '',
    back = true
}) => {
    const navigation = useNavigation();
    const [userImage, setUserImage] = useState<any>('');

    return (
        <View style={styles.header}>
            {
                back ? (
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="arrow-back-ios" size={24} color={GlobalColors.colors.white} />
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity>
                        <Image
                        source={
                            userImage
                                ? { uri: `${userImage}` }
                                : imagesBucket.logo
                        }
                        style={styles.avatar}
                    />
                    </TouchableOpacity>
                )
            }

            <Text variant='subtitle' weight='bold' color={GlobalColors.colors.white}>{title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: GlobalColors.colors.primaryColor,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
});

export default CommonHeader
