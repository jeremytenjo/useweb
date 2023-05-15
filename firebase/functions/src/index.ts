import * as functions from 'firebase-functions'

// // Start writing Firebase Functions
// // https://firebase.google.com/docs/functions/typescript

export const helloWorld = functions
  .runWith({
    timeoutSeconds: 15,
    memory: '1GB',
  })
  .https.onRequest((req, res) => {
    const data = JSON.parse(req.body)

    res.json({
      hello: `hello my name is ${data.name}`,
    })
  })
