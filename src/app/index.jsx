import { useContext } from "react";
import { Text } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import { screenStyles } from "../components/screenStyles";
import { SessionContext } from "../data/SessionContext";

export default function WelcomeScreen() {
    const { setSession } = useContext(SessionContext);

    function openLogin() {
        setSession("login");
    }

    return (
        <AppScreen centered>
            <Text accessibilityRole="header" style={screenStyles.heading}>FindIt</Text>
            <Text style={screenStyles.subtitle}>Campus Lost &amp; Found for Haigazian University</Text>
            <Text style={[screenStyles.body, { marginBottom: 16 }]}>
                Lost something on campus? Browse reports or post an item you lost or found.
            </Text>
            <AppButton text="Get Started" onPress={openLogin} />
        </AppScreen>
    );
}
