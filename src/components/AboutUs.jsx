import { useTranslation } from "react-i18next"
import SectionTitle from "./SectionTitle"
import { motion } from "motion/react"

function AboutUs() {
  const { t } = useTranslation();

  return (
    <motion.div className="about relative" id="about"
      initial={{ y: 200, opacity: 0, transitionDuration: "0.3s" }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
    >
      <SectionTitle title={t('about-title')} p={t('about-p')} />
      <div className="container flex flex-col gap-5 lg:flex-row">
        <img src="./public/img/about.jpg" alt="" className="max-w-full md:max-w-[500px] duration-500 hover:scale-105 md:rounded-3xl" />
        <p className="text-[20px] text-center text-[#222] duration-500 dark:text-white leading-relaxed">{t('about-p2')}</p>
      </div>
    </motion.div>
  )
}

export default AboutUs