import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './Button/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <Button />
      <Ellipse25 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '200px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse25 = () => {
  return (
    <Box
      data-id='Ellipse25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1668988800&Signature=Q4Fr137s3xhcRZmeP1w-q-hVi3HpFFlvPEw1Tf7rO~GRzl-RAfVHmtAu4QCGZuoCTwDgQgxz358jMCzwOZESWx5CsmBOT7GvFozb0AOLzjlIxVfPbA42Ysat1F40MrgzteaKdRIvcw9w6SXege11BfDv-WlEYd5nHUMgTNKC~-WXNeBVdCkaLvTIrKYItoKz2h5n1uKeE-biv-m3ZZL0OJKtynjrgVxI1xbxW~M-KjjHFcDe5fIMqMRoJ5GWkbeYPU2fLoMCx4XtfEMzQ5HjtnbTggmrKnYjsSMCEXK3QiV73ZnvUcewvIV0VoZh8OdfGAzrGt0B6GvZlU1W-~~l5w__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={50}
        height={50}
        alt='Ellipse25'
        unoptimized
      />
    </Box>
  )
}
