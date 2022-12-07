import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './containers/Info/Info'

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
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1671408000&Signature=VhesbhtQYJudDZJZFntuLc69fQX~g6zbHT2PZjtMUKEO-qbZRdXkyDZld3Ve2aWKJoMVU3JtgPCPxNWlizzHLgeU4~fuMZRtG4pOdntaG9-7pdaetOiV4HuTnIaQ~Ccf5vgFIx9cRIALtvyqGrHzyUy1njx1EEeiE1Zwtsfoh3AsHvP4uSk00OUbe2Lcf60fjCNbN8~eD4hiaQtzKQJE~PaO4tsMo89dQvXeZp9GSJ8CMNgMH5rUnODqkEZfdgHSGywPehFgVBIgGnk6fSz5-XpHAa0xxobq2M~z4WWoaBOSQg3Ch2C0jE3e4HB4zySUzCi6c1kISK0LLDzvjQFhqA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
