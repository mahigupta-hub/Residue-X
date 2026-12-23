export const exploreProducts = [
  {
    id: "biomass-fuel",
    name: "Biomass Fuel",
    category: "Energy",
    description:
      "Agricultural residues can be converted into renewable solid fuel for suitable heating and industrial applications.",
    compatibleResidues: [
      "Rice husk",
      "Wheat straw",
      "Mustard stalks",
      "Sugarcane residue",
    ],
    benefits: [
      "Makes productive use of agricultural waste",
      "Provides an alternative solid-fuel source",
      "Can support residue management",
    ],
    image: "/images/explore/biomass-fuel.jpg",
    learnMore:
      "Biomass fuel is produced from organic materials such as crop residues. Its suitability depends on moisture, ash content, processing and the intended fuel application.",
  },
  {
    id: "briquettes",
    name: "Biomass Briquettes",
    category: "Energy",
    description:
      "Compressed blocks made from suitable biomass materials for use as solid fuel.",
    compatibleResidues: [
      "Groundnut shells",
      "Mustard stalks",
      "Saw dust",
      "Cotton stalks",
    ],
    benefits: [
      "Easier storage and handling",
      "Can use agricultural by-products",
      "Suitable for certain industrial heating applications",
    ],
    image: "/images/explore/briquettes.jpg",
    learnMore:
      "Briquettes are formed by compressing prepared biomass into dense blocks. Their quality depends on the raw material, moisture level and production process.",
  },
  {
    id: "pellets",
    name: "Biomass Pellets",
    category: "Energy",
    description:
      "Small, compact cylindrical fuel units manufactured from processed biomass.",
    compatibleResidues: [
      "Rice husk",
      "Wheat straw",
      "Sawdust",
      "Mustard residue",
    ],
    benefits: [
      "Compact and convenient to transport",
      "Can provide consistent fuel sizing",
      "Useful for compatible biomass-burning systems",
    ],
    image: "/images/explore/pellets.jpg",
    learnMore:
      "Pellets are manufactured by drying, grinding and compressing biomass. Their suitability depends on fuel quality and the equipment in which they will be used.",
  },
  {
    id: "compost",
    name: "Organic Compost",
    category: "Agriculture",
    description:
      "Decomposed organic matter that can be used to improve soil and recycle nutrients.",
    compatibleResidues: [
      "Crop stalks",
      "Leaves",
      "Vegetable residues",
      "Other biodegradable farm waste",
    ],
    benefits: [
      "Recycles organic matter",
      "Can improve soil structure",
      "Supports nutrient recycling",
    ],
    image: "/images/explore/compost.jpg",
    learnMore:
      "Composting uses controlled biological decomposition. Crop residues may need shredding and mixing with other materials to support effective composting.",
  },
  {
    id: "paper",
    name: "Paper Products",
    category: "Manufacturing",
    description:
      "Certain agricultural fibres can be processed as raw material for paper production.",
    compatibleResidues: [
      "Wheat straw",
      "Rice straw",
      "Sugarcane bagasse",
      "Other suitable plant fibres",
    ],
    benefits: [
      "Creates value from plant fibres",
      "Can diversify raw material sources",
      "Supports agricultural residue utilisation",
    ],
    image: "/images/explore/paper.jpg",
    learnMore:
      "Agricultural fibres can be processed into pulp and used in paper manufacturing. Suitability depends on fibre characteristics and industrial processing requirements.",
  },
  {
    id: "packaging",
    name: "Eco Packaging",
    category: "Manufacturing",
    description:
      "Packaging materials that may be manufactured using suitable agricultural fibres.",
    compatibleResidues: [
      "Sugarcane bagasse",
      "Wheat straw",
      "Rice straw",
      "Other suitable plant fibres",
    ],
    benefits: [
      "Creates alternative uses for plant fibres",
      "Can reduce reliance on some conventional raw materials",
      "Supports material innovation",
    ],
    image: "/images/explore/packaging.jpg",
    learnMore:
      "Agricultural fibres can be processed into moulded packaging and other material products. Commercial suitability depends on strength, moisture resistance and manufacturing requirements.",
  },
  {
    id: "animal-bedding",
    name: "Animal Bedding",
    category: "Agriculture",
    description:
      "Prepared agricultural materials that may be used as bedding in suitable livestock environments.",
    compatibleResidues: [
      "Clean straw",
      "Wheat straw",
      "Rice straw",
      "Other suitable dry plant materials",
    ],
    benefits: [
      "Provides another use for selected crop residues",
      "Can support farm resource utilisation",
      "May reduce disposal of suitable materials",
    ],
    image: "/images/explore/animal-bedding.jpg",
    learnMore:
      "Animal bedding requires clean, dry and appropriate materials. Dust, mould, contamination and livestock-specific requirements must be considered before use.",
  },
];

