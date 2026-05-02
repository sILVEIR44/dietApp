import { TouchableOpacityProps, TouchableOpacity,StyleSheet, Text } from "react-native";
import { theme } from "@/theme/index";
import Dot from '@/assets/dot.svg'

type Props = TouchableOpacityProps & {
    title: string;
    onPress?: () => void;
}

export function NovaRefeicao({title, onPress, ...rest}: Props) {
    return(
        <TouchableOpacity style={styles.refeicao} {...rest}><Text style={styles.refeicaoTxt}>{title}</Text></TouchableOpacity>
    )
}

export function Sim({title, ...rest}: Props) {
    return(
        <TouchableOpacity style={styles.sim} {...rest}><Dot/><Text style={styles.simTxt}>{title}</Text></TouchableOpacity>
    )
}

export function Nao({title, ...rest}: Props) {
    return(
        <TouchableOpacity style={styles.nao} {...rest}><Dot/><Text style={styles.naoTxt}>{title}</Text></TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    refeicao: {
        width: "90%",
        height: 50,
        backgroundColor: theme.colors.gray1,
        borderRadius: 15,
        marginTop: 10,
        alignItems: 'center',
        justifyContent: 'center'
    },
    refeicaoTxt: {
        color: theme.colors.white
    },
    nao: {

    },
    naoTxt: {

    },
    sim: {

    },
    simTxt: {

    },
})