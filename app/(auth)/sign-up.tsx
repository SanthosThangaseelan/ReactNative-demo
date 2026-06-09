import { useAuth, useSignUp } from "@clerk/expo";
import { router } from "expo-router";
import { navigate } from "expo-router/build/global-state/routing";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ActivityIndicator } from "react-native";

export default function SignUp() {
    const { isSignedIn } = useAuth();
    const { signUp, errors, fetchStatus } = useSignUp();

    // Form state
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [code, setCode] = useState("");
    const [pendingVerification, setPendingVerification] = useState(false);

    const isLoaded = fetchStatus === "fetching";

    if (signUp.status === "complete" || isSignedIn)
        return null;
    const onVerifyPress = async () => {
        await signUp.verifications.verifyEmailCode({
            code,
        })

        if (signUp.status === "complete") {
            await signUp.finalize({
                navigate: ({ decorateUrl }) => {
                    const url = decorateUrl("/");
                    router.replace(url as any)
                }
            });
        }
    }

    const onSignUpPress = async () => {
        const { error } = await signUp.password({
            emailAddress: email,
            password,
            firstName,
            lastName
        });
        console.log("Error:", error);
        console.log("Status:", signUp.status);

        if (error) {
            alert(error.message);
            return;
        }
        if (!error)
            await signUp.verifications.sendEmailCode();
        setPendingVerification(true);
    }

    if (pendingVerification) {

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
                    Verify your Account
                </Text>

                <Text className="text-gray-500 text-center mb-8">
                    We sent a code to {email}
                </Text>


                <TextInput
                    placeholder="Enter verification code"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    value={code}
                    onChangeText={setCode}
                    className="border border-gray-300 rounded-xl px-4 py-4 mb-4 bg-gray-50"
                />

                {errors?.fields?.code && (
                    <Text className="text-red-600 mb-4">
                        {errors.fields.code.message}
                    </Text>
                )}

                <TouchableOpacity
                    disabled={isLoaded}
                    className="bg-blue-500 rounded-xl py-4 mb-2 items-center"
                    onPress={onVerifyPress}
                >
                    <Text className="text-white text-lg font-semibold">
                        Verify
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="py-4"
                    onPress={() => signUp.verifications.sendEmailCode()}
                >
                    <Text className="text-blue-800 text-base underline">
                        Resend Code
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }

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
                Create Account
            </Text>

            <Text className="text-gray-500 text-center mb-8">
                Find your dream home with us.
            </Text>

            {/* First Name + Last Name */}
            <View className="flex-row gap-3 mb-4">
                <View className="flex-1">
                    <Text className="text-gray-700 mb-2">First Name</Text>
                    <TextInput
                        placeholder="First Name"
                        value={firstName}
                        onChangeText={setFirstName}
                        className="border border-gray-300 rounded-xl px-4 py-4 bg-gray-50"
                    />
                </View>

                <View className="flex-1">
                    <Text className="text-gray-700 mb-2">Last Name</Text>
                    <TextInput
                        placeholder="Last Name"
                        value={lastName}
                        onChangeText={setLastName}
                        className="border border-gray-300 rounded-xl px-4 py-4 bg-gray-50"
                    />
                </View>
            </View>

            {/* Email */}
            <View className="mb-4">
                <Text className="text-gray-700 mb-2">Email</Text>
                <TextInput
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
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

            {/* Sign Up Button */}
            <TouchableOpacity
                disabled={isLoaded}
                className="bg-blue-500 rounded-xl py-4 items-center"
                onPress={onSignUpPress}
            >
                {isLoaded ? (
                    <ActivityIndicator color="white" />
                ) : (
                    <Text className="text-white text-lg font-semibold">
                        Sign Up
                    </Text>
                )}
            </TouchableOpacity>

            {/* Sign In */}
            <View className="flex-row justify-center mt-6">
                <Text className="text-gray-500">
                    Already have an account?{" "}
                </Text>

                <TouchableOpacity onPress={() => navigate("/sign-in")} >
                    <Text className="text-blue-600 font-semibold">
                        Sign In
                    </Text>
                </TouchableOpacity>
            </View>

            <View nativeID="clerk-captcha" />
        </View>
    );
}