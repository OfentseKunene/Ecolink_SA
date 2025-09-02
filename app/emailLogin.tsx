import React from 'react'

const SendEmailButton = () => {
  const handleClick = async () => {
    try {
      const response = await fetch('/send-order-summary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'abc123', // Replace with actual user ID
          userEmail: 'user@example.com',
        }),
      })

      const result = await response.json()
      if (result.success) {
        alert('Email sent successfully!')
      } else {
        alert('Failed to send email: ' + result.error)
      }
    } catch (err) {
      console.error(err)
      alert('Something went wrong.')
    }
  }

  return <button onClick={handleClick}>Send Order Summary</button>
}

export default SendEmailButton
