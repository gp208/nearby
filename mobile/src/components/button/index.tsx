import { Text, TextProps, TouchableOpacity, TouchableOpacityProps } from 'react-native'
import { s } from './styles'

function Button({children, style}: TouchableOpacityProps) {
  return <TouchableOpacity style={[s.container, style]} activeOpacity={0.8}>{children}</TouchableOpacity>
}

function Title({children}: TextProps) {
  return <Text style={s.title}>{children}</Text>
}

Button.Title = Title

export { Button }