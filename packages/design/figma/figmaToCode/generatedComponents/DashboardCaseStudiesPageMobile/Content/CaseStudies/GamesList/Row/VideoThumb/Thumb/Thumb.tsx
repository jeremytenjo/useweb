import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Title from './Title/Title'

export default function Thumb() {
  return (
    <Wrapper>
      <Background />
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Thumb'
      sx={{
        display: 'grid',
        width: '154.28px',
        height: '187px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Background = () => {
  return (
    <Box
      data-id='Background'
      sx={{
        '& img': {
          width: '153.95px',
          height: '185.79px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
          borderRadius: '10px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/bf28/7da3/8fd4cdcc3783a784262c58561c7b6ab6?Expires=1669593600&Signature=PlxGqbVvQLUROyv~0qEGAI-bmTq1SDauDAnY45jRZNat6YyX5oTP~8pg7n98RCSDMgG1vR3LJex0twQu4lJRz260Io0aZK5P8Yq1ppK-T1eF468HUBylG9ec1B2FwOFbNn2RNP~UqTHsd0B0hTCTloEjIp4tPaQiW5vUxYon5yvWPCqkUn4Ue-2HaHDXOiVWPhU8uEMzd2b~2fjLOlWx28GfFPXxz8cF6N42rTaDkzcKnqwy~iY0H-KOcEWQqRctGObPfuTJVjgW~32NBqnGGkFmyd2KC1N6vSKPR0OmuEeJLLfxMMNRNFXN6nolJqBbEO994h7IzPL5As1caXIBGw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={153.95}
        height={185.79}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
