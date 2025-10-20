import type { TFunction } from 'i18next'

export const validateName = (name: string, t: TFunction): string => {
  if (name.length < 2) {
    return t('validation.nameMinLength')
  }
  if (!/^[A-ZА-ЯІЇЄ]/.test(name)) {
    return t('validation.nameCapital')
  }
  return ''
}

export const validateEmail = (email: string, t: TFunction): string => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return t('validation.emailInvalid')
  }
  return ''
}

export const validatePassword = (password: string, t: TFunction): string => {
  if (password.length < 6) {
    return t('validation.passwordMinLength')
  }
  if (!/[A-Z]/.test(password)) {
    return t('validation.passwordCapital')
  }
  if (!/\d/.test(password)) {
    return t('validation.passwordDigit')
  }
  return ''
}

export const validateCode = (code: string, t: TFunction): string => {
  if (!/^\d{6}$/.test(code)) {
    return t('validation.codeInvalid')
  }
  return ''
}

export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
  t: TFunction,
): string => {
  if (password !== confirmPassword) {
    return t('validation.passwordMismatch')
  }
  return ''
}