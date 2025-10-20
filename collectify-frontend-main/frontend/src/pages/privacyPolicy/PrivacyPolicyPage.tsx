import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

const PrivacyPolicyPage = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-24 md:py-32">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('privacy.title')}
          </h1>
          <p className="text-sm text-gray-500">
            {t('privacy.lastUpdated')}
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-8 leading-relaxed">
            {t('privacy.intro')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section1Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section1Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section2Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section2Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section3Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section3Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section4Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section4Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section5Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section5Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section6Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section6Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section7Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.section7Text')}
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t('privacy.section8Title')}
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              {t('privacy.section8Text')}
            </p>
            <p className="text-gray-700 leading-relaxed">
              {t('privacy.contactEmail')}<br />
              {t('privacy.contactAddress')}
            </p>
          </section>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link 
              to="/login" 
              className="inline-flex items-center text-[#5DADE2] hover:text-[#4A9DD1] font-medium transition-colors"
            >
              ← {t('privacy.backToHome')}
            </Link>
          </div>
        </div>
      </div>

      <Footer links={[
        { to: '/privacy', text: 'footer.privacy' },
        { to: '/login', text: 'footer.login' },
      ]} />
    </div>
  )
}

export default PrivacyPolicyPage