const productPhotoIdsByCategory = {
  Electronics: {
    1: "photo-1505740420928-5e560c06d30e",
    2: "photo-1523275335684-37898b6baf30",
    6: "photo-1516035069371-29a1b244cc32",
    9: "photo-1608043152269-423dbba4e7e1",
    11: "photo-1606220945770-b5b6c2c55bf1",
    13: "photo-1544244015-0df4b3ffc6b0",
    14: "photo-1496181133206-80ce9b88a853",
    15: "photo-1587829741301-dc798b83add3",
    16: "photo-1606144042614-b2417e99c4e3",
    17: "photo-1527443224154-c4a3942d3acf",
    18: "photo-1527814050087-3793815479db",
    20: "photo-1609091839311-d5365f9ff1c5",
    21: "photo-1473968512647-3e447244af8f",
    22: "photo-1625842268584-8f3296236761",
    24: "photo-1544947950-fa07a98d237f",
    25: "photo-1484704849700-f032a568e944",
  },
  Fashion: {
    4: "photo-1553062407-98eeb64c6a62",
    12: "photo-1551028719-00167b16eac5",
    26: "photo-1598033129183-c4f50c736f10",
    27: "photo-1543076447-215ad9ba6923",
    28: "photo-1595777457583-95e059d581b8",
    29: "photo-1556821840-3a63f95609a7",
    30: "photo-1473966968600-fa801b869a1a",
    31: "photo-1521572163474-6864f9cf17ab",
    32: "photo-1539533018447-63fcce2678e3",
    33: "photo-1608256246200-53e635b5b65f",
    34: "photo-1525966222134-fcfa99b8ae77",
    35: "photo-1576566588028-4147f3842f27",
    36: "photo-1583496661160-fb5886a0aaaa",
    38: "photo-1591047139829-d91aecb6caea",
  },
  "Home & Living": {
    19: "photo-1507473885765-e6ed057f782c",
    23: "photo-1543512214-318c7553f230",
  },
  Beauty: {
    5: "photo-1511499767150-a48a237f0083",
    44: "photo-1605100804763-247f67b3557e",
    45: "photo-1611652022419-a9419f74343d",
    46: "photo-1611591437281-460bfbe1220a",
    48: "photo-1535632066927-ab7c9ab60908",
  },
  Sports: {
    3: "photo-1542291026-7eec264c27ff",
    8: "photo-1549298916-b41d501d3772",
    37: "photo-1517836357463-d25dfeac3438",
    42: "photo-1588850561407-ed78c282e89b",
    49: "photo-1565026057447-bc90a3dceb87",
    50: "photo-1602143407151-7111542de6e8",
  },
  Accessories: {
    7: "photo-1524805444758-089113d48a6d",
    10: "photo-1584917865442-de89df76afd3",
    39: "photo-1627123424574-724758594e93",
    40: "photo-1529139574466-a303027c1d8b",
    41: "photo-1601924994987-69e26d50dc26",
    43: "photo-1548036328-c9fa89d128fa",
    47: "photo-1590874103328-eac38a683ce7",
  },
};

const productGalleryPhotoIds = {
  5: [
    "photo-1511499767150-a48a237f0083",
    "photo-1508296695146-257a814070b4",
  ],
};

const productImageReview = {
  20: "Mismatch: the current image shows a smartphone, not a power bank.",
  21: "Mismatch: the current image shows a camera-equipped drone, not an action camera.",
  22: "Mismatch: the current image shows a monitor and desk setup, not a USB-C hub.",
  24: "Mismatch: the current image shows a printed book, not an e-reader.",
  26: "Review needed: a formal shirt is shown; the linen fabric cannot be verified.",
  28: "Mismatch: the current image shows a plain red formal dress, not a floral dress.",
  32: "Mismatch: the current image shows a trench-style coat, not a lightweight windbreaker.",
  35: "Mismatch: the current image shows a printed T-shirt, not a knit sweater.",
  37: "Mismatch: the current image shows a weightlifting scene, not leggings.",
  40: "Mismatch: the current image shows a fashion model, not a belt.",
  46: "Review needed: the current image appears to show a metal bracelet, not braided leather.",
  47: "Mismatch: the current image shows a woven handbag, not a canvas tote.",
  48: "Mismatch: the current image shows gemstone earrings, not pearl drops.",
  49: "Mismatch: the current image shows rolling luggage, not a travel duffel.",
};

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?w=${width}`;
}

function optimizedUnsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?w=${width}&auto=format&fit=crop&q=85`;
}

export const productImageMap = Object.freeze(
  Object.entries(productPhotoIdsByCategory).reduce(
    (imagesById, [category, products]) => {
      Object.entries(products).forEach(([id, photoId]) => {
        imagesById[id] = Object.freeze({
          category,
          filename: photoId,
          src: unsplashUrl(photoId, 600),
          gallery: Object.freeze(
            (productGalleryPhotoIds[id] ?? []).map((galleryPhotoId) =>
              optimizedUnsplashUrl(galleryPhotoId, 900)
            )
          ),
          status: productImageReview[id]
            ? "review-required"
            : "visually-verified",
          reviewNote: productImageReview[id] ?? "",
        });
      });

      return imagesById;
    },
    {}
  )
);

export const categoryImageMap = Object.freeze({
  Electronics: Object.freeze({
    productId: 1,
    src: productImageMap[1].src,
  }),
  Fashion: Object.freeze({
    productId: 28,
    src: productImageMap[28].src,
  }),
  "Home & Living": Object.freeze({
    productId: 19,
    src: productImageMap[19].src,
  }),
  Beauty: Object.freeze({
    productId: 5,
    src: productImageMap[5].src,
  }),
  Sports: Object.freeze({
    productId: 3,
    src: productImageMap[3].src,
  }),
  Accessories: Object.freeze({
    productId: 10,
    src: productImageMap[10].src,
  }),
});

export const bannerImageMap = Object.freeze({
  limitedTime: optimizedUnsplashUrl("photo-1505740420928-5e560c06d30e", 1600),
  smartTech: optimizedUnsplashUrl("photo-1496181133206-80ce9b88a853", 1600),
  fashion: optimizedUnsplashUrl("photo-1483985988355-763728e1935b", 1600),
  homeLiving: optimizedUnsplashUrl("photo-1616486338812-3dadae4b4ace", 1600),
  storefront: optimizedUnsplashUrl("photo-1441986300917-64674bd600d8", 1600),
});

export const offerImageMap = Object.freeze({
  shopEaseSale: optimizedUnsplashUrl("photo-1607082349566-187342175e2f", 1200),
  techCampaign: optimizedUnsplashUrl("photo-1498049794561-7780e7231661", 1200),
  fashionPromo: optimizedUnsplashUrl("photo-1483985988355-763728e1935b", 1000),
});

export const brandImageMap = Object.freeze({});
