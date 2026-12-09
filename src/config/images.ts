type ImageDescription = {
  alt: string;
  description: string;
};

type ImageAsset = ImageDescription & {
  src: string;
};

type ImagePlaceholder = ImageDescription & {
  src: string | null;
};

type AppImages = {
  landing: {
    hero: ImagePlaceholder;
    profileFirst: ImagePlaceholder;
    profileSecond: ImagePlaceholder;
  };
  login: {
    promo: ImageAsset;
  };
  signup: {
    promo: ImageAsset;
  };
  connections: {
    alain: ImageAsset;
    sarah: ImageAsset;
  };
  discovery: {
    amina: ImageAsset;
    jeanPaul: ImageAsset;
    nadia: ImageAsset;
  };
  profile: {
    portrait: ImageAsset;
  };
};

export const appImages: AppImages = {
  // LandingPage.tsx
  landing: {
    hero: {
      src: null,
      alt: "Deux personnes qui se découvrent autour d’une rencontre",
      description: "Visuel principal à droite du titre de la page d’accueil.",
    },
    profileFirst: {
      src: null,
      alt: "Portrait d’une personne inscrite sur YAMOH",
      description: "Portrait de la carte arrière dans l’illustration des affinités.",
    },
    profileSecond: {
      src: null,
      alt: "Portrait d’une personne compatible",
      description: "Portrait de la carte avant dans l’illustration des affinités.",
    },
  },

  // LoginPage.tsx
  login: {
    promo: {
      src: "/yamoh-couple.jpg",
      alt: "Rencontre autour d'un café",
      description: "Image du panneau de présentation sur la page de connexion.",
    },
  },

  // SignupPage.tsx
  signup: {
    promo: {
      src: "/yamoh-couple.jpg",
      alt: "Rencontre autour d'un café",
      description: "Image du panneau de présentation sur la page d’inscription.",
    },
  },

  // ConnectionsPage.tsx
  connections: {
    alain: {
      src: "/yamoh-member.jpg",
      alt: "Portrait d'Alain",
      description: "Image de la carte de demande reçue d’Alain.",
    },
    sarah: {
      src: "/yamoh-couple.jpg",
      alt: "Portrait de Sarah",
      description: "Image de la carte de demande reçue de Sarah.",
    },
  },

  // DiscoveryPage.tsx
  discovery: {
    amina: {
      src: "/yamoh-couple.jpg",
      alt: "Portrait d'Amina",
      description: "Image du profil de démonstration d’Amina dans les découvertes.",
    },
    jeanPaul: {
      src: "/yamoh-member.jpg",
      alt: "Portrait de Jean-Paul",
      description: "Image du profil de démonstration de Jean-Paul dans les découvertes.",
    },
    nadia: {
      src: "/yamoh-couple.jpg",
      alt: "Portrait de Nadia",
      description: "Image du profil de démonstration de Nadia dans les découvertes.",
    },
  },

  // ProfilePage.tsx
  profile: {
    portrait: {
      src: "/yamoh-couple.jpg",
      alt: "Portrait du profil",
      description: "Image principale affichée sur la page de profil.",
    },
  },
};
