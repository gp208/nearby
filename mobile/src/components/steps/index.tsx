import { Text, View } from 'react-native'
import { Step } from '../step'
import { s } from './styles'

export function Steps() {
  return (
    <View style={s.container}>
      <Text style={s.title}>Veja como funciona:</Text>
      <Step />
    </View>
  )
}