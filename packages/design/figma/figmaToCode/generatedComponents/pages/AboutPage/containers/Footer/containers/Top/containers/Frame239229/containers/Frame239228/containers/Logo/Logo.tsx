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
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1670198400&Signature=HGbAlGRVEK1IybKAah5Ojhwds166NQiDfvKoYDA364CC-YFgrRkYWTdXmMuat9Jvay5rwmVbDK54jwewQQK815erLiZy3ClrHD2Qn8~pdDjiuK72oPADA68VLpXsuCwytDNM5lwg0y6vwIZ-fVFVV6ZeS-Ls0Y29jOGaAglQwafPRgUJ4omvzTv7jhiTeMxppVdP3qMXm5CFnSGOBGrGIVNiWDXCKPFQl~waag-2EWqKe-uzhmDypspc-Jniyp8irGFBAneJJicx6erVlXmvsKf3vmj-Wvkh~DJoHTWd8InGorLljBY5jXbvZSX4krRLPmOwFzmwhDiy677UtJ8-AQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={202}
        height={48}
        alt='Splitbrickacademynew2'
        unoptimized
      />
    </Box>
  )
}
