import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Blackversionsplitbrick1Default() {
  return (
    <Wrapper>
      <Blackversionsplitbrick1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blackversionsplitbrick1Default'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}

const Blackversionsplitbrick1 = () => {
  return (
    <Box
      data-id='Blackversionsplitbrick1'
      sx={{
        '& img': { width: '479px', height: '428px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/ce04/4bb1/002b8a20a73c8fa50222b2288cc2f686?Expires=1669593600&Signature=EwIttQyJPODMcHGI3fQgBoE2dqiefmnU8bTzNw1FmqhHewsELjHKd1yPcW4TCmRBRFTxmTADfzIOHLKoTCNhFkR7pAul5sNk9TY2p~Ooh0~DzTuPKJ4~wUf5YmQ2HTQ5dydnVcily1zLKWls-eWX-JSYIetxTEn5haQuF3g9ekRpu4iUhGXb25wXbdIIaeeZALUxzrjZ7dWpVeRjxsNtmGlL2it1HTiTSyS7RLSQdGpG~6OQZIiOMUjevod3Hql-1LJJS9jr3Jtms9-hE2Xipz9P2V46juOW8ViFJ7jfcFHokDrg8mwxx~XY7Zt2DCe4SuzyrlcuJhXvHqRL5c7Enw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={479}
        height={428}
        alt='Blackversionsplitbrick1'
        unoptimized
      />
    </Box>
  )
}
