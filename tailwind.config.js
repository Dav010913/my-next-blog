/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 自定义博客主题色
        'blog-primary': '#3B82F6',      // 蓝色
        'blog-secondary': '#8B5CF6',    // 紫色
        'blog-accent': '#F59E0B',       // 橙色
        'blog-dark': '#1F2937',         // 深灰
        'blog-light': '#F3F4F6',        // 浅灰
      },
      fontFamily: {
        // 自定义字体
        'sans': ['Microsoft YaHei', 'Arial', 'sans-serif'],
      },
      spacing: {
        // 自定义间距
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
    },
  },
  plugins: [],
}