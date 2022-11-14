import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

export default function Frame239183() {
  return (
    <Wrapper>
      <HowToMarketAHorrorGaText />
      <Rectangle6806 />
      <StormTrooperAdventurText />
      <Rectangle732 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239183'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '283px',
        height: '163px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
      }}
    >
      {children}
    </Box>
  )
}

const HowToMarketAHorrorGaText = () => {
  return (
    <UsewebText
      text={'How To Market a Horror game'}
      sx={{
        fontWeight: 700,
        fontSize: 22.6663875579834,
        fontFamily: 'Poppins',
        lineHeight: '32.67748260498047px',
        textAlign: 'left',
      }}
    />
  )
}

const Rectangle6806 = () => {
  return (
    <Box
      data-id='Rectangle6806'
      sx={{
        width: '153px',
        height: '168px',
        position: 'absolute',
        left: '141px',
        top: '88.783203125px',
      }}
    >
      Rectangle6806
    </Box>
  )
}
const StormTrooperAdventurText = () => {
  return (
    <UsewebText
      text={
        'Storm Trooper Adventurer is a first-person shooter (FPS). The player controls Kyle Katarn from a first-person perspective.'
      }
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '20.455169677734375px',
        textAlign: 'left',
      }}
    />
  )
}

const Rectangle732 = () => {
  return (
    <Box
      data-id='Rectangle732'
      sx={{
        '& img': {
          width: '69px',
          height: '62px',
          position: 'absolute',
          left: '210px',
          top: '-11.216796875px',
          color: 'rgba(255, 255, 255, 1)',
          backgroundColor: 'rgba(255, 255, 255, 1)',
          borderRadius: '3.121453046798706px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/780c/25dd/c23f7c52249c714b2d767156cefeb49e?Expires=1669593600&Signature=FWZVmCDjz48BhBTbb8fclNXZgCgO1VS3faQXkIdRf1PC7xq0OQe1kVysVglU0ibNeUH7jJDjNPbSL2cJhccAGQWlBB3u2MsW-QrCS-2VfecfCeHwWTUHazdbdGMk1zyxoafsC2QiHnqPZv3Q82GfSDisRViNeIyvuO6PI53TIX7jttp9MiMlmQMMcNoNmAnXl176TMzxz4t8iUx0vlOF~G7h8Q0BJ4GFwbiExW0hj6PduuX1nW2pLjRA2p19ASelcN7qKMLe6dBgodoPOXcg3eq39MCZhuGVDOrv7l3a7Qj3Wa5lU5C6qAidlU8HghzPmqzaiLWCqK11tkudOG2WNQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={69}
        height={62}
        alt='Rectangle732'
        unoptimized
      />
    </Box>
  )
}
