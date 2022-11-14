import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButton from './PlayButton/PlayButton'

export default function Video() {
  return (
    <Wrapper>
      <PlayButton />
      <Image />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Video'
      sx={{
        display: 'grid',
        width: '322px',
        height: '243px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
        '& img': { width: '322px', height: '252px', borderRadius: '8px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1669593600&Signature=QuxABAwyrvDJat8mYD6BAXutTntuizDjajg8-UxjoH2lWx4ynt4fZfZeitCmFeQP6G-f-kZHH6Gi34dgZ3XL7eOH8jkgKmZE9WCjqn3Xxpsj2I6Bs-4iF6I3DBzGEBaUvYggfiRPCvsxIU~0dwIsX~bzg9lp0hELSPHuHClju-O15fFL9hIvSzhqTsxIerdlo9lHnGXs~pzCUcvghvbf~g9~UYLKZv6kWjywcd0TeNumz1sx-mgAW0ky4ZkmJ0wFuPdkJZaEC4FWssUh9pPVpw~HOnyneTpkiMboMVfwjU5RX5Gkw-8Q5qhnq-m6Z3Uh~v2Nt4pNjrFi8H8bFO-scA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={322}
        height={252}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
