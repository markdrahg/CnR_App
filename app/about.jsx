import {StyleSheet, Text, View} from 'react-native'
import {Link} from 'expo-router'
const About = () => {
    return (
        <View style={styles.container}>
            <Text>About</Text>
            <Link href="/">Back</Link>
        </View>
    )
}

export default About

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
})