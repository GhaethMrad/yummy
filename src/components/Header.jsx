import React from 'react'
import DarkModToggle from './DarkModToggle'
import EnArToggle from './EnArToggle'
import { useTranslation } from 'react-i18next'

function Header() {
    const { t } = useTranslation();

    return (
        <header class="sticky inset-x-0 top-0 z-50 bg-white shadow-md duration-500 dark:bg-[#111]">
                <nav aria-label="Global" class="flex items-center justify-between p-4 lg:px-8 container mx-auto">
                <div class="flex lg:flex-1">
                    <a href="#" class="-m-1.5 p-1.5">
                            <span class="text-[26px] md:text-[30px] font-extrabold text-[#222] duration-500 dark:text-white">Yummy<span className='text-red-600'>.</span></span>
                    </a>
                </div>
                <div class="flex lg:hidden">
                    <button type="button" command="show-modal" commandfor="mobile-menu" class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700">
                        <span class="sr-only">Open main menu</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6">
                            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div class="hidden lg:flex lg:gap-x-8 items-center">
                    <div className="mr-4"><DarkModToggle /></div>
                    <a href="#" class="text-sm font-semibold text-gray-600 duration-500 dark:text-white">{t('home')}</a>
                    <a href="#about" class="text-sm font-semibold text-gray-600 duration-500 dark:text-white">{t('about')}</a>
                    <a href="#menu" class="text-sm font-semibold text-gray-600 duration-500 dark:text-white">{t('menu')}</a>
                    <a href="#chefs" class="text-sm font-semibold text-gray-600 duration-500 dark:text-white">{t('chefs')}</a>
                    <div className="ml-3"><EnArToggle /></div>
                </div>
                <div class="hidden lg:flex lg:flex-1 lg:justify-end">
                    <a href="#" class="text-sm font-semibold text-gray-600 duration-500 dark:text-white">{t('login')}</a>
                </div>
            </nav>
            <el-dialog>
                <dialog id="mobile-menu" class="backdrop:bg-transparent lg:hidden">
                    <div tabindex="0" class="fixed inset-0 focus:outline-none">
                        <el-dialog-panel class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white duration-500 dark:bg-[#222] p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                            <div class="flex items-center justify-between">
                                <a href="#" class="-m-1.5 p-1.5">
                                    <span class="text-[30px] font-bold text-[#222] duration-500 dark:text-white">Yummy<span className='text-red-600'>.</span></span>
                                </a>
                                <button type="button" command="close" commandfor="mobile-menu" class="-m-2.5 rounded-md p-2.5 text-gray-600 duration-500 dark:text-white">
                                    <span class="sr-only">Close menu</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6">
                                        <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </button>
                            </div>
                            <div class="mt-6 flow-root">
                                <div class="-my-6 divide-y divide-gray-500/10">
                                    <div class="space-y-2 py-6">
                                        <DarkModToggle />
                                        <a href="#" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-600 duration-500 dark:text-white hover:bg-gray-50">{t('home')}</a>
                                        <a href="#about" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-600 duration-500 dark:text-white hover:bg-gray-50">{t('about')}</a>
                                        <a href="#menu" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-600 duration-500 dark:text-white hover:bg-gray-50">{t('menu')}</a>
                                        <a href="#chefs" class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-600 duration-500 dark:text-white hover:bg-gray-50">{t('chefs')}</a>
                                        <EnArToggle />
                                    </div>
                                    <div class="py-6">
                                        <a href="#" class="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-600 duration-500 dark:text-white hover:bg-gray-50">{t('login')}</a>
                                    </div>
                                </div>
                            </div>
                        </el-dialog-panel>
                    </div>
                </dialog>
            </el-dialog>
        </header>
    )
}

export default Header