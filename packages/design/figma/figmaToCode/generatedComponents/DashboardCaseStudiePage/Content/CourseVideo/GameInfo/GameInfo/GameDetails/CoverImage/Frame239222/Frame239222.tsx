import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Frame239221 from './Frame239221/Frame239221'

export default function Frame239222() {
  return (
    <Wrapper>
      <Background />
      <Frame239221 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239222'
      sx={{
        display: 'grid',
        width: '161.97px',
        height: '300.23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8px',
        justifyContent: 'center',
        alignContent: 'start',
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
          width: '161.97px',
          height: '267.23px',
          borderRadius: '7.549295902252197px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/ea79/b93a/471cfa9c4201adedd1ea033ee39f32e0?Expires=1669593600&Signature=U3KoIC6E-H0utJ19ucHjP0wGvOQscU369kbjJrAlLv5euz~Z772zZ8j-sK88KM9YFhK2rEFASVeijBrL9Km~mhro~poxbXyuXK3YN-pfDyyxJ~9qNjUxJ4nZ8l5PGfe4pIcuDko~4RM2vm1cmcU6vclSnED66SjuF9uNGZIXudcc0RdL6JRQ7EK90r2nfjldAAJwOQS-p~QeC13Isxd7ZGHvRPXF5bB4613NSRKoBvgUDQf6wOl031fCcWYgOszzFbu1pFfFxMVCkzGFqACOOIEoPe5nnVKua~EhdvqZDqaodVugSOhO5tbLSGyG~~RDOs13HPp1luW6W4PLx2wM5Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={161.97}
        height={267.23}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
