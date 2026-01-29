import Logo from "@/app/component/Logo";
import { colors } from "@/themes/colors";
import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Welcome() {
    const { width } = useWindowDimensions()
    const btnWidth = Math.min(width * 0.4, 240)
    const paddingContainer = Math.min(width * 1,25)
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={[styles.container, {padding: paddingContainer}]}>
                <Logo />
                <View style={styles.bottomContainer}>
                    <Text style={styles.labelHeader}>Get Started</Text>
                    <Text style={styles.description}>Publish Your {'\n'}Passion in Own Way {'\n'}It's Free</Text>
                    <View style={styles.actionContainer}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.registerBtn, styles.btn, { width: btnWidth },
                                pressed ? styles.regBtnPressed : ''
                            ]}>
                            <Text style={[styles.regTxt, styles.btnText]}>Register</Text>
                        </Pressable>
                        <Pressable style={({ pressed }) => [
                            styles.loginBtn, styles.btn, { width: btnWidth },
                            pressed ? styles.logBtnPressed : ''
                        ]}>
                            <Text style={[styles.btnText]}>Login</Text>
                        </Pressable>
                    </View>
                    <View style={styles.continue}>
                        <View style={styles.icon}>
                            <Feather name="phone" size={20} color="black" />
                        </View>
                        <View style={styles.txtContainer}>
                            <Text style={styles.continueTxt}>Continue with</Text>
                            <Pressable>
                               {({pressed}) => (
                                 <Text style={[
                                    styles.continueTxt, {fontWeight: '600'},
                                    pressed ? styles.pressedPhone : ''
                                 ]}>Phone No.</Text>
                               )}
                            </Pressable>
                        </View>

                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    container: {
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    bottomContainer: {
        gap: 25
    },
    labelHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.lightGray
    },
    description: {
        fontSize: 35,
        fontWeight: 'bold'
    },
    actionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    btn: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
    },
    btnText: {
        textAlign: 'center',
        fontSize: 16
    },
    registerBtn: {
        backgroundColor: colors.mintGreen,
    },
    regTxt: {
        color: colors.mainWhite
    },
    loginBtn: {
        borderColor: colors.mainBlack,
        borderWidth: 1,
    },
    regBtnPressed: {
        backgroundColor: colors.darkMintGreen
    },
    logBtnPressed: {
        backgroundColor: colors.dirtyWhite
    },
    continue: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10
    },
    icon: {
        borderColor: colors.mainBlack,
        borderWidth: 1,
        borderRadius: 25,
        padding: 5
    },
    txtContainer: {
        flexDirection: 'row',
        gap: 5
    },
    continueTxt: {
        fontSize: 18,
    },
    pressedPhone: {
        color: colors.lightGray,
        textDecorationLine: 'underline'
    }
})