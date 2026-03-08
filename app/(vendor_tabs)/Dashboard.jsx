import {StyleSheet, Text, View} from 'react-native'
const Dashboard = () => {
    return (
        <View style={styles.container}>
            <Text>Dashboard</Text>
        </View>
    )
}

export default Dashboard

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
})