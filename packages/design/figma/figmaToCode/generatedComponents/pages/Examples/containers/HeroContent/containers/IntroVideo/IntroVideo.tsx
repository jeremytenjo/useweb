import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

export type IntroVideoProps = any

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButtonVideoIcon
        sx={{
          width: '68px',
          height: '68px',
          position: 'absolute',
          left: '262px',
          top: '188px',
        }}
        viewBox='0 0 68 68'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        alignContent: 'start',
        position: 'relative',
        overflow: 'hidden',
        width: '592px',
        height: '444.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Videoplacholder = () => {
  return (
    <UsewebBox
      data-id='Videoplacholder'
      sx={{
        '& img': { width: '592px', height: '444.5px', borderRadius: '16px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1674432000&Signature=hwYgFmfS7OcDlOAgrlZ-hqR~VwZugqh8F5TaA2YJj~yMIEWBYSsSfHDgci~L5ReQqOA19gMgWft-ukxrH5yVN~ta4z1HqUlmuAdsA0xM6bGDlma-fWihvT7SuMz~13Y3qseOgWAqiQ78-woz7EzP08T6hs0ZnFmX6vKB5pSxhztnu78Y9U~IS4qJw-dJLvSD-ul3~8dH9flGNPjkCL80sy2iYDAQX-fNY7DBSL6fiNJmxeaRANGKLjUSd5Ehq5JQE5YPCOvRt9MzWCSZ6Y8LoSwBHaduJ1WS4SHjLYz3UWIQRY9C1AfCo1jJRwvJUhqxrA5QK2Mq8LJ4SCAYIGjfdg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </UsewebBox>
  )
}
