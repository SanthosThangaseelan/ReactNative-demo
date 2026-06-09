import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
    return (
        <SafeAreaView className="flex-1 bg-slate-200">
            <View className="items-center">
                <Text className="text-blue-800 text-xl m-1">HomeScreen</Text>
            </View>
        </SafeAreaView>
    );
}