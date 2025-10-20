export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface AuthResponse {
  token: string
  user: {
    id: string
    name: string
    email: string
    role: 'Seller' | 'Buyer'
  }
}

export type LoginResponse = AuthResponse

export type SignupResponse = AuthResponse

export interface ForgotPasswordResponse {
  success: boolean
  message: string
}

export interface ResetPasswordResponse {
  success: boolean
  message: string
}

export interface ApiError {
  message: string
  code?: string
  status?: number
}


export interface LoginData {
  email: string
  password: string
}

export interface SignupData {
  name: string
  email: string
  password: string
  role: 'Seller' | 'Buyer'
}

export interface ForgotPasswordData {
  email: string
  code: string
}

export interface ResetPasswordData {
  password: string
  confirmPassword: string
}