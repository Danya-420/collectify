import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LanguageSelector from '../../components/LanguageSelector'
import { validateName, validateEmail, validatePassword } from '../../utils/validation'
import { signup } from '../../api/authApi'
import Alert from '../../components/Alert/Alert'

const SignupPage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Seller' as 'Seller' | 'Buyer',
  })
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const nameError = validateName(formData.name, t)
    const emailError = validateEmail(formData.email, t)
    const passwordError = validatePassword(formData.password, t)

    if (nameError || emailError || passwordError) {
      setErrors({
        name: nameError,
        email: emailError,
        password: passwordError,
      })
      return
    }

    setIsLoading(true)
    
    try {
      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      })
      
      setAlert({ message: t('alerts.signupSuccess'), type: 'success' })
      
      // auto redirect to login after successful registration
      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (error) {
      console.error('Signup error:', error)
      setAlert({ message: t('alerts.signupError'), type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
              {t('signup.title')}
            </h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('signup.name')}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('signup.namePlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('signup.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t('signup.emailPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('signup.password')}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t('signup.passwordPlaceholder')}
                  className={`w-full px-4 py-3 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900`}
                  required
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {t('signup.role')}
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5DADE2] text-gray-900 bg-white"
                >
                  <option value="Seller">{t('signup.seller')}</option>
                  <option value="Buyer">{t('signup.buyer')}</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Loading...' : t('signup.submit')}
              </button>

              <div className="text-center mt-6">
                <Link to="/login" className="text-gray-600 hover:text-gray-900">
                  {t('signup.alreadyHaveAccount')}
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
              src="/src/assets/images/signupImg.svg" 
              alt="Signup" 
              className="w-64 h-64 object-contain"
            />
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {t('signup.heroTitle')}
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            {t('signup.heroSubtitle')}
          </p>
        </div>
        
        {/* Language selector only visible on desktop */}
        <LanguageSelector />
      </div>
      
      {/* Mobile Footer - Shows below white section on mobile */}
      <Footer 
        links={[]}
        showLanguageSelector={true}
      />
    </div>
  )
}

export default SignupPage