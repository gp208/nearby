import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { router } from 'expo-router'
import { useRef } from 'react'
import { Text, useWindowDimensions } from 'react-native'
import { Place, PlaceProps } from '../place'
import { s } from './styles'

type Props = {
  data: PlaceProps[]
}

export function Places({data}: Props) {
  const dimensions = useWindowDimensions()
  const bottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = {min: dimensions.height - 128, max: 278}

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={[snapPoints.min, snapPoints.max]}
      handleIndicatorStyle={s.indicator}
      backgroundStyle={s.container}
      enableOverDrag={false}
    >
      <BottomSheetFlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({item}) => <Place data={item} onPress={() => router.navigate(`/market/${item.id}`)} />}
        contentContainerStyle={s.content}
        ListHeaderComponent={() => <Text style={s.title}>Explore locais perto de você</Text>}
        showsVerticalScrollIndicator={false}
      />
    </BottomSheet>
  )
}