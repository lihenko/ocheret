/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Обмежує кількість паралельних воркерів для статичної генерації сторінок.
    // За замовчуванням Next бере кількість = кількості CPU-ядер, кожен воркер —
    // окремий Node-процес зі своєю пам'яттю. На слабкому хостингу це і вбиває SIGABRT.
    cpus: 1,
    workerThreads: false,

    // З Next 15: зменшує пікову пам'ять у Webpack ціною трохи повільнішої збірки.
    webpackMemoryOptimizations: true,

    // Джерела source maps під час prerender теж їдять пам'ять — вимикаємо на проді.
    serverSourceMaps: false,
  },

  // Source maps в браузерному бандлі — теж не потрібні на проді.
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
