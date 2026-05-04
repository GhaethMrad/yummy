import { useTranslation } from "react-i18next"
import { motion } from "motion/react"

function Hero() {
  const { t } = useTranslation()

  return (
    <div className="hero relative pt-8">
      <div className="container flex flex-col items-center justify-between gap-4 lg:flex-row lg:gap-0">
        <motion.div className="info flex flex-col gap-3"
          initial={{x: -200, opacity: 0, transitionDuration: "0.3s"}}
          whileInView={{x: 0, opacity: 1}}
          viewport={{ once: true }}
        >
          <h1 className="text-[48px] md:text-[56px] font-extrabold text-[#111] duration-500 text-center dark:text-white leading-tight max-w-2xl mx-auto">{t('hero-h1')}</h1>
          <p className="text-[18px] md:text-[20px] text-gray-600 duration-500 text-center dark:text-gray-300 max-w-2xl mx-auto">{t('hero-p')}</p>
          <div className="mt-4 flex items-center gap-4 justify-center">
            <button className="btn-primary">{t('start')}</button>
            <a href="#menu" className="px-6 py-3 border rounded-full text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700">{t('menu')}</a>
          </div>
        </motion.div>
        <motion.img src="/img/gallery/gallery-1.jpg" alt="" className="max-w-full lg:max-w-[520px] rounded-3xl shadow-2xl hover:scale-105 duration-500" 
        initial={{x: 200, opacity: 0, transitionDuration: "0.3s"}}
        whileInView={{x: 0, opacity: 1}}
        viewport={{ once: true }}
        />
      </div>
    </div>
  )
}

export default Hero