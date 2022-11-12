import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './Info/Info'

export default function AboutHero() {
  return (
    <Wrapper>
      <Image />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AboutHero'
      sx={{
        display: 'grid',
        width: '1306px',
        height: '571px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '46px',
        justifyContent: 'center',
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
        '& img': { width: '740px', height: '571px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1668988800&Signature=I~JjkgyHR6Qhmd1x1iSiGfDvnh85djfMUfEka2j3Uhxu3oIsiZe4N564mSp8JFAH7ymvl8oLEWExgFSm9fn7o4iMi1EQt7wTf-Gd--HVE9AuHBUBxdGWftT3--engpY3RjDUKMLJLPPrY2JYn9FDN07QKtYFBtTm1Ml-UaUaaFre-EvZ~l~-irXaTF6wkmKORJ-H9mnLDVDyw6lVIxXwbukfmSYAAH8rYtjLkppEKB56ZbYeo1fk7SiRYsRTOjMJyftJrGou~6a~t07RoRXg5ldLD05Ue0g40KvFCMSJu2WfSlF4Wu~db6eNy6YynvnAgSoXN7aSFNfO2tk-QoclAQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
