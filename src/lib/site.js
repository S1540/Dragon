export const site = {
  name: "Dragon Media",
  url: "https://dragonmedia.co.in",
  title: "Website Development & Digital Marketing | Dragon Media",
  description:
    "Affordable websites from ₹15,000, online stores, mobile apps, SEO and digital marketing for small businesses. Flexible pricing based on your requirements.",
};

// Populate only with the business's confirmed public contact details.
export const publicContact = {
  email: "",
  phone: "",
  location: "",
  mapUrl: "",
  socials: [],
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function pageMetadata(title, description, path) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title,
      description,
      url,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: "Dragon Media — digital services for small businesses",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}
