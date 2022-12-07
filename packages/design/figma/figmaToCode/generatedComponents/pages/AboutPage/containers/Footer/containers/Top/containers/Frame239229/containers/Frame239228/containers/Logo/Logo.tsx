import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '202px',
        height: '48px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Splitbrickacademynew2 = () => {
  return (
    <Box
      data-id='Splitbrickacademynew2'
      sx={{
        '& img': { width: '202px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1671408000&Signature=FfyQktNSDoQy0obRNdnPDmrKwHWVVz2WjnM50uFjTh1PndH4VFNQ0n5n95xwdt2akFypZ7dsofoeoZ5e7ffo-~IZ4UrWcty207ku8NT~oIepGeTgwvseVwR4vgGX~B~PUFxPGrT6eAKDYr4VEtasssF-9-GCikrp3fvhIJmuJR5fK7cBV6qq4HFbEM~1TaKzw6IeqAUecIF7ZbHrnmi-J7vgoJI77jElJ0d~ybidAK-53IIVCLN9re5C6czWq6bHkwODXuG~R8unEdtPH-KT2dklh1cs9nIbw3suypCh3UxZTcWZwzMqLk0vAFz87vz-~gQ2lkfioq0xHxRlAU~I~Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={202}
        height={48}
        alt='Splitbrickacademynew2'
        unoptimized
      />
    </Box>
  )
}
