import { Image, StyleSheet, View } from "react-native";
import icon from '@/assets/dailydiet.png';
import avatar from '@/assets/avatarIcon.png';


export function Home() {


    return (
        <View>
            <View style={styles.header}>
                <Image source={icon}/>
                <Image source={avatar}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {

    },
})