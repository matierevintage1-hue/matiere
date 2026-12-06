// يسمح بتصدير نسخة الويب تحت مسار فرعي (مثل GitHub Pages): WEB_BASE=/matiere/sakeenah
module.exports = ({ config }) =>
  process.env.WEB_BASE ? { ...config, experiments: { ...(config.experiments ?? {}), baseUrl: process.env.WEB_BASE } } : config;
