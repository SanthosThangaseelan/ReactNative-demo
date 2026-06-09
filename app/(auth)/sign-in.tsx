import { useAuth, useSignIn } from "@clerk/expo";
import { router } from "expo-router";
import { navigate } from "expo-router/build/global-state/routing";
import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ActivityIndicator
} from "react-native";

export default function SignIn() {
    const { isSignedIn } = useAuth();
    const { signIn, errors, fetchStatus } = useSignIn();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isLoaded = fetchStatus === "fetching";

    if (signIn.status === "complete" || isSignedIn)
        return null;

    const onSignInPress = async () => {
        const { error } = await signIn.password({
            identifier: email,
            password,
        });

        console.log("Error:", error);
        console.log("Status:", signIn.status);

        if (error) {
            alert(error.message);
            return;
        }

        if (signIn.status === "complete") {
            await signIn.finalize({
                navigate: ({ decorateUrl }) => {
                    const url = decorateUrl("/");
                    router.replace(url as any);
                },
            });
        }
    };

    return (
        <View className="flex-1 bg-white px-6 justify-center">
            {/* Logo */}
            <View className="items-center mb-10">
                <Image
                    source={require("../../assets/images/react-logo.png")}
                    className="w-24 h-24"
                    resizeMode="contain"
                />
            </View>

            {/* Title */}
            <Text className="text-3xl text-center font-bold text-gray-900 mb-2">
                Welcome Back
            </Text>

            <Text className="text-gray-500 text-center mb-8">
                Sign in to continue.
            </Text>

            {/* Email */}
            <View className="mb-4">
                <Text className="text-gray-700 mb-2">Email</Text>
                <TextInput
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    className="border border-gray-300 rounded-xl px-4 py-4 bg-gray-50"
                />
            </View>

            {/* Password */}
            <View className="mb-6">
                <Text className="text-gray-700 mb-2">Password</Text>
                <TextInput
                    placeholder="Enter your password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    className="border border-gray-300 rounded-xl px-4 py-4 bg-gray-50"
                />
            </View>

            {errors?.fields?.identifier && (
                <Text className="text-red-600 mb-4">
                    {errors.fields.identifier.message}
                </Text>
            )}

            {/* Sign In Button */}
            <TouchableOpacity
                disabled={isLoaded}
                className="bg-blue-500 rounded-xl py-4 items-center"
                onPress={onSignInPress}
            >
                {isLoaded ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text className="text-white text-lg font-semibold">
                        Sign In
                    </Text>
                )}
            </TouchableOpacity>

            {/* Sign Up */}
            <View className="flex-row justify-center mt-6">
                <Text className="text-gray-500">
                    Don't have an account?{" "}
                </Text>

                <TouchableOpacity onPress={() => navigate("/sign-up")}>
                    <Text className="text-blue-600 font-semibold">
                        Sign Up
                    </Text>
                </TouchableOpacity>
            </View>

            <View nativeID="clerk-captcha" />
        </View>
    );
}