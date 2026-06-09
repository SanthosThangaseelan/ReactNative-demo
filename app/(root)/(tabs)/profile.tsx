import { useAuth } from "@clerk/expo";
import { router, useRouter } from "expo-router";
import { cache } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
    const { signOut } = useAuth();
    const router = useRouter();
    const handleSignOut = async () => {
        try{
            await signOut();
            router.replace("/sign-in");
        }
        catch(error){
            console.error("Error Signing out : ", error);
        }
    }

    return (
        <SafeAreaView className="flex-1 bg-slate-200">
            <View className="items-center">
                <Text>Profile</Text>
            </View>
            <View>
                <TouchableOpacity className="bg-red-600 rounded-sm p-2 m-2" onPress={handleSignOut}>
                    <Text className="text-white text-center">Sign Out</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}