import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Navigation from './containers/Navigation/Navigation'

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Inner'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '120px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '120px',
      }}
    >
      {children}
    </Box>
  )
}

const Logo = () => {
  return (
    <Box
      data-id='Logo'
      sx={{
        '& img': { width: '196px', height: '47px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1671408000&Signature=FfyQktNSDoQy0obRNdnPDmrKwHWVVz2WjnM50uFjTh1PndH4VFNQ0n5n95xwdt2akFypZ7dsofoeoZ5e7ffo-~IZ4UrWcty207ku8NT~oIepGeTgwvseVwR4vgGX~B~PUFxPGrT6eAKDYr4VEtasssF-9-GCikrp3fvhIJmuJR5fK7cBV6qq4HFbEM~1TaKzw6IeqAUecIF7ZbHrnmi-J7vgoJI77jElJ0d~ybidAK-53IIVCLN9re5C6czWq6bHkwODXuG~R8unEdtPH-KT2dklh1cs9nIbw3suypCh3UxZTcWZwzMqLk0vAFz87vz-~gQ2lkfioq0xHxRlAU~I~Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={196}
        height={47}
        alt='Logo'
        unoptimized
      />
    </Box>
  )
}
