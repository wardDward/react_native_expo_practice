import Logo from "@/app/component/Logo";
import { colors } from "@/themes/colors";
import React from "react";
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
    const [focusedInput, setFocusedInput] = React.useState<null | 'email' | 'password'>(null)
    const [email, onChangeEmail] = React.useState('')
    const [password, onChangePassword] = React.useState('')
    const { width } = useWindowDimensions();
    // use 90% of with but never go wider than 420px
    const containerWidth = Math.min(width * 0.9, 420);
    const alertMessage = (message: string) => {
        if (Platform.OS === 'android' || Platform.OS === 'ios') {
            Alert.alert('Alert', message)
        }
    }
    return (
        <SafeAreaView style={styles.root_container}>
            {/* header */}
            <Logo />
            <View style={{ width: containerWidth }}>
                {/* body */}
                <View style={styles.form_container}>
                    <View style={styles.form_group}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            onChangeText={onChangeEmail}
                            value={email}
                            style={[
                                styles.input,
                                focusedInput === 'email' && styles.inputFocused
                            ]}
                            onFocus={() => setFocusedInput('email')}
                            onBlur={() => setFocusedInput(null)}
                            placeholder="Enter email" />
                    </View>
                    <View style={styles.form_group}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            onChangeText={onChangePassword}
                            value={password}
                            onFocus={() => setFocusedInput('password')}
                            onBlur={() => setFocusedInput(null)}
                            style={[
                                styles.input,
                                 focusedInput === 'password' && styles.inputFocused
                            ]}
                            placeholder="Enter password" />
                    </View>
                    <TouchableOpacity style={styles.forgot_password}>
                        <Text style={styles.forgot_passwordTxt}>Forgot Password?</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.login_btn}>
                        <Text style={styles.login_txt}>Log In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root_container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    logo: {
        height: 50,
        width: 50
    },
    form_container: {
        marginVertical: 15,
        gap: 15
    },
    form_group: {
    },
    label: {
        color: colors.darkGray,
        fontSize: 16
    },
    input: {
        marginTop: 6,
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.lightGray,
        width: '100%'
    },
    inputFocused: {
        borderWidth: 2,
        borderColor: colors.mainBlack
    },
    forgot_password: {
        alignItems: 'flex-end'
    },
    forgot_passwordTxt: {
        color: colors.mainBlack
    },
    login_btn: {
        width: '100%',
        backgroundColor: 'transparent',
        paddingVertical: 10,
        borderRadius: 5,
        borderColor: colors.mainBlack,
        borderWidth: 1
    },
    login_txt: {
        color: colors.mainBlack,
        textAlign: 'center',
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 1
    },
})