
import React from 'react';
import { Text, View, Alert } from 'react-native';
import { globalStyles } from '../Resources';
import { AppEnvironment } from '../constants';


interface Props {
    text: string;
    limit: number;
}

const loggerService = (type: any, message: any, message1: any, message2: any = '') => {
    if (AppEnvironment.devEnviornment) {
        if (type == 'error') {
            return console.error(message, message1, message2);
        } else {
            return console.log(message, message1, message2);
        }
    }
}

const TruncatedText: React.FC<Props> = ({ text, limit }) => {
    const displayText = text.length > limit ? `${text.slice(0, limit)}...` : text;
    return (
        <View>
            <Text style={globalStyles.categoryDescription}>{displayText}</Text>
        </View>
    );
};

// helper: handle local and remote paths
const resolveImage = (img: any) => {
    if (typeof img === 'string') {
        return { uri: img }; // remote URL
    }
    return img; // already a local require or imported object
};

export { TruncatedText, loggerService, resolveImage }

