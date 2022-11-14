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
        src='https://s3-alpha-sig.figma.com/img/f07c/11e6/16d58f1a703d0ef33bb3a7448c4c5b72?Expires=1669593600&Signature=UxdqKGV812BOJi~oHXbhdNE4FqfjWyUgJ-B8x~La4ciactmB~yUy7hzSaqlbhQkxkw8TP1Lr9jvTCRpbm9cim5M~Bm6nUxGgyHVNTLAVnoU5C6sG8AjnRAUBthYa~bx9DNNLuZho2r9NVviQ25TlNiJM2BDJT1nCUDqbzl8zhdxUMifcvGIm7lnHbQGUbvT2Rpobq2yavsjw~msgSi2ABlf91d9Qrjel1spTSOsSVSZ-2q64hkrg2gBvpUOuOMxT49PiRBbDH8C8oPXlg9vMpfy~GAwiu~GwAdP-v4-tmDmPqB~RAFuKkgGxhEBl82Z6NcxoubjUscIqwT4pVZp0OQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={153.95}
        height={185.79}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
