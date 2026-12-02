import { apiUrl } from './../config'

const signin = async (user) => {
  try {
    let response = await fetch(apiUrl('/auth/signin/'), {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(user)
    })
    return await response.json()
  } catch(err) {
    console.log(err)
    return { error: 'Unable to reach the server. Please try again.' }
  }
}

const signout = async () => {
  try {
    let response = await fetch(apiUrl('/auth/signout/'), {
      method: 'GET',
      credentials: 'include'
    })
    return await response.json()
  } catch(err) {
    console.log(err)
  }
}

export {
  signin,
  signout
}
