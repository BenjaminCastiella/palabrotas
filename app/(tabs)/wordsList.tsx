import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

export default function WordsList(){

    return (
        <View style={styles.view}>
            <Text>Palabrotas</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    view: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    btn: { 
        margin: 'auto',
        width: 200,
        alignItems: 'center',
        backgroundColor: '#00aacc',
        padding: 10,    
    }
})