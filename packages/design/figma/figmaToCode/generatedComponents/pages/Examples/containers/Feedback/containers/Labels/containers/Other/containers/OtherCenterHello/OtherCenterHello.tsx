import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconOtherIcon from '../../../../../../../../../../icons/IconOther/IconOther'

export type OtherCenterHelloProps = any

export default function OtherCenterHello() {
  return (
    <Wrapper>
      <IconOtherIcon
        sx={{ width: '35px', height: '7px', color: 'rgba(45, 55, 72, 1)' }}
        viewBox='0 0 35 7'
      />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='OtherCenterHello'
      sx={{
        display: 'grid',
        alignContent: 'space-between',
        width: '36px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'space-between',
        justifyItems: 'center',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={`Other`}
      sx={{
        color: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        lineHeight: '14px',
        textAlign: 'center',
      }}
    />
  )
}
