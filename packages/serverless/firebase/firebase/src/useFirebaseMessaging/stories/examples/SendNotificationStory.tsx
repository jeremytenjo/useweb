import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@useweb/ui/Button'

import useFirebaseFunction from '../../../useFirebaseFunction/src'
import useToast from '../../../../../../../feedback/useToast'
import ErrorMessage from '../../../../../../../_ui/src/dataDisplay/ErrorMessage/src'

export default function SendNotificationStory({ fcmRegistrationToken }) {
  const toast = useToast()
  const sendPushNotification = useFirebaseFunction({
    name: 'sendPushNotification',
    onResult: () => {
      toast.showToast({ message: 'Message sent!' })
    },
  })

  const send = () => {
    sendPushNotification.exec({
      data: fcmRegistrationToken,
    })
  }

  return (
    <div style={{ padding: 10 }}>
      <p>Sending notification to FCM token:</p>
      <br />
      <p>{fcmRegistrationToken}</p>
      <br />

      <Button name='Send notification' onClick={send}>
        {sendPushNotification.loading ? 'Sending...' : 'Send notification'}
      </Button>
      <br />

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {sendPushNotification.error && (
            <ErrorMessage
              error={sendPushNotification.error}
              message={sendPushNotification.error}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
