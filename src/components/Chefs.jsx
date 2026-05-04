import { useTranslation } from "react-i18next";
import SectionTitle from "./SectionTitle";
import { motion } from "motion/react"

function Chefs() {
    const { t } = useTranslation();

    const data = [
        { id: 1, img: "/img/chefs/chefs-1.jpg", title: t("chef-1-name") },
        { id: 2, img: "/img/chefs/chefs-2.jpg", title: t("chef-2-name") },
        { id: 3, img: "/img/chefs/chefs-3.jpg", title: t("chef-3-name") },
    ]

    return (
        <div className="chefs mb-12" id="chefs">
            <SectionTitle title={t('chefs-title')} p={t('chefs-p')} />
            <div className="container">
                <div className="cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {data.map((data) => {
                        return (
                            <motion.div key={data.id} className="card duration-500 hover:scale-105 overflow-hidden"
                                initial={{ x: -200, opacity: 0, transitionDuration: "0.3s" }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                <img src={data.img} alt="" className="max-w-full h-56 object-cover" />
                                <div className="p-4 text-center">
                                    <h3 className="text-[20px] text-gray-800 dark:text-gray-100 font-bold">{data.title}</h3>
                                    <p className="text-[16px] text-red-500 font-semibold">{t('chef-role')}</p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Chefs