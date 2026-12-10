import React from 'react'

export const ValidateData = (email, password) => {

const isvalidEmail = /\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/.test(email)
const isvalidPass = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/.test(password)
  
if (!isvalidEmail ) {
    return 'Email is not valid!'
}
if (!isvalidPass) {
    return 'Password is not valid!'
}

return null
}

