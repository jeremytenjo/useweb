import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Inputs() {
  return (
    <Wrapper>
      <Ellipse26 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Inputs'
      sx={{
        display: 'grid',
        width: '72.4px',
        height: '72.4px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse26 = () => {
  return (
    <Box
      data-id='Ellipse26'
      sx={{
        '& img': { width: '72.4px', height: '72.4px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/47fc/cda0/ce20a698638f3ebde9d0e43de6d169fa?Expires=1669593600&Signature=bngRPn1QQf6c5IFgpZwznb84d3HpBAKKOBqdJSgtlqF2TGzQvRxANYZnieVUeigqtWw8D8ERB3bAhVH7sTr0ZqK4FGcGtlITmfoPi7rwImttx8m-TroHLdNrCQOijWHbJBsYr~8GPE40rVE916PDYoyVWqxGO7TajlU39r0YCh~1SKkKDuiwqDU7NOuOe6fV~HUKA9QAcXDZzgoWesIv5JTDkJIeIy8lkwffRgVTE1gPmWwiXyjchnmCYwooJnNMb-RwCkdpDMW~1Ex8g1pmbaifNtjQXuB8Gla8xpwHdWGg3aAh~VGiDSNYcZpDCYn5YZRalS-GtcFFEtZJOL~SMQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={72.4}
        height={72.4}
        alt='Ellipse26'
        unoptimized
      />
    </Box>
  )
}
