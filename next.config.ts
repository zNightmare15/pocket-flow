import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const securityHeaders = [
  {
    key: "X-Frame-Options", // Evitamos el clickjacking
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options", // Evitar ejecutar malware disfrazado
    value: "nosniff",
  },
  {
    key: "Referrer-Policy", //Controla info de la URL al hacer click en enlaces externos, muuy importante
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy", //Desactiva permisos de hardware innecesarios
    value: "camera = (), microphone = (), geolocation = ()",
  },
  {
    key: "Content-Security-Policy", // Evitamos ataques XSS y otro tipo de inyecciones
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
      // lo de arriba es necesario para que funcione el hot reload de Next.js, pero en producción se debería eliminar IMPORTANTEEEEE
      "style-src 'self' 'unsafe-inline'", // esto es necesario para el tailwind CSS
      "img-src 'self' data: blob:", // esto permite imagenes locales y blobs
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Exportación estática para GitHub Pages (en local sigue funcionando normal en localhost:3000)
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/pocket-flow" : "",
  assetPrefix: isGitHubPages ? "/pocket-flow/" : undefined,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isGitHubPages
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }),
};

export default nextConfig;
