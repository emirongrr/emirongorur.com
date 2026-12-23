export const siteConfig = {
  name: "Emir Öngörür",
  domain: "emirongorur.com",
  // The apex domain redirects to www, so canonical URLs must use www.
  url: "https://www.emirongorur.com",
  rawSubdomain: "raw",
  rawUrl: "https://raw.emirongorur.com",
  email: "info@emirongorur.com",
  description:
    "Emir Öngörür is a computer engineer and independent researcher working on post-quantum cryptography, Ethereum, Bitcoin, distributed systems and Rust.",
  keywords: [
    "Emir Öngörür",
    "Emir Ongorur",
    "post-quantum cryptography",
    "post-quantum blockchain",
    "post-quantum Ethereum",
    "Ethereum research",
    "Bitcoin",
    "blockchain research and development",
    "applied cryptography",
    "formal verification",
    "Lean 4",
    "Rust",
    "distributed systems",
    "zero-knowledge proofs",
  ],
  social: {
    github: "https://github.com/emirongrr",
    linkedin: "https://linkedin.com/in/emirongorur",
    x: "https://x.com/emirongorur",
    farcaster: "https://farcaster.xyz/emirongrr",
  },
} as const;

export type Locale = "en" | "tr";
export type RouteKey = "home" | "about" | "projects" | "blog";

export const routeLabels = {
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    blog: "Blog",
  },
  tr: {
    home: "Anasayfa",
    about: "Hakkımda",
    projects: "Projeler",
    blog: "Blog",
  },
} satisfies Record<Locale, Record<RouteKey, string>>;

export const routeMetadata = {
  en: {
    home: {
      title: "Emir Öngörür | Post-Quantum & Blockchain Research",
      description: siteConfig.description,
      path: "/en",
    },
    about: {
      title: "About Emir Öngörür | Cryptography & Ethereum",
      description:
        "Emir Öngörür researches and builds trust-minimized systems: applied and post-quantum cryptography, blockchain architecture, consensus and formal verification.",
      path: "/en/about",
    },
    projects: {
      title: "Projects | Emir Öngörür",
      description:
        "Ethereum, Rust and open-source projects by Emir Öngörür, including contributions to the ethrex Ethereum execution client.",
      path: "/en/projects",
    },
    blog: {
      title: "Blog: Ideas, Notes & Explanations | Emir Öngörür",
      description:
        "Emir Öngörür's blog: ideas, lessons learned and clear explanations, from cryptography, Ethereum and software to anything else worth writing about.",
      path: "/en/blog",
    },
  },
  tr: {
    home: {
      title: "Emir Öngörür | Post-Quantum ve Blockchain Araştırmaları",
      description:
        "Emir Öngörür; post-quantum kriptografi, Ethereum, Bitcoin, dağıtık sistemler ve Rust üzerine araştırma ve geliştirme yapan bir bilgisayar mühendisi.",
      path: "/tr",
    },
    about: {
      title: "Emir Öngörür Hakkında | Kriptografi ve Ethereum",
      description:
        "Emir Öngörür; uygulamalı ve post-quantum kriptografi, blockchain mimarisi, konsensüs ve formal doğrulama üzerine araştırıyor ve geliştiriyor.",
      path: "/tr/about",
    },
    projects: {
      title: "Projeler | Emir Öngörür",
      description:
        "Emir Öngörür'ün Ethereum, Rust ve açık kaynak projeleri; ethrex Ethereum istemcisine yaptığı katkılar dahil.",
      path: "/tr/projects",
    },
    blog: {
      title: "Blog: Fikirler, Notlar ve Yazılar | Emir Öngörür",
      description:
        "Emir Öngörür'ün blogu: fikirler, öğrendiklerim ve bilgilendirici yazılar. Kriptografi, Ethereum ve yazılımdan aklıma takılan her konuya.",
      path: "/tr/blog",
    },
  },
} satisfies Record<
  Locale,
  Record<RouteKey, { title: string; description: string; path: string }>
>;
