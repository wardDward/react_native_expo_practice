import Logo from "@/app/component/Logo";
import { colors } from "@/themes/colors";
import React from "react";
import { Alert, Platform, Pressable, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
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
                        <TextInput onChangeText={onChangeEmail} value={email} style={styles.input} placeholder="Enter email" />
                    </View>
                    <View style={styles.form_group}>
                        <Text style={styles.label}>Password</Text>
                        <TextInput onChangeText={onChangePassword} value={password} style={styles.input} placeholder="Enter password" />
                    </View>
                    <Pressable
                        onPress={() => alertMessage('sign in')}
                        style={({ pressed }) => [
                            styles.login_btn,
                            pressed ? styles.login_btn_pressed : ''
                        ]}
                    >
                        <Text style={styles.login_txt}>Log In</Text>
                    </Pressable>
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
    login_btn: {
        width: '100%',
        backgroundColor: colors.mintGreen,
        paddingVertical: 10,
        borderRadius: 5
    },
    login_txt: {
        color: colors.mainWhite,
        textAlign: 'center',
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 1
    },
    login_btn_pressed: {
        backgroundColor: colors.darkMintGreen,
    }

})