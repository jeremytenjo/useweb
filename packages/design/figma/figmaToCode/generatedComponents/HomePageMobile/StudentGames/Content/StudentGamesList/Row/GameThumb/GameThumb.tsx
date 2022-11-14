import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './Info/Info'

export default function GameThumb() {
  return (
    <Wrapper>
      <Rectangle704 />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameThumb'
      sx={{
        display: 'grid',
        width: '125px',
        height: '185px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle704 = () => {
  return (
    <Box
      data-id='Rectangle704'
      sx={{
        '& img': {
          width: '125px',
          height: '125px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '4px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6849/bd22/99ac8a91880543da40436ab4db25ee15?Expires=1669593600&Signature=TA9UNVTXwb4JoKygsNf-DlKvcUXt6MXTRXVBSggCiB9yHlwKYe9KLnI9A3fy55q7Te6DLi~4r20HwPMLkNZafYrLgFBAwj8m0AdHMIMNukNHYMR4Qa9B74wnGxX3T17b7VThzI4iBbJk~7~zgg9eYqoNosx3hnik52D73MWWeCcc3wKY5Db9ZrklUZJFMbiz2HfJM-TRxk6sYa6WKjwPaMejFcDK71QdJ~Gd7ewQUMsZfcP3AiKOGtB1hfgQ1B0GEQFCsJK36fWZZSkFRvFZsqXpNuxobiDm-Z2KBYhV-HECKRLurEvEF-sPXy3z5r5Ipk6~BGCDKB~QnY3-1tkBMw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={125}
        height={125}
        alt='Rectangle704'
        unoptimized
      />
    </Box>
  )
}
