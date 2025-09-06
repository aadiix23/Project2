import { Linking, StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import { Image } from 'react-native'

export default function BlogCrads() {
    function openWebsite(websiteLink:string){
        Linking.openURL(websiteLink)
    }
  return (
    <View style={styles.body}>
      <Text style={styles.Heading}>Blog Crads</Text>
      <View style={[styles.card,styles.ElevatedCards]}>
        <View style={styles.headingContainer}>
            <Text style={styles.headingText}>Hi There Is Info About GT65</Text>
        </View>
        <Image
        source={{
        uri: 'https://images.pexels.com/photos/13397143/pexels-photo-13397143.jpeg'
        }}
        style={styles.cardImage}
        />
        <View style={styles.cardBody}>
            <Text style={styles.cardText}>The Nissan GT-R R35 is a powerful, all-wheel-drive supercar, known for its 3.8L twin-turbo V6 engine, dual-clutch transmission, and a 2+2 seating configuration</Text>
        </View>
        <View style={styles.FooterContainer}>
          <TouchableOpacity onPress={()=>openWebsite('https://en.wikipedia.org/wiki/Nissan_GT-R')}> 
            <Text style={styles.socialLinks}>Read More</Text> 
          </TouchableOpacity>
            
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    Heading:{
      fontSize:35,
      marginBottom:15,
      marginLeft:20,
      fontWeight:500,
    },
    card:{
      backgroundColor:"#adb5bd",
      marginLeft:10,
      marginRight:10,
      borderRadius:4,
      display:'flex',
      height:490,
      justifyContent:'center',
      alignContent:"center",
    },
    ElevatedCards:{
      elevation:3,
      shadowOffset:{
        height:1,
        width:1,
      }
    },
    headingContainer:{
    },
    headingText: {
      fontSize: 20,
      marginTop:8,
       marginLeft:20,
       textAlign:'center',
    },
    cardImage:{
        height:250,
        marginLeft:20,
        marginRight:20,
        borderRadius:18,
        marginTop:10,
    },
    cardBody:{
     marginLeft:20,
        marginRight:20,
        marginTop:10,
        
    },
    FooterContainer:{
      backgroundColor:"#F2385A",
    
     padding:4,
     marginLeft:140,
     marginTop:10,
     borderRadius:5,
     marginRight:140,
    },
    socialLinks:{
      textAlign:'center',
      fontSize:20,
      color:"#ffff"
    } ,
    body:{
      
    },
    cardText:{
      fontSize:20,
    },
})