export const exploreCategories = [
  "All",
  "Energy",
  "Agriculture",
  "Manufacturing",
];

// No real buyer information has been verified yet.
// Keep this array empty until reliable sources are available.
export const exploreBuyers = [];

export const buyerDataStatus = {
  status: "No verified entries yet",
  message:
    "Buyer and industry information will be added only after verification from reliable sources.",
};

export const exploreTranslations = {
  "biomass-fuel": {
    en: {
      name: "Biomass Fuel",
      description: "Agricultural residues can be converted into renewable solid fuel for suitable heating and industrial applications.",
      residues: ["Rice husk", "Wheat straw", "Mustard stalks", "Sugarcane residue"],
      benefits: ["Makes productive use of agricultural waste", "Provides an alternative solid-fuel source", "Can support residue management"],
      learnMore: "Biomass fuel is produced from organic materials such as crop residues. Its suitability depends on moisture, ash content, processing and the intended fuel application."
    },
    hi: {
      name: "बायोमास ईंधन",
      description: "कृषि अवशेषों को गर्म करने और औद्योगिक उपयोग के लिए नवीकरणीय ठोस ईंधन में बदला जा सकता है।",
      residues: ["चावल की भूसी", "गेहूँ का भूसा", "सरसों के डंठल", "गन्ने के अवशेष"],
      benefits: ["कृषि कचरे का उपयोग", "वैकल्पिक ठोस ईंधन स्रोत", "फसल अवशेष प्रबंधन में सहायता"],
      learnMore: "बायोमास ईंधन फसल अवशेषों जैसे जैविक पदार्थों से बनाया जाता है। इसकी उपयुक्तता नमी, राख की मात्रा, प्रसंस्करण और ईंधन के उपयोग पर निर्भर करती है।"
    },
    pa: {
      name: "ਬਾਇਓਮਾਸ ਬਾਲਣ",
      description: "ਖੇਤੀਬਾੜੀ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਨੂੰ ਗਰਮੀ ਅਤੇ ਉਦਯੋਗਿਕ ਵਰਤੋਂ ਲਈ ਨਵਿਆਉਣਯੋਗ ਠੋਸ ਬਾਲਣ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
      residues: ["ਚੌਲਾਂ ਦੀ ਭੁੱਕੀ", "ਕਣਕ ਦਾ ਨਾੜ", "ਸਰ੍ਹੋਂ ਦੇ ਡੰਠਲ", "ਗੰਨੇ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ"],
      benefits: ["ਖੇਤੀਬਾੜੀ ਦੇ ਕਚਰੇ ਦੀ ਵਰਤੋਂ", "ਵਿਕਲਪਕ ਠੋਸ ਬਾਲਣ ਸਰੋਤ", "ਫ਼ਸਲੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਦੇ ਪ੍ਰਬੰਧ ਵਿੱਚ ਮਦਦ"],
      learnMore: "ਬਾਇਓਮਾਸ ਬਾਲਣ ਫ਼ਸਲੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਵਰਗੇ ਜੈਵਿਕ ਪਦਾਰਥਾਂ ਤੋਂ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ। ਇਸਦੀ ਉਪਯੋਗਤਾ ਨਮੀ, ਸੁਆਹ ਦੀ ਮਾਤਰਾ ਅਤੇ ਪ੍ਰੋਸੈਸਿੰਗ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
    }
  },

  "briquettes": {
    en: {
      name: "Biomass Briquettes",
      description: "Compressed blocks made from suitable biomass materials for use as solid fuel.",
      residues: ["Groundnut shells", "Mustard stalks", "Saw dust", "Cotton stalks"],
      benefits: ["Easier storage and handling", "Can use agricultural by-products", "Suitable for certain industrial heating applications"],
      learnMore: "Briquettes are formed by compressing prepared biomass into dense blocks. Their quality depends on the raw material, moisture level and production process."
    },
    hi: {
      name: "बायोमास ब्रिकेट्स",
      description: "उपयुक्त बायोमास सामग्री को दबाकर बनाए गए ठोस ईंधन के ब्लॉक।",
      residues: ["मूँगफली के छिलके", "सरसों के डंठल", "लकड़ी का बुरादा", "कपास के डंठल"],
      benefits: ["आसान भंडारण और रखरखाव", "कृषि उप-उत्पादों का उपयोग", "कुछ औद्योगिक हीटिंग कार्यों के लिए उपयुक्त"],
      learnMore: "ब्रिकेट्स तैयार बायोमास को दबाकर घने ब्लॉक के रूप में बनाए जाते हैं। इनकी गुणवत्ता कच्चे माल, नमी और उत्पादन प्रक्रिया पर निर्भर करती है।"
    },
    pa: {
      name: "ਬਾਇਓਮਾਸ ਬ੍ਰਿਕੇਟ",
      description: "ਢੁਕਵੀਂ ਬਾਇਓਮਾਸ ਸਮੱਗਰੀ ਨੂੰ ਦਬਾ ਕੇ ਬਣਾਏ ਗਏ ਠੋਸ ਬਾਲਣ ਦੇ ਬਲਾਕ।",
      residues: ["ਮੂੰਗਫਲੀ ਦੇ ਛਿਲਕੇ", "ਸਰ੍ਹੋਂ ਦੇ ਡੰਠਲ", "ਲੱਕੜ ਦਾ ਬੁਰਾਦਾ", "ਕਪਾਹ ਦੇ ਡੰਠਲ"],
      benefits: ["ਆਸਾਨ ਸਟੋਰੇਜ ਅਤੇ ਸੰਭਾਲ", "ਖੇਤੀਬਾੜੀ ਦੇ ਉਪ-ਉਤਪਾਦਾਂ ਦੀ ਵਰਤੋਂ", "ਕੁਝ ਉਦਯੋਗਿਕ ਹੀਟਿੰਗ ਲਈ ਢੁਕਵੇਂ"],
      learnMore: "ਬ੍ਰਿਕੇਟ ਤਿਆਰ ਬਾਇਓਮਾਸ ਨੂੰ ਦਬਾ ਕੇ ਸੰਘਣੇ ਬਲਾਕਾਂ ਦੇ ਰੂਪ ਵਿੱਚ ਬਣਾਏ ਜਾਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਦੀ ਗੁਣਵੱਤਾ ਕੱਚੇ ਮਾਲ, ਨਮੀ ਅਤੇ ਉਤਪਾਦਨ ਪ੍ਰਕਿਰਿਆ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
    }
  },

  "pellets": {
    en: {
      name: "Biomass Pellets",
      description: "Small, compact cylindrical fuel units manufactured from processed biomass.",
      residues: ["Rice husk", "Wheat straw", "Sawdust", "Mustard residue"],
      benefits: ["Compact and convenient to transport", "Can provide consistent fuel sizing", "Useful for compatible biomass-burning systems"],
      learnMore: "Pellets are manufactured by drying, grinding and compressing biomass. Their suitability depends on fuel quality and the equipment in which they will be used."
    },
    hi: {
      name: "बायोमास पेलेट्स",
      description: "प्रसंस्कृत बायोमास से बनाए गए छोटे और बेलनाकार ईंधन के टुकड़े।",
      residues: ["चावल की भूसी", "गेहूँ का भूसा", "लकड़ी का बुरादा", "सरसों के अवशेष"],
      benefits: ["आसान परिवहन", "एकसमान आकार का ईंधन", "उपयुक्त बायोमास ईंधन प्रणालियों में उपयोगी"],
      learnMore: "पेलेट्स बायोमास को सुखाकर, पीसकर और दबाकर बनाए जाते हैं। इनकी उपयुक्तता ईंधन की गुणवत्ता और उपयोग किए जाने वाले उपकरणों पर निर्भर करती है।"
    },
    pa: {
      name: "ਬਾਇਓਮਾਸ ਪੈਲਟ",
      description: "ਪ੍ਰੋਸੈਸ ਕੀਤੇ ਬਾਇਓਮਾਸ ਤੋਂ ਬਣੀਆਂ ਛੋਟੀਆਂ ਅਤੇ ਸਿਲੰਡਰ ਆਕਾਰ ਦੀਆਂ ਬਾਲਣ ਇਕਾਈਆਂ।",
      residues: ["ਚੌਲਾਂ ਦੀ ਭੁੱਕੀ", "ਕਣਕ ਦਾ ਨਾੜ", "ਲੱਕੜ ਦਾ ਬੁਰਾਦਾ", "ਸਰ੍ਹੋਂ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ"],
      benefits: ["ਆਸਾਨੀ ਨਾਲ ਲਿਜਾਣ ਯੋਗ", "ਇੱਕੋ ਜਿਹੇ ਆਕਾਰ ਦਾ ਬਾਲਣ", "ਢੁਕਵੇਂ ਬਾਇਓਮਾਸ ਬਰਨਿੰਗ ਸਿਸਟਮਾਂ ਲਈ ਲਾਭਦਾਇਕ"],
      learnMore: "ਪੈਲਟ ਬਾਇਓਮਾਸ ਨੂੰ ਸੁਕਾ ਕੇ, ਪੀਸ ਕੇ ਅਤੇ ਦਬਾ ਕੇ ਬਣਾਏ ਜਾਂਦੇ ਹਨ। ਇਨ੍ਹਾਂ ਦੀ ਉਪਯੋਗਤਾ ਬਾਲਣ ਦੀ ਗੁਣਵੱਤਾ ਅਤੇ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਉਪਕਰਣਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
    }
  },

  "compost": {
    en: {
      name: "Organic Compost",
      description: "Decomposed organic matter that can be used to improve soil and recycle nutrients.",
      residues: ["Crop stalks", "Leaves", "Vegetable residues", "Other biodegradable farm waste"],
      benefits: ["Recycles organic matter", "Can improve soil structure", "Supports nutrient recycling"],
      learnMore: "Composting uses controlled biological decomposition. Crop residues may need shredding and mixing with other materials to support effective composting."
    },
    hi: {
      name: "जैविक खाद",
      description: "अपघटित जैविक पदार्थ जिसका उपयोग मिट्टी सुधारने और पोषक तत्वों के पुनर्चक्रण के लिए किया जा सकता है।",
      residues: ["फसल के डंठल", "पत्तियाँ", "सब्जियों के अवशेष", "अन्य जैविक कृषि कचरा"],
      benefits: ["जैविक पदार्थों का पुनर्चक्रण", "मिट्टी की संरचना में सुधार", "पोषक तत्वों के पुनर्चक्रण में सहायता"],
      learnMore: "कम्पोस्टिंग में नियंत्रित जैविक अपघटन होता है। प्रभावी खाद बनाने के लिए फसल अवशेषों को काटकर अन्य सामग्री के साथ मिलाना पड़ सकता है।"
    },
    pa: {
      name: "ਜੈਵਿਕ ਖਾਦ",
      description: "ਸੜਿਆ ਹੋਇਆ ਜੈਵਿਕ ਪਦਾਰਥ ਜਿਸਦੀ ਵਰਤੋਂ ਮਿੱਟੀ ਨੂੰ ਸੁਧਾਰਨ ਅਤੇ ਪੌਸ਼ਟਿਕ ਤੱਤਾਂ ਦੀ ਮੁੜ ਵਰਤੋਂ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।",
      residues: ["ਫ਼ਸਲਾਂ ਦੇ ਡੰਠਲ", "ਪੱਤੇ", "ਸਬਜ਼ੀਆਂ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ", "ਹੋਰ ਜੈਵਿਕ ਖੇਤੀਬਾੜੀ ਕਚਰਾ"],
      benefits: ["ਜੈਵਿਕ ਪਦਾਰਥਾਂ ਦੀ ਮੁੜ ਵਰਤੋਂ", "ਮਿੱਟੀ ਦੀ ਬਣਤਰ ਵਿੱਚ ਸੁਧਾਰ", "ਪੌਸ਼ਟਿਕ ਤੱਤਾਂ ਦੀ ਮੁੜ ਵਰਤੋਂ ਵਿੱਚ ਮਦਦ"],
      learnMore: "ਕੰਪੋਸਟਿੰਗ ਵਿੱਚ ਨਿਯੰਤਰਿਤ ਜੈਵਿਕ ਗਲਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਹੁੰਦੀ ਹੈ। ਚੰਗੀ ਖਾਦ ਬਣਾਉਣ ਲਈ ਫ਼ਸਲੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਨੂੰ ਕੱਟ ਕੇ ਹੋਰ ਸਮੱਗਰੀ ਨਾਲ ਮਿਲਾਉਣਾ ਪੈ ਸਕਦਾ ਹੈ।"
    }
  },

  "paper": {
    en: {
      name: "Paper Products",
      description: "Certain agricultural fibres can be processed as raw material for paper production.",
      residues: ["Wheat straw", "Rice straw", "Sugarcane bagasse", "Other suitable plant fibres"],
      benefits: ["Creates value from plant fibres", "Can diversify raw material sources", "Supports agricultural residue utilisation"],
      learnMore: "Agricultural fibres can be processed into pulp and used in paper manufacturing. Suitability depends on fibre characteristics and industrial processing requirements."
    },
    hi: {
      name: "कागज़ के उत्पाद",
      description: "कुछ कृषि रेशों को कागज़ बनाने के लिए कच्चे माल के रूप में इस्तेमाल किया जा सकता है।",
      residues: ["गेहूँ का भूसा", "धान का पुआल", "गन्ने की खोई", "अन्य उपयुक्त पौधों के रेशे"],
      benefits: ["पौधों के रेशों से मूल्यवान उत्पाद", "कच्चे माल के नए स्रोत", "कृषि अवशेषों के उपयोग को बढ़ावा"],
      learnMore: "कृषि रेशों को लुगदी में बदलकर कागज़ निर्माण में इस्तेमाल किया जा सकता है। इसकी उपयुक्तता रेशों की विशेषताओं और औद्योगिक प्रसंस्करण पर निर्भर करती है।"
    },
    pa: {
      name: "ਕਾਗਜ਼ ਦੇ ਉਤਪਾਦ",
      description: "ਕੁਝ ਖੇਤੀਬਾੜੀ ਦੇ ਰੇਸ਼ਿਆਂ ਨੂੰ ਕਾਗਜ਼ ਬਣਾਉਣ ਲਈ ਕੱਚੇ ਮਾਲ ਵਜੋਂ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ।",
      residues: ["ਕਣਕ ਦਾ ਨਾੜ", "ਝੋਨੇ ਦੀ ਪਰਾਲੀ", "ਗੰਨੇ ਦੀ ਖੋਈ", "ਹੋਰ ਢੁਕਵੇਂ ਪੌਦਿਆਂ ਦੇ ਰੇਸ਼ੇ"],
      benefits: ["ਪੌਦਿਆਂ ਦੇ ਰੇਸ਼ਿਆਂ ਤੋਂ ਮੁੱਲਵਾਨ ਉਤਪਾਦ", "ਕੱਚੇ ਮਾਲ ਦੇ ਨਵੇਂ ਸਰੋਤ", "ਖੇਤੀਬਾੜੀ ਦੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਦੀ ਵਰਤੋਂ ਨੂੰ ਉਤਸ਼ਾਹ"],
      learnMore: "ਖੇਤੀਬਾੜੀ ਦੇ ਰੇਸ਼ਿਆਂ ਨੂੰ ਲੁਗਦੀ ਵਿੱਚ ਬਦਲ ਕੇ ਕਾਗਜ਼ ਬਣਾਉਣ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਸਦੀ ਉਪਯੋਗਤਾ ਰੇਸ਼ਿਆਂ ਦੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਅਤੇ ਉਦਯੋਗਿਕ ਪ੍ਰਕਿਰਿਆ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
    }
  },

  "packaging": {
    en: {
      name: "Eco Packaging",
      description: "Packaging materials that may be manufactured using suitable agricultural fibres.",
      residues: ["Sugarcane bagasse", "Wheat straw", "Rice straw", "Other suitable plant fibres"],
      benefits: ["Creates alternative uses for plant fibres", "Can reduce reliance on some conventional raw materials", "Supports material innovation"],
      learnMore: "Agricultural fibres can be processed into moulded packaging and other material products. Commercial suitability depends on strength, moisture resistance and manufacturing requirements."
    },
    hi: {
      name: "पर्यावरण-अनुकूल पैकेजिंग",
      description: "उपयुक्त कृषि रेशों का उपयोग करके पैकेजिंग सामग्री बनाई जा सकती है।",
      residues: ["गन्ने की खोई", "गेहूँ का भूसा", "धान का पुआल", "अन्य उपयुक्त पौधों के रेशे"],
      benefits: ["पौधों के रेशों के वैकल्पिक उपयोग", "कुछ पारंपरिक कच्चे माल पर निर्भरता कम हो सकती है", "नई सामग्री के विकास को बढ़ावा"],
      learnMore: "कृषि रेशों से ढली हुई पैकेजिंग और अन्य सामग्री बनाई जा सकती है। इसकी व्यावसायिक उपयुक्तता मजबूती, नमी प्रतिरोध और निर्माण आवश्यकताओं पर निर्भर करती है।"
    },
    pa: {
      name: "ਈਕੋ ਪੈਕੇਜਿੰਗ",
      description: "ਢੁਕਵੇਂ ਖੇਤੀਬਾੜੀ ਦੇ ਰੇਸ਼ਿਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੈਕੇਜਿੰਗ ਸਮੱਗਰੀ ਬਣਾਈ ਜਾ ਸਕਦੀ ਹੈ।",
      residues: ["ਗੰਨੇ ਦੀ ਖੋਈ", "ਕਣਕ ਦਾ ਨਾੜ", "ਝੋਨੇ ਦੀ ਪਰਾਲੀ", "ਹੋਰ ਢੁਕਵੇਂ ਪੌਦਿਆਂ ਦੇ ਰੇਸ਼ੇ"],
      benefits: ["ਪੌਦਿਆਂ ਦੇ ਰੇਸ਼ਿਆਂ ਦੀ ਵਿਕਲਪਕ ਵਰਤੋਂ", "ਕੁਝ ਰਵਾਇਤੀ ਕੱਚੇ ਮਾਲ 'ਤੇ ਨਿਰਭਰਤਾ ਘਟ ਸਕਦੀ ਹੈ", "ਨਵੀਂ ਸਮੱਗਰੀ ਦੀ ਖੋਜ ਨੂੰ ਉਤਸ਼ਾਹ"],
      learnMore: "ਖੇਤੀਬਾੜੀ ਦੇ ਰੇਸ਼ਿਆਂ ਤੋਂ ਢਾਲੀ ਹੋਈ ਪੈਕੇਜਿੰਗ ਅਤੇ ਹੋਰ ਸਮੱਗਰੀ ਬਣਾਈ ਜਾ ਸਕਦੀ ਹੈ। ਇਸਦੀ ਵਪਾਰਕ ਉਪਯੋਗਤਾ ਮਜ਼ਬੂਤੀ, ਨਮੀ ਤੋਂ ਬਚਾਅ ਅਤੇ ਨਿਰਮਾਣ ਦੀਆਂ ਲੋੜਾਂ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ।"
    }
  },

  "animal-bedding": {
    en: {
      name: "Animal Bedding",
      description: "Prepared agricultural materials that may be used as bedding in suitable livestock environments.",
      residues: ["Clean straw", "Wheat straw", "Rice straw", "Other suitable dry plant materials"],
      benefits: ["Provides another use for selected crop residues", "Can support farm resource utilisation", "May reduce disposal of suitable materials"],
      learnMore: "Animal bedding requires clean, dry and appropriate materials. Dust, mould, contamination and livestock-specific requirements must be considered before use."
    },
    hi: {
      name: "पशुओं के बिछावन की सामग्री",
      description: "तैयार कृषि सामग्री जिसका उपयोग उपयुक्त पशुपालन वातावरण में बिछावन के रूप में किया जा सकता है।",
      residues: ["साफ भूसा", "गेहूँ का भूसा", "धान का पुआल", "अन्य उपयुक्त सूखी वनस्पति सामग्री"],
      benefits: ["चुने हुए फसल अवशेषों का एक और उपयोग", "कृषि संसाधनों के बेहतर उपयोग में सहायता", "उपयुक्त सामग्री के निपटान की आवश्यकता कम हो सकती है"],
      learnMore: "पशुओं के बिछावन के लिए साफ, सूखी और उपयुक्त सामग्री आवश्यक है। उपयोग से पहले धूल, फफूँद, दूषण और पशुओं की विशेष आवश्यकताओं पर ध्यान देना चाहिए।"
    },
    pa: {
      name: "ਪਸ਼ੂਆਂ ਲਈ ਵਿਛਾਉਣ ਵਾਲੀ ਸਮੱਗਰੀ",
      description: "ਤਿਆਰ ਕੀਤੀ ਖੇਤੀਬਾੜੀ ਸਮੱਗਰੀ ਜਿਸਦੀ ਵਰਤੋਂ ਪਸ਼ੂਆਂ ਦੇ ਢੁਕਵੇਂ ਵਾਤਾਵਰਣ ਵਿੱਚ ਵਿਛਾਉਣ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।",
      residues: ["ਸਾਫ਼ ਪਰਾਲੀ", "ਕਣਕ ਦਾ ਨਾੜ", "ਝੋਨੇ ਦੀ ਪਰਾਲੀ", "ਹੋਰ ਢੁਕਵੇਂ ਸੁੱਕੇ ਪੌਦਿਆਂ ਦੇ ਪਦਾਰਥ"],
      benefits: ["ਚੁਣੀ ਹੋਈ ਫ਼ਸਲੀ ਰਹਿੰਦ-ਖੂੰਹਦ ਦੀ ਇੱਕ ਹੋਰ ਵਰਤੋਂ", "ਖੇਤੀਬਾੜੀ ਦੇ ਸਰੋਤਾਂ ਦੀ ਬਿਹਤਰ ਵਰਤੋਂ ਵਿੱਚ ਮਦਦ", "ਢੁਕਵੀਂ ਸਮੱਗਰੀ ਦੇ ਨਿਪਟਾਰੇ ਦੀ ਲੋੜ ਘਟ ਸਕਦੀ ਹੈ"],
      learnMore: "ਪਸ਼ੂਆਂ ਲਈ ਵਿਛਾਉਣ ਵਾਲੀ ਸਮੱਗਰੀ ਸਾਫ਼, ਸੁੱਕੀ ਅਤੇ ਢੁਕਵੀਂ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਧੂੜ, ਉੱਲੀ, ਗੰਦਗੀ ਅਤੇ ਪਸ਼ੂਆਂ ਦੀਆਂ ਖਾਸ ਲੋੜਾਂ ਦਾ ਧਿਆਨ ਰੱਖਣਾ ਚਾਹੀਦਾ ਹੈ।"
    }
  }
};
