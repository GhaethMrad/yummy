import React from 'react';
import { useTranslation } from 'react-i18next';
import DarkModToggle from './DarkModToggle';

const Footer = () => {
	const { t } = useTranslation();

	return (
		<footer className="bg-white dark:bg-[#0b0b0b] text-gray-700 dark:text-gray-200 border-t border-gray-200 dark:border-gray-800 transition-colors duration-500">
			<div className="container mx-auto px-6 py-12">
				<div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
					<div className="md:w-1/3">
						<h3 className="text-2xl font-bold mb-3">Yummy</h3>
						<p className="text-sm text-gray-600 dark:text-gray-300">{t('footer.description')}</p>
						<div className="mt-4 flex items-center gap-3 text-gray-600 dark:text-gray-300">
							<a href="#" aria-label="facebook" className="hover:text-gray-900 dark:hover:text-white"><i className="fa-brands fa-facebook-f"></i></a>
							<a href="#" aria-label="instagram" className="hover:text-gray-900 dark:hover:text-white"><i className="fa-brands fa-instagram"></i></a>
							<a href="#" aria-label="twitter" className="hover:text-gray-900 dark:hover:text-white"><i className="fa-brands fa-twitter"></i></a>
						</div>
					</div>

					<div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:w-1/2">
						<div>
							<h4 className="font-semibold mb-2">{t('menu')}</h4>
							<ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
								<li><a href="#" className="hover:underline">{t('home')}</a></li>
								<li><a href="#menu" className="hover:underline">{t('menu')}</a></li>
								<li><a href="#chefs" className="hover:underline">{t('chefs')}</a></li>
							</ul>
						</div>

						<div>
							<h4 className="font-semibold mb-2">{t('about-title')}</h4>
							<ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
								<li><a href="#about" className="hover:underline">{t('about')}</a></li>
								<li><a href="#projects" className="hover:underline">{t('projects')}</a></li>
								<li><a href="#cliets" className="hover:underline">{t('cliets')}</a></li>
							</ul>
						</div>

						<div>
							<h4 className="font-semibold mb-2">{t('footer.contact')}</h4>
							<ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
								<li><a href="mailto:info@yummy.com" className="hover:underline">info@yummy.com</a></li>
								<li><a href="#" className="hover:underline">{t('footer.privacy')}</a></li>
								<li><a href="#" className="hover:underline">{t('footer.terms')}</a></li>
							</ul>
						</div>
					</div>

					<div className="flex flex-col items-start md:items-end justify-between md:w-1/6">
						<div className="text-sm text-gray-500 dark:text-gray-400 mt-4 md:mt-0">
							© {new Date().getFullYear()} Yummy. {t('footer.rights')}
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
