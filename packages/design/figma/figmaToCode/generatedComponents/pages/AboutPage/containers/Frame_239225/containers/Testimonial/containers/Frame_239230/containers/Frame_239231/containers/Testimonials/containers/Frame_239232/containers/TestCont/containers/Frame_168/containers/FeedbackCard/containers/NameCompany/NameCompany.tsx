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
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1672617600&Signature=p5Up9LLDeZsa9rzoCEgTy~033NFqjZZWvNhG7crVxQN~30B0h6nJJ1Q6Vy8P~4dSJhvKa1A4u~jYTuP54S1NRmuWHDzT0-SPiK4rhYvtm~~3fd7Rkuz~WuBaakH0ttavNwuh1urK9CPouRh67s2F9aOhSf6zf1kY51ft6M6k-FuNI-KVIzay4WPugxP8uYsuH6i-tvzJPFWTdJlOcHKCac9DUdM3CMPOB5He~A9Jkd3zxE4Yn3dXLUKbcipbnEWiqOGwC3Ce9qvMfI9DnUEXXiLoncRzzICFlnSA9cAh59kNEQHz4VIaMowAKz3MQ70A2lNLW9DCnjlce-e2nqGY1w__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
