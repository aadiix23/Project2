import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ElevetedCards from './ElevetedCards'

export default function FancyCards() {
  return (
    <View>
      <Text style={styles.heading}>Trending Places</Text>
      <View style={[styles.card,styles.ElevatedCards]}>
        <Image source={{ uri: 'https://images.bhaskarassets.com/thumb/2048x0/web2images/web-frontend/3D-Ram-Mandir/new-main-bg-v1-desktop-hi.jpg' }} style={styles.cardImage} />
        <View style={styles.cardsbody}>
            <Text style={styles.cardsTitle}>Ram Mandir</Text>
             <Text style={styles.cardsLable}>Ayodhya</Text>
              <Text style={styles.cardsDescription}>The Ram Mandir also known as Shri Ramlalla Mandir, is a partially constructed Hindu temple complex in Ayodhya, Uttar Pradesh, India.Many Hindus believe that it is located at the site of Ram Janmabhoomi, the mythical birthplace of Rama, The temple was inaugurated on 22 January 2024 after a prana pratishtha (consecration) ceremony.</Text>
              <Text style={styles.cardsFooter}>Ayodhya (UttarPradesh) 2 Hours Away</Text>
        </View>
      </View>
    </View>
    
  )
}

const styles = StyleSheet.create({
     heading:{
        fontSize:30,
        margin:10,
        marginLeft:20,
    },
   card:{
     height:500,
     width:350,
     marginVertical:4,
     marginHorizontal:19,
    borderRadius:20,
},
    ElevatedCards:{
    shadowOffset:{
      height:1,
      width:1,
    }
    },
    cardImage:{
        height:200,
        borderRadius:10,
        marginBottom:8,
    },
    cardsbody:{ 
      flex:1,
      flexGrow:1,
      padding:1,
    },
    cardsTitle:{ 
      fontSize:25,
      fontWeight:'300',
      marginBottom:5,
    },
    cardsLable:{
      fontSize:20,
      marginBottom:6,
    },
    cardsDescription:{
      fontSize:17,
      marginBottom:5,
    },
    cardsFooter:{},
})