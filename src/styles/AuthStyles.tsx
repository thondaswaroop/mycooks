import { StyleSheet } from 'react-native';
import { GlobalColors } from './Colors';

export const authenticationStyles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 40,
        backgroundColor: '#fff',
    },
    forgotWrapper: {
        alignItems: 'flex-end',
        marginTop: 12,
        marginBottom: 10,
    },
    centerWrapper: {
        flexDirection: 'row',         // Places items horizontally
        justifyContent: 'center',     // Centers items horizontally
        alignItems: 'center',         // Centers items vertically
        marginTop: 12,
        marginBottom: 24,
    },
    loginContainer: {
        flex: 1, // This makes the View take up the full screen
        justifyContent: 'center', // Center the content vertically
        alignItems: 'center', // Center the content horizontally
    },
    inputText: {
        marginBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    loginButton: {
        marginTop: 10,
        width: '100%',
        borderRadius: 0
    },
    logoContainer: {
        margin: 10,
        left: -40,
        width: '100%',
        paddingHorizontal: '30%'
    },
    logoImage: {
        width: 250,
        height: 100,
        textAlign: 'center'
    },
    link: {
        color: '#00B2D9',
        fontWeight: '600',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 20,
        paddingHorizontal: 10,
    }

});
