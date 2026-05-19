import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { View, Text, Image, Animated, ImageBackground, StyleSheet, Platform } from 'react-native';
import { Button } from 'react-native-paper';
import { globalStyles, imagesBucket } from '../../Resources';
import { AppEnvironment } from '../../constants';
import { useNavigation } from '@react-navigation/native';

const CustomSplashScreen = () => {
    const navigation = useNavigation();
    const isUserLoggedIn = useSelector((state: any) => state.userInfo.isUserLoggedIn); // Get login status from Redux


    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current; // Initial scale is slightly reduced
    const fadeAnim2 = useRef(new Animated.Value(0)).current;
    const fadeAnim3 = useRef(new Animated.Value(0)).current;
    const fadeAnim4 = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(100)).current; // Button starts off-screen

    const getStarted = () => {

    };

    useEffect(() => {
        Animated.stagger(300, [
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(fadeAnim2, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim3, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.parallel([
                Animated.timing(fadeAnim4, {
                    toValue: 1,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.spring(slideAnim, {
                    toValue: 0,
                    friction: 5,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();

        // Automatically navigate after a delay
        const timeout = setTimeout(getStarted, 5000);

        // Clean up the timeout if the component unmounts
        return () => clearTimeout(timeout);
    }, [fadeAnim, scaleAnim, fadeAnim2, fadeAnim3, fadeAnim4, slideAnim]);

    return (
        <View style={globalStyles.introBg}>
            <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
                <Image
                    source={imagesBucket.logo}
                    style={styles.logoImage}
                />
            </Animated.View>
        </View>
        // </ImageBackground>
    );
}


const styles = StyleSheet.create({
    logoImage: {
        width: 500,
        height: 500,
        resizeMode: Platform.OS === 'ios' ? "contain" : "center",
        textAlign: 'center'
    },
});

export default CustomSplashScreen;
