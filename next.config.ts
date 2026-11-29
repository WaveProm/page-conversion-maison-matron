import type { NextConfig } from "next";

const confirmation_templates = [
  "./mail/confirmation-email.html",
  "./mail/confirmation-email.txt",
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  experimental: { typedEnv: true, inlineCss: true },
  outputFileTracingIncludes: {
    "/": confirmation_templates,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [90],
  },
  redirects: async () => [
    { source: "/stores-sur-mesure", destination: "/", permanent: false },
  ],
  headers: async () => [
    {
      source: "/maison-matron.vcf",
      headers: [{ key: "Content-Type", value: "text/vcard; charset=utf-8" }],
    },
  ],
};

export default nextConfig;
