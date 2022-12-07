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
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1671408000&Signature=AaLrHTOfiEwwW-Xl9nukAwwycHWSDZOoGyFqHLsVsB3JuXbJs0GSsZFJi7D5EbGURm6Xh13xVH35RTYKFPLM6dxcfy2FnDGNGwjWrDHdLakwZR6kFFmTxbdgneohgH7x~CnObGPqjGp8uCYaAw8B4ziGqUqcMIZ~4TJDyJ-gtraohh-klt0l6qt9sfJev5xTZ8p8BWlbn1IL4MiG5g2a1Q-MeldQl84f-RviOBxPI1bB3l9z2HuIbCrTCoVcJFEGb1qFQZdE2mzc961YDQv8ChCe~H1bmD6khO8LF1BtEs1Fpj6KwRLl7inEF871o3Hz9XI1OwWaAp0Y-PfhPNfMvw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
