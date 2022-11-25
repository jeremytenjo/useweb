import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function Frame2050() {
  return (
    <Wrapper>
      <Rectangle705 />
      <GrowText />
      <LearnHowToAdvertiseAText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame2050'
      sx={{
        display: 'grid',
        width: '347.93px',
        height: '440.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '27px',
        paddingBottom: '27px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle705 = () => {
  return (
    <Box
      data-id='Rectangle705'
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
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1670198400&Signature=P0AzG93VJHNenLy07MzlxlLoREZJZpGqy~av90Rhngf8NNNVItv2c8YU3HYLXm07UxpAmHL-9jw3AafUE9aZp8daNhchkwzulMxibt~F8qjc319zkykNfEsDp0k7KVxjw6R3uW5m0Wrn2H92qdBRvtmwk9wWo4MXiD0I8sAtm4pTNwlY2ZcX2mtGVzj3BKiZuagY1-0l7XECI0uDNRPMPHDKdr88E176Aqu8FfJk1V4h0EqyBLERmDv81No5a6OMeVq055QVzguMyeLmlqydMYuN7YFLOdNPmy1LaprEROky62SQOCes9Qmmr6jnuQGlhv~4e9kYJJWDbqgVl6f~6A__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle705'
        unoptimized
      />
    </Box>
  )
}

const GrowText = () => {
  return (
    <UsewebText
      text={'Grow'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={'Learn how to advertise and market your game to get players!'}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
