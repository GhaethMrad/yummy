import React, { useState, useEffect } from 'react';

function DarkModToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const saved = typeof window !== 'undefined' && localStorage.getItem('theme');
        if (saved) {
            setIsDark(saved === 'dark');
            document.documentElement.dataset.theme = saved;
        } else {
            const current = document.documentElement.dataset.theme || 'light';
            setIsDark(current === 'dark');
        }
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
        try {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch (e) {}
    }, [isDark]);

    return (
        <button
            onClick={() => setIsDark((v) => !v)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-full bg-gray-100 dark:bg-[#111827] text-gray-800 dark:text-gray-200 hover:scale-105 transition"
        >
            {isDark ? <i className="fa-solid fa-sun" /> : <i className="fa-solid fa-moon" />}
        </button>
    );
}

export default DarkModToggle;