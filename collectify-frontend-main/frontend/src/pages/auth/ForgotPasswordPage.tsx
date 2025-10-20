import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LanguageSelector from '../../components/LanguageSelector'
import { validateCode, validateEmail } from '../../utils/validation'
import { forgotPassword } from '../../api/authApi'
import Alert from '../../components/Alert/Alert'

const ForgotPasswordPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    code: '',
  })
  const [errors, setErrors] = useState({
    email: '',
    code: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const emailError = validateEmail(formData.email, t)
    const codeError = validateCode(formData.code, t)

    if (emailError || codeError) {
      setErrors({
        email: emailError,
        code: codeError,
      })
      return
    }

    setIsLoading(true)
    
    try {
      await forgotPassword({
        email: formData.email,
        code: formData.code,
      })
      
      setAlert({ message: t('alerts.forgotPasswordSuccess'), type: 'success' })
      
      // auto redirect to new password page after successful validation
      setTimeout(() => {
        navigate('/new-password')
      }, 1000)
    } catch (error) {
      console.error('Forgot password error:', error)
      setAlert({ message: t('alerts.forgotPasswordError'), type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    // limit code input to 6 digits
    if (name === 'code' && value.length > 6) {
      return
    }
    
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
              {t('forgot.title')}
            </h1>
          
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('forgot.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('forgot.emailPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('forgot.code')}
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder={t('forgot.codePlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.code ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  maxLength={6}
                  pattern="\d{6}"
                  required
                />
                {errors.code && (
                  <p className="text-red-500 text-sm mt-1">{errors.code}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Loading...' : t('forgot.submit')}
              </button>

              <div className="text-center mt-6">
                <Link to="/login" className="text-gray-600 hover:text-gray-900">
                  {t('forgot.loginLink')}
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
              src="/src/assets/images/resetImg.svg" 
              alt="Reset Password" 
              className="w-64 h-64 object-contain"
            />
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {t('forgot.heroTitle')}
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            {t('forgot.heroSubtitle')}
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

export default ForgotPasswordPage