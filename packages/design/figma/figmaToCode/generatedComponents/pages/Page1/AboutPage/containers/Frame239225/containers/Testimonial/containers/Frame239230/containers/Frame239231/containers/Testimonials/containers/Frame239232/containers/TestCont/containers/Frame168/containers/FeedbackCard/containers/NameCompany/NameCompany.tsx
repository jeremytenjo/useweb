import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './containers/NameCompany/NameCompany'

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '100%',
        height: '80px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Image = () => {
  return (
    <Box
      data-id='Image'
      sx={{
        '& img': {
          width: '80px',
          height: '80px',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderWidth: '3px',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1669593600&Signature=XC8l79DSFj5xu-XJ1UkpAnu02HWu4p3qy7drFP5HvRXxJAq~ADNIDlyPTnyn729THr6O-fzm~Fyax-gGm~rE5kVn-T71JdCM~XWF6J2PvFk4MOUjMKnjNZZARiOzFd8f8~dQHod8w6tWmYqAdvlS~c38tYKVA-0h36AlM~chFNEh5P64IDjPtScm8Meeqp4WvMyIFRkm1EUH855ZxLb144iOFaLEXQABT3y3YYW7uEf75xYZxdOhf8o8a~76w10plL162qOJW4ilUZEmtE7GObVo-FpzI-yo8UCsN7TrNSaT8Fw2WRQHNc~JCh5-7rxfh9JbMpRhSjYzL4xNibnEow__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
