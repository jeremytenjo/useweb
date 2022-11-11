import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

export default function Group2049() {
  return (
    <Wrapper>
      <Rectangle706 />
      <CreateText />
      <Rectangle707 />
      <LearnHowToBuildAndCoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group2049'
      sx={{
        display: 'grid',
        width: '347.57px',
        height: '447.76px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle706 = () => {
  return (
    <Box
      data-id='Rectangle706'
      sx={{
        width: '346.57px',
        height: '447.76px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
      }}
    >
      Rectangle706
    </Box>
  )
}
const CreateText = () => {
  return (
    <UsewebText
      text={'Create'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        backgroundColor: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
      }}
    />
  )
}

const Rectangle707 = () => {
  return (
    <Box
      data-id='Rectangle707'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/ec60/7dec/74d9c75e16fd3c16cae344729472c266?Expires=1668988800&Signature=H0K4ZxRsvXInB~uUO4qKUH0jJLlPxfZ7DwR~jhm1q68HJ0oZ2ZKw4pYAlXH4m5aMcj0KL6zFI6ybhomIA8gwvOkUd16QqUYFN97P0RRg3gZE9xb2My2N3tdGZJ60EeyEdTYcN6VeTI73tpVOlM28i8bGZaqjGCOO8vZ7a80rGyRsuT3FjkdqDwd3CMX~loOZuz-VArnb3JzJ0eyDImiegdodVIgFJrOz~GOApfnHH-P9cf-0zYncERibj6RdLEg7UoknsVezxCgmNIKOqqca3~5tOALosLk-v-HLZY-YmR9RvRZ5xOQD3OYk0FcxOl2bHWDj1gUPhfgJ7mf16LtREA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle707'
        unoptimized
      />
    </Box>
  )
}

const LearnHowToBuildAndCoText = () => {
  return (
    <UsewebText
      text={'Learn how to build and code the game.'}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        backgroundColor: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
      }}
    />
  )
}
