import React from 'react'
import Box from '@useweb/ui/Box'

export default function Innerimage() {
  return <Wrapper>innerimage</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Innerimage'
      sx={{
        width: '172.14px',
        height: '172.14px',
        backgroundImage:
          'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1668988800&Signature=FJZX1CtbNyF7Pcgc1~fV8CZl6VpnoeGtg5d5M1tUq7uzAr8ocenAVAmuhyU5uyX3QKvhaV0a4nbNeXT2W8LmhmtjV~B4MqU6Xy9e6Bbx8Ktre0uCGJSEh0MCXiJyiWJm24vBW0Pcg5lfi4CM5F5SktaKKgEfj9UbgIMmyz-aI5Bj9U-enMd2fZvoXBOM0SS-gA8oJuPhadpOHAPfVRxAzfaXxnEFkhLO~cOH9EgEzfRT-KQe6-~xdF3H8YMlylw~odbNpognCbnYWo-n6KMrYx7zZEY2A~AnWjivJDMEO1xaZJMVezZ1GtxFSRmucsHrbCJcSRL9wG9tePGexm2p1w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA")',
        borderRadius: '4.485788345336914px',
      }}
    >
      {children}
    </Box>
  )
}
