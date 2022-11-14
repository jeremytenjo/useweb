import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Description() {
  return (
    <Wrapper>
      <NowLetSLearnWhyYouEnText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Description'
      sx={{
        display: 'grid',
        width: '361px',
        height: '935px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const NowLetSLearnWhyYouEnText = () => {
  return (
    <UsewebText
      text={
        'Now, lets learn why you enjoy playing Pizza Frenzy!1- While playing the game, we rewarded your brain with a ding sound effect and a burst of particles each time you correctly made a Pizza. We do this because your brain associates these sounds and bursts with positive things, making you want to keep making the pizza correctly.2- Every time you messed up, we wanted you to know by playing the err sound effect and pausing the game for 2 seconds. We do this to make you more addicted to the game because now you want to make sure you complete this next pizza.3- We added a timer on your screen while you were playing. We did this to increase your focus while playing the game because as you watched the timer count down, you knew you had to do good, or you would lose, which made you stressed.4- The game got more challenging. The longer you played, the more complex pizzas you had to make. Whenever you make a game, its super important that the game starts off being easy and straightforward, then the longer you play, the harder it should get. You want to make sure players arent being thrown into a super hard game instantly; otherwise, theyll immediately stop playing and think the game is too hard. Fortnite or Minecraft also do this in their games.'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
