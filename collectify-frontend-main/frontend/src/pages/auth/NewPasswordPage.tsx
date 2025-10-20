import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LanguageSelector from '../../components/LanguageSelector'
import { validateConfirmPassword, validatePassword } from '../../utils/validation'
import { resetPassword } from '../../api/authApi'
import Alert from '../../components/Alert/Alert'

const NewPasswordPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({
    password: '',
    confirmPassword: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const passwordError = validatePassword(formData.password, t)
    const confirmPasswordError = validateConfirmPassword(formData.password, formData.confirmPassword, t)

    if (passwordError || confirmPasswordError) {
      setErrors({
        password: passwordError,
        confirmPassword: confirmPasswordError,
      })
      return
    }

    setIsLoading(true)
    
    try {
      await resetPassword({
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      })
      
      setAlert({ message: t('alerts.resetPasswordSuccess'), type: 'success' })
      
      // auto redirect to login after successful password reset
      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (error) {
      console.error('Reset password error:', error)
      setAlert({ message: t('alerts.resetPasswordError'), type: 'error' })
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
              {t('newPassword.title')}
            </h1>
          
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('newPassword.password')}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t('newPassword.passwordPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('newPassword.confirmPassword')}
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder={t('newPassword.confirmPasswordPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Loading...' : t('newPassword.submit')}
              </button>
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
              alt="New Password" 
              className="w-64 h-64 object-contain"
            />
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {t('newPassword.heroTitle')}
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            {t('newPassword.heroSubtitle')}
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

export default NewPasswordPage