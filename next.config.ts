/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // تخطي مراجعة الأنواع لتوفير الرام
  },
  eslint: {
    ignoreDuringBuilds: true, // تخطي مراجعة التنسيق لتوفير الرام
  },
  swcMinify: true, // استخدام مترجم سريع جداً بيوفر رامات
}

module.exports = nextConfig