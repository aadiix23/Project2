import { Text, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Flatcards from './Components/Flatcards'
import ElevetedCards from './Components/ElevetedCards'
import FancyCards from './Components/FancyCards'
import BlogCrads from './Components/BlogCrads'

const App = () => {
  return (
    <SafeAreaView>
      <ScrollView>
      <Flatcards/>
      <ElevetedCards/>
      <FancyCards/>
       <FancyCards/>
       <BlogCrads/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default App