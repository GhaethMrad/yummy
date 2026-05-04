import { useTranslation } from "react-i18next";
import SectionTitle from "./SectionTitle";
import { motion } from "motion/react"

function Menu() {
    const { t } = useTranslation();

    const data = [
        { id: 1, img: "./public/img/menu/menu-item-1.png", title: t("menu-food-title"), price: "20$" },
        { id: 2, img: "./public/img/menu/menu-item-2.png", title: t("menu-food-title"), price: "10$" },
        { id: 3, img: "./public/img/menu/menu-item-3.png", title: t("menu-food-title"), price: "30$" },
        { id: 4, img: "./public/img/menu/menu-item-4.png", title: t("menu-food-title"), price: "15$" },
        { id: 5, img: "./public/img/menu/menu-item-5.png", title: t("menu-food-title"), price: "22$" },
        { id: 6, img: "./public/img/menu/menu-item-6.png", title: t("menu-food-title"), price: "35$" },
    ]

    return (
        <div className="menu" id="menu">
            <SectionTitle title={t('menu-title')} p={t('menu-p')} />
            <div className="container">
                <div className="cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px]">
                    {data.map((data) => {
                        return (
                            <motion.div key={data.id} className="card"
                                initial={{ x: -200, opacity: 0, transitionDuration: "0.3s" }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                <img src={data.img} alt="" className="max-w-full duration-500 hover:rotate-12" />
                                <h3 className="text-[30px] text-gray-600 duration-500 dark:text-white font-bold text-center">{data.title}</h3>
                                <p className="text-[30px] text-red-500 font-bold text-center">{data.price}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Menu