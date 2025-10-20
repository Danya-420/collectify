import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LanguageSelector from '../../components/LanguageSelector'

import { validateEmail, validatePassword } from '../../utils/validation'
import { login } from '../../api/authApi'
import Alert from '../../components/Alert/Alert'

const LoginPage = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const emailError = validateEmail(formData.email, t)
    const passwordError = validatePassword(formData.password, t)

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError,
      })
      return
    }

    setIsLoading(true)
    
    try {
      await login({
        email: formData.email,
        password: formData.password,
      })
      setAlert({ message: t('alerts.loginSuccess'), type: 'success' })
      // TODO: Redirect to dashboard or home page after successful login
    } catch (error) {
      console.error('Login error:', error)
      setAlert({ message: t('alerts.loginError'), type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })

    // clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: '',
      })
    }
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#1a1a1a]">
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}
      {/* Form Section */}
      <div className="w-full md:w-1/2 bg-white flex flex-col p-8 min-h-screen">
        <Header />
        
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">
              {t('login.title')}
            </h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('login.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('login.emailPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('login.password')}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t('login.passwordPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Loading...' : t('login.submit')}
              </button>

              <div className="text-center mt-6">
                <Link to="/forgot-password" className="text-gray-600 hover:text-gray-900">
                  {t('login.forgotLink')}
                </Link>
              </div>

              <div className="text-center mt-6">
                <Link to="/signup" className="text-gray-600 hover:text-gray-900">
                  {t('login.dontHaveAccount')}
                </Link>
              </div>
            </form>
          </div>
        </div>

        <Footer 
          links={[
            { to: '/privacy', text: 'footer.privacy' },
            { to: '', text: 'footer.copyright' },
          ]}
          showLanguageSelector={false}
        />
      </div>

      {/* Image Section - Hidden on Mobile */}
      <div className="hidden md:flex md:w-1/2 bg-[#1a1a1a] items-center justify-center p-16 relative">
        <div className="text-center">
          <div className="mb-12 flex justify-center">
            <img 
              src="/src/assets/images/loginImg.svg" 
              alt="Login" 
              className="w-64 h-64 object-contain"
            />
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {t('login.heroTitle')}
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            {t('login.heroSubtitle')}
          </p>
        </div>
        
        {/* Language selector only visible on desktop */}
        <LanguageSelector />
      </div>
    
      {/* Mobile Footer - Outside main container */}
      <Footer 
        links={[]}
        showLanguageSelector={true}
      />
    </div>
  )
}

export default LoginPage