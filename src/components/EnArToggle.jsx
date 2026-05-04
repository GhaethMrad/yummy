import { useTranslation } from "react-i18next"

function EnArToggle() {
  const { i18n } = useTranslation()

  const changeLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  }

  return (
    <i class="fa-solid fa-language cursor-pointer text-[#333] duration-500 dark:text-white" onClick={changeLanguage}></i>
  )
}

export default EnArToggle