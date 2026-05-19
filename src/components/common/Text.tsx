// src/components/Text.tsx
import React from 'react';
import { Text as RNText, StyleSheet, TextProps, TextStyle } from 'react-native';

type Variant = 'heading' | 'title' | 'subtitle' | 'body' | 'caption' | 'link' | 'small' | 'xSmall';
type Weight = 'regular' | 'medium' | 'bold' | 'semibold';

interface Props extends TextProps {
    children: React.ReactNode;
    variant?: Variant;
    weight?: Weight;
    color?: string;
    style?: any;
}

const Text = ({
    children,
    variant = 'body',
    weight = 'regular',
    color = '#000',
    style,
    ...rest
}: Props) => {
    return (
        <RNText
            style={[
                styles.base,
                variantStyles[variant],
                fontWeightStyles[weight],
                { color },
                style,
            ]}
            {...rest}
        >
            {children}
        </RNText>
    );
};

const styles = StyleSheet.create({
    base: {
        fontFamily: 'System',
    },
});

const variantStyles: Record<Variant, TextStyle> = {
    heading: {
        fontSize: 40,
        fontFamily: 'Poppins-Bold'
    }, title: {
        fontSize: 28,
        fontFamily: 'Poppins-Regular'
    },
    subtitle: {
        fontSize: 20,
        fontFamily: 'Poppins-Regular',
    },
    body: {
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
    },
    caption: {
        fontSize: 14,
        marginBottom:5,
        fontFamily: 'Poppins-Regular',
    },
    link: {
        fontSize: 13,
        color: '#00B2D9',
        fontFamily: 'Poppins-Regular',
    },
    small: {
        fontSize: 12,
        fontFamily: 'Poppins-Regular',
        marginBottom:4,
    },
    xSmall: {
        fontSize: 10,
        fontFamily: 'Poppins-Regular',
        marginBottom:4,
    },
};

const fontWeightStyles: Record<Weight, TextStyle> = {
    regular: {
        fontWeight: '400',
    },
    medium: {
        fontWeight: '500',
    },
    semibold: {
        fontWeight: '600',
    },
    bold: {
        fontWeight: '700',
    },
};

export default Text;
