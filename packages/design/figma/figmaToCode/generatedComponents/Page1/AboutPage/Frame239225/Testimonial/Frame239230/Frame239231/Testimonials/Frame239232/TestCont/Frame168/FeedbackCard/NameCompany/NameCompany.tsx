import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './NameCompany/NameCompany'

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
        '& img': {
          width: '80px',
          height: '80px',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderWidth: '3px',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1668988800&Signature=JyTz5VoWDbhEVy0TdIIvBYARJ1BVRTpTrPh4cZj8yPrQvE9pXqS49~yIki5dRrW8gskRk9foXfjqlwPLP8cGkjs9DcxKzV42MqE1-MrT7aCOVzK69I5Z235yqG0YmhgitYBgO9KjeBHFX0~6LxJxbyQHYJfVXjapJBzv6dTz~Y7UDKOvM5CWio1GKVlx8zjc-fmo81s1StbKAFXm8TTAnFDtHIvlkHe8tY6puyUbeiwDAgEjBeKWdR4caOTRFFtslOmvqcqhr-hus2tZZRHiq8MidD-43Sj2NqvBuKGZXH3QCb33-jWFUY7WbX~7L77fyY9w-i8~nuybLuICFOPy3g__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
