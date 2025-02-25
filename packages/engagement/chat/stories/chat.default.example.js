import React, { useState } from 'react'

import Chat from '../'

import dataInit from './chat.default.mockData'

const CurrentUserComp = ({ message }) => {
  return <p>{message}</p>
}
const OtherUserComp = ({ message }) => {
  return <p>{message}</p>
}
const LoadingComponent = () => {
  return <p>Loading....</p>
}

const Example = () => {
  const [data, setData] = useState(dataInit)

  const addMessage = (message) => {
    const newData = data.slice()
    const newMessage = {
      id: Math.random(),
      userId: '1',
      message,
    }

    newData.push(newMessage)
    setData(newData)
  }

  const addOtherPersonMessage = () => {
    const newData = data.slice()
    const newMessage = {
      id: Math.random(),
      userId: '2',
      message: 'Hello thewrwe',
    }

    newData.push(newMessage)
    setData(newData)
  }

  return (
    <div>
      <h5>Add Other user message</h5>
      <button onClick={addOtherPersonMessage}>Add other user Message</button>
      <h5>Component</h5>
      <Chat
        messagesData={data}
        senderIds={['1']}
        CurrentUserComp={CurrentUserComp}
        OtherUserComp={OtherUserComp}
        onReachedTop={() => {
          return console.log('reachedTop')
        }}
        previousMessageData={[]}
        LoadingComp={LoadingComponent}
        onSubmit={addMessage}
      />
    </div>
  )
}

export default Example
