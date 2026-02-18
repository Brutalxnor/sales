// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "mdfphiixidqfcgvvheaz.supabase.co",
//         port: "",
//         pathname: "/storage/v1/object/public/Project_image/**",
//       },
//     ],
//   },

//   headers: async () => [
//     {
//       // Apply to all routes
//       source: "/(.*)",
//       headers: [
//         {
//           key: "Content-Security-Policy",
//           value: [
//             "default-src 'self';", // Fallback: only allow same-origin by default
//             "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com;", // Allow your Google, Hotjar, and awards scripts (add 'unsafe-inline' for inline scripts like your GTM push)
//             "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://*.hotjar.io wss://*.hotjar.com https://techbehemoths.com;", // Allow fetch/XHR/websockets to these for data sending
//             "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com;", // If loading images or blobs from these
//             "frame-src 'self' https://www.googletagmanager.com;", // For any iframes (e.g., GTM noscript)
//             "style-src 'self' 'unsafe-inline';", // If you have inline styles
//             "font-src 'self' data:;", // For fonts
//           ].join(" "),
//         },
//       ],
//     },
//   ],

//   async redirects() {
//     return [
//       {
//         source: "/system",
//         destination: "https://prime-softworks-gscrm.vercel.app",
//         permanent: false,
//       },
//     ];
//   },
// };

// module.exports = nextConfig;

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "mdfphiixidqfcgvvheaz.supabase.co",
//         port: "",
//         pathname: "/storage/v1/object/public/Project_image/**",
//       },
//     ],
//   },

//   headers: async () => {
//     const isDev = process.env.NODE_ENV !== "production";

//     const cspDirectives = [
//       "default-src 'self'",
//       "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com" +
//         (isDev ? " 'unsafe-eval'" : "") +
//         " https://static.cloudflareinsights.com", // Add this to allow Cloudflare analytics (optional but stops blocks)
//       "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://*.hotjar.io wss://*.hotjar.com https://techbehemoths.com https://cloudflareinsights.com", // Add for analytics if needed
//       "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com",
//       "frame-src 'self' https://www.googletagmanager.com https://techbehemoths.com https://*.techbehemoths.com",
//       "style-src 'self' 'unsafe-inline'",
//       "font-src 'self' data:",
//     ];

//     return [
//       {
//         source: "/(.*)",
//         headers: [
//           {
//             key: "Content-Security-Policy",
//             value: cspDirectives.map((d) => `${d};`).join(" "), // Add ; after each directive
//           },
//         ],
//       },
//     ];
//   },

//   async redirects() {
//     return [
//       {
//         source: "/system",
//         destination: "https://prime-softworks-gscrm.vercel.app",
//         permanent: false,
//       },
//     ];
//   },
// };

// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mdfphiixidqfcgvvheaz.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },

  // headers: async () => {
  //   const isDev = process.env.NODE_ENV !== "production";

  //   const cspDirectives = [
  //     "default-src 'self'",
  //     // script-src: Add Google Ads domains + keep dev eval
  //     "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com https://static.cloudflareinsights.com" +
  //       (isDev ? " 'unsafe-eval'" : "") +
  //       " https://googleads.g.doubleclick.net https://www.doubleclick.net https://*.googlesyndication.com",
  //     // connect-src: Add Supabase project + Google Ads/GA tracking endpoints
  //     "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://*.hotjar.io wss://*.hotjar.com https://techbehemoths.com https://cloudflareinsights.com https://mdfphiixidqfcgvvheaz.supabase.co https://www.google.com https://stats.g.doubleclick.net",
  //     // img-src: Add Google tracking pixels
  //     "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com https://www.google.com https://stats.g.doubleclick.net",
  //     // frame-src: Keep for TechBehemoths (if you still want the iframe) + GTM
  //     "frame-src 'self' https://www.googletagmanager.com https://techbehemoths.com https://*.techbehemoths.com",
  //     "style-src 'self' 'unsafe-inline'",
  //     "font-src 'self' data:",
  //   ];

  //   return [
  //     {
  //       source: "/(.*)",
  //       headers: [
  //         {
  //           key: "Content-Security-Policy",
  //           value: cspDirectives.map((d) => `${d};`).join(" "),
  //         },
  //       ],
  //     },
  //   ];
  // },

  headers: async () => {
    const isDev = process.env.NODE_ENV !== "production";

    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com https://static.cloudflareinsights.com" +
      (isDev ? " 'unsafe-eval'" : "") +
      " https://googleads.g.doubleclick.net https://www.googleadservices.com https://*.googlesyndication.com",
      "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://*.hotjar.io wss://*.hotjar.com https://techbehemoths.com https://cloudflareinsights.com https://mdfphiixidqfcgvvheaz.supabase.co https://www.google.com https://stats.g.doubleclick.net https://www.googleadservices.com https://product-be-peach.vercel.app https://googleads.g.doubleclick.net https://www.google.com.eg",
      "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://techbehemoths.com https://www.google.com https://stats.g.doubleclick.net https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.google.com https://flagcdn.com", // أضفنا الجديد هنا
      "frame-src 'self' https://www.googletagmanager.com https://techbehemoths.com https://*.techbehemoths.com https://www.google.com https://maps.google.com",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data:",
    ];

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspDirectives.map((d) => `${d};`).join(" "),
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/system",
        destination: "https://prime-softworks-gscrm.vercel.app",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
