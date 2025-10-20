import type { ForgotPasswordData, LoginData, ResetPasswordData, SignupData } from '../types/apiTypes'
import request from './mainApi'



// Login
export const login = async (data: LoginData) => {
  console.log('Login attempt:', { email: data.email })
  
  try {
    const response = await request('/auth/login', {
      method: 'POST',
      body: data,
    })
    console.log('Login successful:', response)
    return response
  } catch (error) {
    console.error('Login failed:', error)
    throw error
  }
}

// Signup
export const signup = async (data: SignupData) => {
  console.log('Signup attempt:', { 
    name: data.name, 
    email: data.email, 
    role: data.role, 
  })
  
  try {
    const response = await request('/auth/signup', {
      method: 'POST',
      body: data,
    })
    console.log('Signup successful:', response)
    return response
  } catch (error) {
    console.error('Signup failed:', error)
    throw error
  }
}

// Forgot Password (verify code)
export const forgotPassword = async (data: ForgotPasswordData) => {
  console.log('Forgot password verification:', { 
    email: data.email,
    code: data.code, 
  })
  
  try {
    const response = await request('/auth/forgot-password', {
      method: 'POST',
      body: data,
    })
    console.log('Code verified successfully:', response)
    return response
  } catch (error) {
    console.error('Code verification failed:', error)
    throw error
  }
}

// Reset Password
export const resetPassword = async (data: ResetPasswordData) => {
  console.log('Reset password attempt')
  
  try {
    const response = await request('/auth/reset-password', {
      method: 'POST',
      body: data,
    })
    console.log('Password reset successful:', response)
    return response
  } catch (error) {
    console.error('Password reset failed:', error)
    throw error
  }
}

// Logout
export const logout = async () => {
  console.log('Logout attempt')
  
  try {
    const response = await request('/auth/logout', {
      method: 'POST',
      body: {},
    })
    console.log('Logout successful:', response)
    return response
  } catch (error) {
    console.error('Logout failed:', error)
    throw error
  }
}