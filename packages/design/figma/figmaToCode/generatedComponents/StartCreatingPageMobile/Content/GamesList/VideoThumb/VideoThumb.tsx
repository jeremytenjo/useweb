import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Title from './Title/Title'

export default function VideoThumb() {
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
      data-id='VideoThumb'
      sx={{
        display: 'grid',
        width: '122.46px',
        height: '137.21px',
        borderRadius: '6.123076915740967px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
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
          width: '122.2px',
          height: '101.9px',
          borderRadius: '7.653846263885498px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/44d6/1e44/80b0c1b50e422c58473e9891428b4388?Expires=1669593600&Signature=fGYZuo6GEN8dP3tPuq1ebPWV8nljyO8VT-NvFWiTp5KtNtH3TFtgwNsLdrIbR~1jWVpKw6F~-DMO4~spQC6MRwumdt1DAJvakwnzR0ghOIyf6ReKmMLPZLKGfJz~BaA3oXNbjFQz54ol6JMGnNPw1ErT50LVjg3TCY6GzlxguTdYPd0lw-J3AkA61SRGIn61ZReR9KTz2TKVZK3cowjWVov9zahiY8Nzl6XR0Muq1WIocpDelENfp07iXmYencPka2wFScN2fJWcELSNTkT9L1~I9tsupF8rk5757iOTFKSi-57cAdHNfrPfpgDzW4rUSQdDaaGTGl8o0sxE5sApww__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={122.2}
        height={101.9}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
