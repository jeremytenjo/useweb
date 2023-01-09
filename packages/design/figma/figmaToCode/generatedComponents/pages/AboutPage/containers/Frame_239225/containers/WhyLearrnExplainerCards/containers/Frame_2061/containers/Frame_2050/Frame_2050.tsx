import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export type Frame_2050Props = any

export default function Frame_2050() {
  return (
    <Wrapper>
      <Rectangle_705 />
      <GrowText />
      <LearnHowToAdvertiseAText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2050'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '347.93px',
        height: '440.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '27px',
        paddingBottom: '27px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Rectangle_705 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_705'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1674432000&Signature=jXq3q0BK~LaxUaNtCnljdwK9e1a3vFSmjdpHtlqzL8fbcBR65hS0TTGk6ectU7IbebfZqfzBBobLNZswGgAx0ezzn5hxzC6JFRv-f8jlVeOvqLX4Q8vkVzXf9noauczpp3ujquTu57uVch9O5rvUrlJzMNe585G6dOxbl72udqDuaUw0nYKYxRjFbzNuIjgMNIpk-kxBjxAq~PftOVTp~ImhO00TZjmS0RXfEuM-iIgEpWo0cTlcah0y90Bvnpq7vic~ssz8ZfIjxLhEH4nZMRaWZfzWs4bBz3qxRw7hzu-QXD-oNISTUE7ZWvixL23E0S4pcTPwf5QJ4l3izHGPPw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_705'
        unoptimized
      />
    </UsewebBox>
  )
}

const GrowText = () => {
  return (
    <UsewebText
      text={`Grow`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={`Learn how to advertise and market your game to get players!`}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
