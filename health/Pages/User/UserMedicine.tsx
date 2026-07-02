import React from "react";
import { StyleSheet, Text, View } from "react-native";
const UserMedicine = () =>{
    return(
        <View style={style.mainpage}>
            <Text>Doktorun İstediği İlaçlar</Text>
            <View style={style.MedicineContainer}>
                <Text>Vermidon</Text>
                <Text>Günde 3 defa 1'er tablet</Text>
            </View>
        </View>
    )
}
const style = StyleSheet.create({
    mainpage:{
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        gap: 20,
        alignItems: 'center',
        marginTop: 30
    },
    MedicineContainer:{
        width: '70%',
        flexDirection:'row',
        justifyContent:'space-between'
    }
});
export default UserMedicine