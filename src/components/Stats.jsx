import { s } from "motion/react-client";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

function Stats() {
    const nums = useRef([]);
    const sectionRef = useRef(null);
    const scrollStarted = useRef(false);
    const { t } = useTranslation();

    const startCount = (el) => {
        const goal = el.dataset.goal;
        const counter = setInterval(() => {
            el.textContent++;
            if (el.textContent == goal) {
                clearInterval(counter);
            }
        }, 1000/goal);
    };

    window.onscroll = () => {
        if (window.scrollY >= sectionRef.current.offsetTop - 500) {
            if (!scrollStarted.current) {
                nums.current.forEach((num) => startCount(num));
                scrollStarted.current = true;
            }
        }
    };

    return (
        <div ref={sectionRef} className="stats relative bg-[url('/img/stats-bg.jpg')] bg-cover bg-center bg-no-repeat py-20 my-20">
            <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 z-10 relative">
                <div className="flex flex-col gap-2.5 text-center">
                    <span ref={(e) => nums.current[0] = e} className="text-[35px] text-white font-bold" data-goal="232">
                        0
                    </span>
                    <span className="text-[#999] text-[20px]">{t('cliets')}</span>
                </div>
                <div className="flex flex-col gap-2.5 text-center">
                    <span ref={(e) => nums.current[1] = e} className="text-[35px] text-white font-bold" data-goal="521">0</span>
                    <span className="text-[#999] text-[20px]">{t('projects')}</span>
                </div>
                <div className="flex flex-col gap-2.5 text-center">
                    <span ref={(e) => nums.current[2] = e} className="text-[35px] text-white font-bold" data-goal="1453">0</span>
                    <span className="text-[#999] text-[20px]">{t('Hours Of Support')}</span>
                </div>
                <div className="flex flex-col gap-2.5 text-center">
                    <span ref={(e) => nums.current[3] = e} className="text-[35px] text-white font-bold" data-goal="32">0</span>
                    <span className="text-[#999] text-[20px]">{t('Workers')}</span>
                </div>
            </div>
        </div>
    )
}

export default Stats