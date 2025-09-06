import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function flatcards() {
  return (
    <View>
      <Text style={styles.headig}>Alok Verma</Text>
      <View style={styles.container}>
        <View style={[styles.card,styles.cardone]}>
            <Text>Red</Text>
        </View>
         <View style={[styles.card,styles.cardtwo]}>
            <Text>Blue</Text>
        </View>
         <View style={[styles.card,styles.cardthree]}>
            <Text>Green</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    headig:{
        fontSize:30,
        fontWeight:'bold',
        margin:10,
    },
    container:{
        flex:1,
        flexDirection:'row'

    },
    card:{
        flex:1,
        width:100,
        height:100,
        margin:8,
        alignItems:'center',
        justifyContent:'center',
        borderRadius:6

    },
    cardone:{
        backgroundColor:'#EF5354',
    },
    cardtwo:{
        backgroundColor:'#14D4FA'
    },
    cardthree:{
        backgroundColor:'#14FA51'
    },
})