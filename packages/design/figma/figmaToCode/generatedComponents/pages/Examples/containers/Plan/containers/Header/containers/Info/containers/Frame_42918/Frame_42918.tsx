import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame_42918() {
  return (
    <Wrapper>
      <_99Text />
      <Line_3763 />
      <IntroText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_42918'
      sx={{
        display: 'grid',
        width: '198.69px',
        height: '52px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '13.859153747558594px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const _99Text = () => {
  return (
    <UsewebText
      text={`$19.99`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 38.112674713134766,
        fontFamily: 'Poppins',
        lineHeight: '51.971824645996094px',
        textAlign: 'left',
      }}
    />
  )
}

const Line_3763 = () => {
  return (
    <UsewebBox
      data-id='Line_3763'
      sx={{
        width: '0px',
        height: '13.86px',
        borderWidth: '0.8661971092224121px',
        borderStyle: 'solid',
        borderColor: 'rgba(60, 67, 83, 1)',
      }}
    ></UsewebBox>
  )
}
const IntroText = () => {
  return (
    <UsewebText
      text={`Month`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        borderWidth: '0px',
        borderStyle: 'solid',
        borderColor: 'rgba(172, 180, 195, 1)',
        fontWeight: 400,
        fontSize: 13.859153747558594,
        fontFamily: 'Poppins',
        lineHeight: '24.253520965576172px',
        textAlign: 'left',
      }}
    />
  )
}
