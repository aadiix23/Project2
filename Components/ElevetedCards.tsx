import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'

export default function ElevetedCards() {
  return (
    <View>
      <Text style={styles.headig}>Eleveted Cards</Text>
      <ScrollView horizontal={true}>
        <View style={[styles.card, styles.cardone]}>
            <Text>Scroll</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Around</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Me</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Sir</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Please</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Master</Text>
        </View>
         <View style={[styles.card, styles.cardone]}>
            <Text>Master</Text>
        </View>

         <View style={[styles.card, styles.cardone]}>
            <Text>Master</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    headig:{
        fontSize:30,
        fontWeight:'bold',
        margin:10,
    },
     card:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        width:100,
        height:100,
        margin:4,
        borderRadius:3,
        elevation:0,

    },
    cardone:{
        backgroundColor:'#EF5354',
    },
})