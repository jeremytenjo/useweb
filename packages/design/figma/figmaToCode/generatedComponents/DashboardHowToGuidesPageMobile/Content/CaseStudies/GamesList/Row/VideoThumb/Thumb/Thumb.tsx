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
        src='https://s3-alpha-sig.figma.com/img/b97e/10f8/ae845743b3ae134255f54bd383c085b7?Expires=1669593600&Signature=POvnPCgriYsuqgG0LBM8xiDPztVBvbd-kW12BjtalMDLy~Vpp3Hq4yMpC0DOBJ4LzUgvky9EpuleifY3Um078yYhGhN~qxzKDbBOrCGBOJuN4qhVJbbxk4YCFqsz-UZZf0Mrn4d0Z65V6WJqxPH-qqAB01BTZnJqbXLGZFR5brNm54OS9fjjJbDOAqI8KCGXMbc757u2H~5fANo3Uj9UACbCcoYNnctbCLssSMYelqMLQbGJYiTWrPtJUGj4a4~WW8e4~ii6JTaaiwkRRd4dCQVoqrSAW4VmKfKlwttQwVBGtD~x0u-0zF47FmzeDwcl4eIHGMdaRsBRnogzqfZZcw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={153.95}
        height={185.79}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
