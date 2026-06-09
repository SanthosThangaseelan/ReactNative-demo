import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
    return (
        <SafeAreaView className="flex-1 bg-slate-200">
            <View className="items-center">
                <Text>Search</Text>
            </View>
        </SafeAreaView>
    )
}