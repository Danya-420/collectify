import { useTranslation } from 'react-i18next'

interface LanguageSelectorProps {
  mobile?: boolean;
}

const LanguageSelector = ({ mobile = false }: LanguageSelectorProps) => {
  const { i18n } = useTranslation()

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  if (mobile) {
    return (
      <select 
        value={i18n.language}
        onChange={(e) => changeLanguage(e.target.value)}
        className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded cursor-pointer hover:border-gray-400 transition-colors"
      >
        <option value="en">EN</option>
        <option value="ua">UA</option>
      </select>
    )
  }

  return (
    <div className="absolute bottom-8 right-8 z-20">
      <select 
        value={i18n.language}
        onChange={(e) => changeLanguage(e.target.value)}
        className="bg-transparent border border-gray-600 text-gray-400 px-3 py-1 rounded cursor-pointer hover:border-gray-400 transition-colors relative z-20"
      >
        <option value="en" className="bg-[#1a1a1a] text-gray-400">EN</option>
        <option value="ua" className="bg-[#1a1a1a] text-gray-400">UA</option>
      </select>
    </div>
  )
}

export default LanguageSelector