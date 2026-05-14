import {Text, View} from "react-native";
import {Link} from "expo-router";


const SingIn=()=>{
    return(
        <View>
            <Text>Sign In</Text>
            <Link href="/(auth)/sign-up">Create Account</Link>
        </View>
    )
}

export default SingIn