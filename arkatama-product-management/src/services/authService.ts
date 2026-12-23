import api from './api'

export const loginUser = async (
  username: string,
  password: string
) => {
  const response = await api.post('/auth/login', {
    username,
    password,
    expiresInMins: 60,
  })

  localStorage.setItem('token', response.data.accessToken)
  localStorage.setItem('user', JSON.stringify(response.data))

  return response.data
}

export const logoutUser = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}