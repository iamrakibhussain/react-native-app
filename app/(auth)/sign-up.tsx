import {Text, View} from "react-native";
import {Link} from "expo-router";

const SingUp=()=>{
    return(
        <View>
            <Text>Sign Up</Text>
            <Link href="/(auth)/sign-in">Sign In</Link>
        </View>
    )
}

export default SingUp