const categoryDefinitions = [
  { id: "all", name: "Tất cả", nameEn: "All Products", icon: "LayoutGrid" },
  { id: "degreaser", name: "Tẩy dầu mỡ", nameEn: "Degreasers", icon: "Flame" },
  { id: "laundry", name: "Giặt xả", nameEn: "Laundry Care", icon: "Shirt" },
  { id: "dish", name: "Rửa chén", nameEn: "Dishwashing", icon: "UtensilsCrossed" },
  { id: "bathroom", name: "Phòng tắm & WC", nameEn: "Bathroom & WC", icon: "Bath" },
  { id: "floor", name: "Lau sàn", nameEn: "Floor Care", icon: "Home" },
];

export const products = [
  // 1. NHÓM TẨY DẦU MỠ ĐA NĂNG (SGRASSATORE UNIVERSALE - BEST-SELLER)
  {
    id: "marsiglia-spray",
    title: "Chất Tẩy Dầu Mỡ Đa Năng Chanteclair - Hương Marseille",
    italianName: "Sgrassatore Universale Marsiglia Spray",
    category: "degreaser",
    categoryName: "Chất Tẩy Dầu Mỡ Đa Năng",
    volume: "Chai xịt 600 ml",
    capacity: "600ml",
    scent: "Hương Marseille truyền thống",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Bán Chạy Số 1 Nước Ý",
    isFeatured: true,
    image: "./images/marsiglia-spray.webp",
    shortDesc: "Siêu mạnh trên mọi bề mặt: thép không gỉ, vải, gốm sứ, vết dầu mỡ cứng đầu, máy hút mùi, xe máy.",
    tagline: "«Bạn dùng cho mọi thứ, ở đâu cũng hiệu quả»",
    features: [
      "Đánh bay tức thì dầu mỡ cháy khét, dầu mỡ cơ khí bám két lâu ngày",
      "Siêu mạnh trên thép không gỉ (Inox), gốm sứ, kiềng bếp gas, máy hút mùi, xe cộ",
      "Hoàn hảo cả trên sợi vải: Tẩy vết ố dầu ăn, mồ hôi trên quần áo trước khi giặt",
      "Kế thừa công thức xà phòng Marseille truyền thống an toàn và lành tính"
    ],
    surfaces: [
      "Thép không gỉ (Inox)",
      "Lưới lọc máy hút mùi",
      "Bếp gas, bếp từ, lò nướng",
      "Xoong chảo cháy khét",
      "Gốm sứ & gạch men",
      "Vải quần áo dính dầu mỡ",
      "Nan hoa, lốc máy xe máy & xe đạp"
    ],
    dirtTypes: ["Dầu mỡ thực vật", "Dầu mỡ khoáng chất cơ khí", "Mảng bám dầu cháy khét", "Vết bẩn sinh học"],
    instructions: "Xịt trực tiếp lên vết bẩn, để hoạt chất phân rã dầu mỡ trong vài giây rồi lau sạch bằng khăn ẩm hoặc rửa lại với nước. Với vải, xịt trước khi giặt.",
    specifications: {
      sku: "CHANTE-MARS-600",
      type: "Chai xịt tạo bọt mịn",
      volume: "600 ml",
      packaging: "Chai có vòi phun bọt chuyên dụng khóa an toàn"
    },
    en: {
      title: "Chanteclair Universal Degreaser Spray - Marseille Scent",
      categoryName: "Universal Degreasers",
      volume: "600 ml Spray Bottle",
      scent: "Traditional Marseille Soap",
      origin: "100% Made & Imported from Italy",
      badge: "Italy's #1 Best Seller",
      shortDesc: "Ultra-powerful on all surfaces: stainless steel, fabrics, ceramics, stubborn grease, range hoods, and bikes.",
      tagline: "«You use it on everything, it works everywhere»",
      features: [
        "Instantly dissolves burnt-on kitchen grease and stubborn mechanical mineral oil",
        "Super effective on stainless steel, ceramics, gas stoves, range hoods, and vehicles",
        "Perfect even for fabrics: pre-treats cooking oil and sweat stains before washing",
        "Formulated with traditional Marseille soap heritage, safe and effective"
      ],
      surfaces: [
        "Stainless Steel (Inox)",
        "Range Hood Filters",
        "Gas Stoves, Induction & Ovens",
        "Burnt Pots & Pans",
        "Ceramics & Tiles",
        "Grease-stained Fabrics & Clothing",
        "Bicycle & Motorcycle Parts"
      ],
      dirtTypes: ["Vegetal grease", "Mineral & mechanical oil", "Burnt-on residues", "Biological dirt"],
      instructions: "Spray directly onto the stain, let act for a few seconds, then wipe clean with a damp cloth or rinse. For fabrics, spray before machine washing.",
      specifications: {
        sku: "CHANTE-MARS-600",
        type: "Fine Foam Trigger Spray",
        volume: "600 ml",
        packaging: "Ergonomic spray bottle with safety lock"
      }
    }
  },
  {
    id: "marsiglia-refill",
    title: "Túi Nạp Refill Tẩy Dầu Mỡ Chanteclair - Hương Marseille",
    italianName: "Sgrassatore Universale Marsiglia Refill",
    category: "degreaser",
    categoryName: "Chất Tẩy Dầu Mỡ Đa Năng",
    volume: "Túi refill 600 ml",
    capacity: "600ml",
    scent: "Hương Marseille truyền thống",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Tiết Kiệm 25%",
    isFeatured: false,
    image: "./images/marsiglia-refill.webp",
    shortDesc: "Túi nạp refill 600ml tiết kiệm chi phí, giảm 80% rác thải nhựa, giữ trọn sức mạnh đánh tan dầu mỡ nguyên bản.",
    tagline: "Tiết kiệm chi phí – Bảo vệ môi trường",
    features: [
      "Công thức nguyên bản đậm đặc tương đương chai xịt 600ml",
      "Tiết kiệm chi phí tới 25% cho người tiêu dùng",
      "Giảm 80% lượng rác thải nhựa ra môi trường",
      "Nắp vặn kín tiện lợi dễ rót vào chai xịt sẵn có"
    ],
    surfaces: ["Thép không gỉ, gốm sứ, đồ vải, máy hút mùi, bếp nấu"],
    dirtTypes: ["Dầu mỡ bám dính lâu ngày", "Dầu chiên rán cháy khét"],
    instructions: "Vặn mở nắp túi refill và rót đầy vào chai xịt Chanteclair 600ml đã dùng hết.",
    specifications: {
      sku: "CHANTE-REFILL-MARS-600",
      type: "Túi nạp sinh thái Eco-pack",
      volume: "600 ml",
      packaging: "Túi màng nhôm bảo quản độ tươi của mùi hương"
    },
    en: {
      title: "Chanteclair Universal Degreaser Refill - Marseille Scent",
      categoryName: "Universal Degreasers",
      volume: "600 ml Refill Pouch",
      scent: "Traditional Marseille Soap",
      origin: "100% Made & Imported from Italy",
      badge: "Save 25%",
      shortDesc: "Eco-friendly 600ml refill pouch that cuts plastic waste by 80% while keeping full original degreasing power.",
      tagline: "Cost-saving – Eco-friendly",
      features: [
        "Same concentrated original formula as the 600ml trigger spray bottle",
        "Saves up to 25% on household cleaning costs",
        "Reduces plastic waste by up to 80%",
        "Convenient twist-cap spout for spill-free refilling"
      ],
      surfaces: ["Stainless steel, ceramics, fabrics, range hoods, kitchen stoves"],
      dirtTypes: ["Aged sticky grease", "Burnt frying oil"],
      instructions: "Unscrew the refill cap and carefully pour into your empty 600ml Chanteclair spray bottle.",
      specifications: {
        sku: "CHANTE-REFILL-MARS-600",
        type: "Eco-pack Refill Pouch",
        volume: "600 ml",
        packaging: "Protective pouch preserving fragrance freshness"
      }
    }
  },
  {
    id: "limone-spray",
    title: "Chất Tẩy Dầu Mỡ Đa Năng Chanteclair - Hương Chanh",
    italianName: "Sgrassatore Universale Limone Spray",
    category: "degreaser",
    categoryName: "Chất Tẩy Dầu Mỡ Đa Năng",
    volume: "Chai xịt 600 ml",
    capacity: "600ml",
    scent: "Hương chanh tươi mát Địa Trung Hải",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Hương Chanh Tươi Mát",
    isFeatured: true,
    image: "./images/limone-spray.webp",
    shortDesc: "Đánh bay dầu mỡ cứng đầu kết hợp hương chanh tươi mát, khử sạch mùi tanh thức ăn nhà bếp tức thì.",
    tagline: "Sạch bong dầu mỡ – Thơm ngát hương chanh",
    features: [
      "Sức mạnh tẩy dầu mỡ siêu cấp tương đương phiên bản Marseille",
      "Bổ sung tinh chất chanh giúp khử sạch mùi tanh hải sản, thịt cá, ẩm mốc",
      "Hoạt động cực mạnh trên bề mặt inox, gốm sứ, kính, kiềng bếp và vải",
      "Đem lại hương thơm thanh khiết sảng khoái cho không gian nấu nướng"
    ],
    surfaces: [
      "Thép không gỉ (Inox)",
      "Bếp gas, bếp điện, bếp từ",
      "Lò vi sóng, lò nướng, nồi chiên không dầu",
      "Bàn ăn, bồn rửa chén, gạch ốp tường bếp",
      "Vải và tạp dề bám mùi dầu mỡ"
    ],
    dirtTypes: ["Dầu mỡ động thực vật", "Mùi tanh thức ăn nồng nặc", "Vết bám khét vàng ố"],
    instructions: "Xịt trực tiếp lên vết dầu mỡ, để vài giây rồi dùng khăn ẩm lau sạch. Không cần chà mạnh.",
    specifications: {
      sku: "CHANTE-LIMO-600",
      type: "Chai xịt tạo bọt",
      volume: "600 ml",
      packaging: "Chai xịt công thái học có van khóa"
    },
    en: {
      title: "Chanteclair Universal Degreaser Spray - Fresh Lemon",
      categoryName: "Universal Degreasers",
      volume: "600 ml Spray Bottle",
      scent: "Fresh Mediterranean Lemon",
      origin: "100% Made & Imported from Italy",
      badge: "Fresh Lemon Scent",
      shortDesc: "Eliminates tough grease with refreshing Italian lemon extract that instantly neutralizes kitchen food odors.",
      tagline: "Spotless grease removal – Refreshing lemon scent",
      features: [
        "Super-powerful degreasing action matching the classic Marseille formula",
        "Enriched with lemon essence to neutralize fish, meat, and damp odors",
        "Effective on stainless steel, ceramics, glass, stove grates, and textiles",
        "Leaves a crisp, clean Mediterranean citrus fragrance in your kitchen"
      ],
      surfaces: [
        "Stainless Steel (Inox)",
        "Gas, Electric & Induction Stoves",
        "Microwaves, Ovens & Air Fryers",
        "Dining Tables, Sinks & Kitchen Backsplashes",
        "Aprons & Kitchen Cloths"
      ],
      dirtTypes: ["Animal & vegetal fats", "Strong food odors", "Yellowed burnt grease"],
      instructions: "Spray directly onto grease stains, wait a few seconds, and wipe clean with a damp cloth. No hard scrubbing required.",
      specifications: {
        sku: "CHANTE-LIMO-600",
        type: "Foam Trigger Spray",
        volume: "600 ml",
        packaging: "Ergonomic spray bottle with safety lock"
      }
    }
  },
  {
    id: "limone-refill",
    title: "Túi Nạp Refill Tẩy Dầu Mỡ Chanteclair - Hương Chanh",
    italianName: "Sgrassatore Universale Limone Refill",
    category: "degreaser",
    categoryName: "Chất Tẩy Dầu Mỡ Đa Năng",
    volume: "Túi refill 600 ml",
    capacity: "600ml",
    scent: "Hương chanh tươi mát",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Kinh Tế & Xanh",
    isFeatured: false,
    image: "./images/limone-refill.webp",
    shortDesc: "Túi nạp refill hương chanh 600ml kinh tế, tiện dụng để tái sử dụng chai xịt sẵn có tại nhà.",
    tagline: "Tái nạp dễ dàng – Tiết kiệm vượt trội",
    features: [
      "Giữ nguyên 100% chất lượng tẩy dầu mỡ và hương thơm sảng khoái",
      "Giải pháp tiêu dùng thông minh, tiết kiệm tối đa ngân sách gia đình",
      "Dễ dàng chiết rót với miệng túi thiết kế thông minh",
      "Thân thiện môi trường, giảm thiểu lượng rác thải nhựa tiêu thụ"
    ],
    surfaces: ["Thép không gỉ, bếp ga, lò nướng, hút mùi, gốm sứ, vải"],
    dirtTypes: ["Dầu mỡ bếp, mảng bám dầu cháy bám dính"],
    instructions: "Rót dung dịch vào chai xịt Chanteclair hương chanh 600ml và vặn chặt đầu xịt để sử dụng tiếp.",
    specifications: {
      sku: "CHANTE-REFILL-LIMO-600",
      type: "Túi nạp Eco",
      volume: "600 ml",
      packaging: "Túi nạp tiện lợi chống đổ tràn"
    },
    en: {
      title: "Chanteclair Universal Degreaser Refill - Fresh Lemon",
      categoryName: "Universal Degreasers",
      volume: "600 ml Refill Pouch",
      scent: "Fresh Lemon",
      origin: "100% Made & Imported from Italy",
      badge: "Eco & Smart Choice",
      shortDesc: "Economical 600ml lemon degreaser refill pouch designed for easy reuse of your home spray bottle.",
      tagline: "Easy refill – Smart household savings",
      features: [
        "100% original degreasing strength and crisp lemon fragrance",
        "Smart budget-friendly solution for daily home cleaning",
        "Spill-free pouring spout for quick refilling",
        "Eco-conscious packaging significantly reducing single-use plastic"
      ],
      surfaces: ["Stainless steel, gas stoves, ovens, hoods, ceramics, fabrics"],
      dirtTypes: ["Kitchen grease, burnt-on cooking deposits"],
      instructions: "Pour the liquid into your 600ml Chanteclair Lemon spray bottle and tighten the trigger head.",
      specifications: {
        sku: "CHANTE-REFILL-LIMO-600",
        type: "Eco Refill Pouch",
        volume: "600 ml",
        packaging: "Anti-spill easy-pour pouch"
      }
    }
  },

  // 2. NHÓM XÀ PHÒNG GIẶT LỎNG & XỬ LÝ TRƯỚC KHI GIẶT (GIẶT XẢ)
  {
    id: "muschio-bianco-laundry",
    title: "Xà Phòng Giặt Lỏng Chanteclair Xạ Hương Trắng (1.5L)",
    italianName: "Sapone da Bucato Muschio Bianco (1.5L)",
    category: "laundry",
    categoryName: "Xà Phòng Giặt Lỏng Cao Cấp",
    volume: "Can 1.5L (50 lần giặt)",
    capacity: "1.5L",
    scent: "Xạ Hương Trắng (Muschio Bianco) quý phái",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Công Thức Mới Cực Mạnh",
    isFeatured: true,
    image: "./images/muschio-bianco-laundry.webp",
    shortDesc: "Dành cho vải mỏng manh, cotton, len cashmere, diệt khuẩn và giữ hương thơm tự nhiên.",
    tagline: "«Mạnh mẽ trên vết bẩn – Nâng niu sợi vải»",
    features: [
      "Công thức Nuovo Più Potente tăng cường sức mạnh đánh bay vết ố mồ hôi, thức ăn",
      "Chuyên biệt cho vải mỏng manh, cotton cao cấp, vải lanh, len và cashmere",
      "Nắp định lượng độc quyền có dập nổi logo chú gà trống định lượng chính xác",
      "Lưu lại hương thơm Xạ Hương Trắng quý phái, thanh tao suốt cả ngày dài"
    ],
    surfaces: [
      "Vải cotton, vải thun cao cấp",
      "Vải lanh (Linen), vải sợi tự nhiên",
      "Len dệt kim và Cashmere mỏng manh",
      "Quần áo Jeans và vải sợi tổng hợp",
      "Thích hợp cả giặt tay và giặt máy"
    ],
    dirtTypes: ["Vết mồ hôi ố vàng", "Vết bẩn sinh học", "Bụi bẩn bám sợi vải"],
    instructions: "Dùng 1 nắp (khoảng 60ml) cho 2.5kg quần áo khô hoặc 50ml cho 10L nước giặt tay. Đồ bẩn nhiều có thể tăng liều lượng.",
    specifications: {
      sku: "CHANTE-LAUN-MB-1500",
      type: "Nước giặt xà phòng đậm đặc",
      volume: "1.5 L (Định mức 50 lần giặt tiêu chuẩn)",
      packaging: "Chai quai cầm chắc chắn có nắp định lượng thông minh"
    },
    en: {
      title: "Chanteclair Liquid Laundry Soap - White Musk (1.5L)",
      categoryName: "Premium Liquid Laundry Soap",
      volume: "1.5L Bottle (50 Washes)",
      scent: "Noble White Musk (Muschio Bianco)",
      origin: "100% Made & Imported from Italy",
      badge: "New Stronger Formula",
      shortDesc: "Specially crafted for delicate garments, cotton, wool & cashmere; sanitizes and leaves a lasting natural fragrance.",
      tagline: "«Tough on stains – Gentle on delicate fibers»",
      features: [
        "Nuovo Più Potente boosted formula removes sweat and food stains effortlessly",
        "Ideal for delicates, fine cotton, linen, knit wool, and cashmere",
        "Signature Rooster embossed dosing cap for accurate laundry measurement",
        "Infuses fabrics with sophisticated, long-lasting Italian White Musk scent"
      ],
      surfaces: [
        "Cotton & Fine Jersey",
        "Linen & Natural Fibers",
        "Wool & Delicate Cashmere",
        "Denim & Synthetic Blends",
        "Suitable for both Hand & Machine Wash"
      ],
      dirtTypes: ["Yellow sweat stains", "Organic stains", "Embedded fabric dust"],
      instructions: "Use 1 cap (approx. 60ml) per 2.5kg of dry laundry, or 50ml in 10L of water for hand washing.",
      specifications: {
        sku: "CHANTE-LAUN-MB-1500",
        type: "Concentrated Liquid Laundry Soap",
        volume: "1.5 L (Up to 50 standard washes)",
        packaging: "Ergonomic handle bottle with dosing cap"
      }
    }
  },
  {
    id: "lingerie-laundry",
    title: "Xà Phòng Giặt Lỏng Chanteclair Chuyên Dụng Đồ Lót (1.5L)",
    italianName: "Sapone da Bucato Lingerie (1.5L)",
    category: "laundry",
    categoryName: "Xà Phòng Giặt Lỏng Chuyên Dụng",
    volume: "Can 1.5L (50 lần giặt)",
    capacity: "1.5L",
    scent: "Hương hoa dịu nhẹ nữ tính",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Chuyên Cho Đồ Lót",
    isFeatured: false,
    image: "./images/lingerie-laundry.webp",
    shortDesc: "Công thức dịu nhẹ bảo vệ sợi vải nhạy cảm, diệt khuẩn tối ưu, dành riêng cho nội y và đồ em bé.",
    tagline: "Kháng khuẩn dịu êm – Bảo vệ đồ lót mỏng manh",
    features: [
      "Bào chế riêng cho đồ lót, váy lụa, ren, satin và đồ em bé sơ sinh",
      "Kháng khuẩn vượt trội, làm sạch sâu vết bẩn sinh học tế nhị mà không gây ngứa ngáy",
      "Bảo toàn độ đàn hồi của mút ngực, sợi thun ren co giãn và độ mềm của lụa",
      "Đạt chuẩn an toàn da liễu châu Âu, tuyệt đối không gây kích ứng vùng nhạy cảm"
    ],
    surfaces: [
      "Đồ lót mỏng manh (Lingerie)",
      "Đồ ren, tơ tằm, lụa satin cao cấp",
      "Quần áo trẻ sơ sinh và trẻ nhỏ",
      "Váy ngủ nhung và vải sheer nhạy cảm"
    ],
    dirtTypes: ["Vết bẩn sinh học tế nhị", "Vết mồ hôi dầu nhờn cơ thể"],
    instructions: "Hòa 1/2 đến 1 nắp vào chậu nước giặt tay, ngâm nhẹ 5 phút rồi bóp nhẹ nhàng và xả sạch với nước.",
    specifications: {
      sku: "CHANTE-LAUN-LING-1500",
      type: "Nước giặt chuyên biệt Lingerie",
      volume: "1.5 L (50 lần giặt)",
      packaging: "Chai tone hồng tinh tế nắp định lượng cao cấp"
    },
    en: {
      title: "Chanteclair Liquid Laundry Soap - Lingerie & Delicates (1.5L)",
      categoryName: "Specialty Laundry Soap",
      volume: "1.5L Bottle (50 Washes)",
      scent: "Soft Feminine Floral",
      origin: "100% Made & Imported from Italy",
      badge: "For Lingerie & Silk",
      shortDesc: "Gentle hypoallergenic formula protecting delicate fibers with deep hygiene care for lingerie and baby clothes.",
      tagline: "Gentle hygiene – Protects your finest delicates",
      features: [
        "Tailored specifically for lingerie, silk, lace, satin, and newborn clothes",
        "Effective hygienic cleansing of intimate organic stains without residue",
        "Preserves elasticity of lace trim, bra padding, and natural silk softness",
        "Dermatologically tested to European standards for sensitive skin"
      ],
      surfaces: [
        "Delicate Lingerie & Undergarments",
        "Lace, Silk & Satin Garments",
        "Baby & Newborn Clothing",
        "Sheer & Fine Knitwear"
      ],
      dirtTypes: ["Intimate biological stains", "Body oils & perspiration"],
      instructions: "Dissolve 1/2 to 1 cap into a basin for hand washing, soak gently for 5 minutes, press lightly, and rinse clean.",
      specifications: {
        sku: "CHANTE-LAUN-LING-1500",
        type: "Lingerie Specialty Laundry Soap",
        volume: "1.5 L (50 Washes)",
        packaging: "Signature pink bottle with precision dosing cap"
      }
    }
  },
  {
    id: "colli-polsini",
    title: "Xịt Tẩy Cổ & Tay Áo Chanteclair Extra Power (500ml)",
    italianName: "Pretrattante Colli & Polsini Extra Power",
    category: "laundry",
    categoryName: "Dòng Xử Lý Trước Khi Giặt",
    volume: "Chai xịt 500 ml",
    capacity: "500ml",
    scent: "Hương hoa cỏ thanh khiết",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Sạch Ngay Lần Giặt Đầu",
    isFeatured: true,
    image: "./images/colli-polsini.webp",
    shortDesc: "Xịt tẩy cổ và tay áo Extra Power (500ml) - sạch vết mồ hôi, mỹ phẩm từ lần giặt đầu.",
    tagline: "«Hiệu quả vượt trội ngay từ lần giặt đầu tiên»",
    features: [
      "Công thức Extra Power đánh bật vết ố vàng mồ hôi, vệt son phấn, kem chống nắng",
      "Hiệu quả tức thì ngay cả khi giặt với nước lạnh ở nhiệt độ thấp",
      "Bảo vệ 100% màu sắc và kết cấu sợi vải trắng cũng như vải màu",
      "Đầu vòi xịt chính xác trực tiếp vào viền cổ áo và cổ tay áo sơ mi"
    ],
    surfaces: [
      "Cổ áo & cổ tay áo sơ mi công sở",
      "Vùng nách áo thun bị ố vàng mồ hôi",
      "Váy áo dính vệt son môi, mỹ phẩm",
      "Vải cotton, vải thun, vải lanh, sợi tổng hợp"
    ],
    dirtTypes: ["Vết ố mồ hôi dầu nhờn", "Vết trang điểm (son, cushion, phấn)", "Vết bẩn cổ tay cọ xát"],
    instructions: "Xịt trực tiếp lên cổ áo hoặc vết bẩn, để hoạt chất thẩm thấu trong 5 phút (không để khô), sau đó cho vào máy giặt hoặc giặt tay bình thường.",
    specifications: {
      sku: "CHANTE-PRETRAT-500",
      type: "Chai xịt tiền xử lý vết bẩn",
      volume: "500 ml",
      packaging: "Vòi xịt định hướng giọt chính xác"
    },
    en: {
      title: "Chanteclair Collar & Cuff Stain Remover Extra Power (500ml)",
      categoryName: "Pre-Treatment Stain Removers",
      volume: "500 ml Spray Bottle",
      scent: "Fresh Clean Floral",
      origin: "100% Made & Imported from Italy",
      badge: "Works on First Wash",
      shortDesc: "Extra Power collar & cuff pre-treatment spray (500ml) — removes sweat and makeup stains from the very first wash.",
      tagline: "«Effective from the very first wash»",
      features: [
        "Extra Power enzymes break down yellow sweat, lipstick, foundation, and sunscreen",
        "Works rapidly even in cold-water or low-temperature wash cycles",
        "100% safe for both crisp white shirts and colored garments",
        "Targeted spray nozzle reaches collar creases and sleeve cuffs effortlessly"
      ],
      surfaces: [
        "Dress Shirt Collars & Cuffs",
        "Underarm Sweat Stains on Tees",
        "Makeup & Lipstick Marks on Dresses",
        "Cotton, Linen, Jersey & Synthetics"
      ],
      dirtTypes: ["Sweat & sebum stains", "Cosmetics & makeup", "Friction grime on cuffs"],
      instructions: "Spray directly onto the collar, cuff, or stain, leave for up to 5 minutes (do not let dry), then wash as usual.",
      specifications: {
        sku: "CHANTE-PRETRAT-500",
        type: "Pre-Treatment Stain Remover Spray",
        volume: "500 ml",
        packaging: "Targeted precision trigger spray"
      }
    }
  },
  {
    id: "sapone-marsiglia-cube",
    title: "Xà Phòng Cục Marseille Truyền Thống Chanteclair (300g)",
    italianName: "Sapone da Bucato Marseille Cube (300g)",
    category: "laundry",
    categoryName: "Dòng Xử Lý Trước Khi Giặt",
    volume: "Cục 300 g",
    capacity: "300g",
    scent: "Xà phòng Marseille tự nhiên nguyên bản",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Di Sản Từ Năm 1900",
    isFeatured: false,
    image: "./images/sapone-marsiglia-cube.webp",
    shortDesc: "Xà phòng cục Marseille truyền thống (300g) - tẩy vết bẩn cứng đầu trên vải trắng & màu.",
    tagline: "Di sản xà phòng Marseille truyền thống Ý",
    features: [
      "Công thức nguyên bản có nguồn gốc tự nhiên, không gây kích ứng da",
      "Tẩy sạch vết bẩn cứng đầu trên vải trắng và vải màu mà không hại sợi vải",
      "Khắc phục xuất sắc các vết dầu mỡ, máu, vết bẩn đồ ăn dính trên quần áo",
      "Hương thơm xà phòng Marseille mộc mạc, sạch sẽ tinh tươm dễ chịu"
    ],
    surfaces: [
      "Vải trắng và quần áo màu",
      "Vải cotton, linen, jeans, vải tổng hợp",
      "Giày vải, khăn trải bàn, khăn ăn",
      "Đồ sơ sinh và tã vải em bé"
    ],
    dirtTypes: ["Vết bẩn cứng đầu lâu ngày", "Vết máu, dầu nhớt, thức ăn dính vải"],
    instructions: "Làm ướt vết bẩn và chà trực tiếp bánh xà phòng Marseille lên vùng cần xử lý. Vò nhẹ rồi giặt lại với nước hoặc cho vào máy giặt.",
    specifications: {
      sku: "CHANTE-SOAP-CUBE-300",
      type: "Bánh xà phòng hình khối truyền thống",
      volume: "300 g",
      packaging: "Khối lập phương dập chìm con dấu Chanteclair chính hãng"
    },
    en: {
      title: "Chanteclair Traditional Marseille Solid Soap Cube (300g)",
      categoryName: "Pre-Treatment Solid Soap",
      volume: "300 g Cube",
      scent: "Authentic Natural Marseille Soap",
      origin: "100% Made & Imported from Italy",
      badge: "Heritage Since 1900",
      shortDesc: "Authentic Marseille laundry soap bar (300g) — removes tough stains on white and colored fabrics naturally.",
      tagline: "Traditional Italian Marseille Soap Heritage",
      features: [
        "Authentic naturally derived formula, gentle and non-irritating on skin",
        "Removes tough stains on whites and colors without damaging fibers",
        "Highly effective against food grease, blood, mud, and collar grime",
        "Clean, comforting classic Marseille soap fragrance"
      ],
      surfaces: [
        "White & Colored Garments",
        "Cotton, Linen, Denim & Synthetics",
        "Canvas Sneakers & Table Linens",
        "Baby Clothes & Cloth Diapers"
      ],
      dirtTypes: ["Stubborn aged stains", "Food oil, blood & mud marks"],
      instructions: "Wet the stained area, rub the Marseille soap cube directly onto the stain, lather lightly, then rinse or machine wash.",
      specifications: {
        sku: "CHANTE-SOAP-CUBE-300",
        type: "Traditional Laundry Soap Bar",
        volume: "300 g",
        packaging: "Stamped authentic Chanteclair Marseille cube"
      }
    }
  },

  // 3. NHÓM NƯỚC RỬA CHÉN ĐẬM ĐẶC (DISHWASHING DETERGENTS)
  {
    id: "piatti-arancia",
    title: "Nước Rửa Chén Đậm Đặc Chanteclair Cam & Quýt (500ml)",
    italianName: "Piatti Concentrato Arancia & Mandarino",
    category: "dish",
    categoryName: "Nước Rửa Chén Đậm Đặc",
    volume: "Chai 500 ml",
    capacity: "500ml",
    scent: "Hương cam & quýt thơm ngọt tự nhiên",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "An Toàn Cho Da Tay",
    isFeatured: true,
    image: "./images/piatti-arancia.webp",
    shortDesc: "Tẩy dầu mỡ sâu, an toàn cho da tay (đã kiểm nghiệm da liễu), dùng cho bát đĩa thủy tinh, thép không gỉ, gốm sứ.",
    tagline: "«Rửa sạch kin kít – Mềm mại da tay»",
    features: [
      "Công thức đậm đặc Ultra Sgrassante tẩy dầu mỡ sâu trên xoong chảo nhiều mỡ",
      "Dễ xả sạch bọt, không để lại màng nhớt hay vệt ố trên đồ thủy tinh, pha lê",
      "Đã được kiểm nghiệm da liễu (Dermatologically Tested), tuyệt đối êm dịu cho da tay",
      "Hương thơm cam quýt tự nhiên thơm ngát lan tỏa khắp gian bếp"
    ],
    surfaces: [
      "Bát đĩa chén sứ gia đình",
      "Ly tách thủy tinh, bình pha lê",
      "Thép không gỉ (Inox), nồi niêu chảo chiên",
      "Hộp nhựa thực phẩm dầu mỡ"
    ],
    dirtTypes: ["Dầu mỡ chiên rán bám chặt", "Mảng thức ăn khô bám", "Mùi tanh dầu mỡ"],
    instructions: "Chỉ cần 5ml (khoảng 2 thìa cà phê) cho 5 lít nước hoặc nhỏ vài giọt trực tiếp lên miếng rửa chén tạo bọt, rửa sạch rồi tráng lại với nước.",
    specifications: {
      sku: "CHANTE-DISH-ARAN-500",
      type: "Gel rửa chén đậm đặc",
      volume: "500 ml",
      packaging: "Chai nắp bật định lượng chống nhỏ giọt"
    },
    en: {
      title: "Chanteclair Concentrated Dishwashing Liquid - Orange & Mandarin (500ml)",
      categoryName: "Concentrated Dishwashing",
      volume: "500 ml Bottle",
      scent: "Sweet Natural Orange & Mandarin",
      origin: "100% Made & Imported from Italy",
      badge: "Gentle on Hands",
      shortDesc: "Deep-degreasing concentrated dish liquid, dermatologically tested for hands — ideal for glass, steel, and porcelain.",
      tagline: "«Squeaky clean dishes – Soft on hands»",
      features: [
        "Ultra Sgrassante concentrated gel lifts heavy cooking grease fast",
        "Rinses cleanly with zero cloudy film on crystal glassware and stainless steel",
        "Dermatologically tested formula stays soft and gentle on bare hands",
        "Uplifting natural Italian orange & mandarin aroma"
      ],
      surfaces: [
        "Porcelain Plates & Bowls",
        "Crystal & Glassware",
        "Stainless Steel Pots & Pans",
        "Greasy Plastic Food Containers"
      ],
      dirtTypes: ["Heavy frying grease", "Dried food residues", "Cooking oil odors"],
      instructions: "Dilute 5ml in 5L of water or apply a few drops directly onto a damp sponge, wash, and rinse thoroughly.",
      specifications: {
        sku: "CHANTE-DISH-ARAN-500",
        type: "Concentrated Dishwashing Gel",
        volume: "500 ml",
        packaging: "Flip-top precision dosing bottle"
      }
    }
  },
  {
    id: "piatti-lime",
    title: "Nước Rửa Chén Đậm Đặc Chanteclair Chanh Xanh & Gừng (500ml)",
    italianName: "Piatti Concentrato Lime & Zenzero",
    category: "dish",
    categoryName: "Nước Rửa Chén Đậm Đặc",
    volume: "Chai 500 ml",
    capacity: "500ml",
    scent: "Hương chanh xanh sảng khoái & gừng ấm khử tanh",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Khử Tanh Hải Sản",
    isFeatured: false,
    image: "./images/piatti-lime.webp",
    shortDesc: "Công thức kết hợp chanh xanh và gừng giúp khử mùi tanh hải sản tức thì, sạch bong sáng bóng.",
    tagline: "Khử sạch mùi tanh – Sạch bong sáng bóng",
    features: [
      "Khử mùi tanh nồng của hải sản, mắm tôm, tỏi ớt ngay lần rửa đầu tiên",
      "Tẩy sạch sâu lớp mỡ bám dính trên bát đĩa thủy tinh, gốm sứ và kim loại",
      "Đã kiểm nghiệm da liễu châu Âu an toàn, không khô rát tay sau khi rửa",
      "Dễ xả trôi nhanh chóng với nước, tiết kiệm nước tối đa"
    ],
    surfaces: [
      "Bát đĩa gốm sứ cao cấp",
      "Ly cốc thủy tinh",
      "Nồi chảo thép không gỉ",
      "Dao kéo và thớt gỗ làm cá thịt"
    ],
    dirtTypes: ["Mùi tanh hải sản tanh nồng", "Dầu mỡ gia vị cay nồng"],
    instructions: "Nhỏ một lượng nhỏ lên bọt biển ẩm, chà đều lên bát đĩa rồi rửa sạch bằng nước mát.",
    specifications: {
      sku: "CHANTE-DISH-LIME-500",
      type: "Gel rửa chén đậm đặc",
      volume: "500 ml",
      packaging: "Chai 500ml nắp bật tiện lợi"
    },
    en: {
      title: "Chanteclair Concentrated Dishwashing Liquid - Lime & Ginger (500ml)",
      categoryName: "Concentrated Dishwashing",
      volume: "500 ml Bottle",
      scent: "Zesty Lime & Warm Ginger",
      origin: "100% Made & Imported from Italy",
      badge: "Odor Eliminator",
      shortDesc: "Refreshing lime and ginger formula eliminates stubborn seafood odors immediately while leaving dishes sparkling clean.",
      tagline: "Zero fishy odors – Brilliant sparkling shine",
      features: [
        "Neutralizes tough seafood, garlic, and spicy food smells in one wash",
        "Deep degreasing action safe for fine china, glassware, and cookware",
        "Dermatologically tested in Europe to protect hands from dryness",
        "Fast-rinsing formula saves water and time"
      ],
      surfaces: [
        "Fine Ceramic Dinnerware",
        "Glass Cups & Pitchers",
        "Stainless Steel Cookware",
        "Knives & Cutting Boards"
      ],
      dirtTypes: ["Strong seafood odors", "Spicy oily sauces"],
      instructions: "Apply a small drop to a wet sponge, wash cookware and dishes, then rinse clean with water.",
      specifications: {
        sku: "CHANTE-DISH-LIME-500",
        type: "Concentrated Dishwashing Gel",
        volume: "500 ml",
        packaging: "500ml bottle with flip-top cap"
      }
    }
  },

  // 4. NHÓM VỆ SINH PHÒNG TẮM & WC (BATHROOM & WC)
  {
    id: "bagno-spray",
    title: "Xịt Phòng Tắm Siêu Sáng Bóng Chanteclair Bagno Extra Brillante (625ml)",
    italianName: "Bagno Extra Brillante Spray",
    category: "bathroom",
    categoryName: "Vệ Sinh Phòng Tắm & WC",
    volume: "Chai xịt 625 ml",
    capacity: "625ml",
    scent: "Hương hoa thơm mát sảng khoái",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Bảo Vệ Lớp Mạ Crom",
    isFeatured: true,
    image: "./images/bagno-spray.webp",
    shortDesc: "Xịt phòng tắm siêu sáng bóng Bagno Extra Brillante (625ml): Loại bỏ cặn vôi, xà phòng, bảo vệ lớp mạ crom vòi sen.",
    tagline: "«Sạch cặn canxi – Sáng bóng vòi sen crom»",
    features: [
      "Đặc trị triệt để cặn vôi, cặn canxi nước cứng và cặn xà phòng tích tụ",
      "Công thức Salva Cromature chuyên biệt: Bảo vệ và làm sáng bóng lớp mạ crom vòi sen",
      "Không ăn mòn, không làm xước mờ kính phòng tắm hay bề mặt men sứ cao cấp",
      "Để lại lớp màng nano chống đọng nước và chống bám bẩn trở lại"
    ],
    surfaces: [
      "Vòi nước mạ crom, sen tắm inox",
      "Kính phòng tắm (Shower glass) bị mờ vảy canxi",
      "Bồn rửa mặt lavabo gốm sứ",
      "Bồn tắm acryl và gạch ốp tường nhà tắm"
    ],
    dirtTypes: ["Cặn vôi canxi nước cứng", "Váng cặn xà phòng", "Vết ố mờ kính tắm"],
    instructions: "Xịt trực tiếp lên bề mặt vòi nước, kính tắm hoặc chậu rửa. Để hoạt chất tác dụng trong vài giây rồi lau sạch bằng khăn ẩm hoặc tráng nước.",
    specifications: {
      sku: "CHANTE-BAGNO-625",
      type: "Dung dịch xịt chống cặn vôi",
      volume: "625 ml",
      packaging: "Chai xịt dung tích lớn 625ml chuyên nghiệp"
    },
    en: {
      title: "Chanteclair Extra Shining Bathroom Spray - Bagno Extra Brillante (625ml)",
      categoryName: "Bathroom & WC Care",
      volume: "625 ml Spray Bottle",
      scent: "Fresh Clean Floral",
      origin: "100% Made & Imported from Italy",
      badge: "Chrome-Safe Shine",
      shortDesc: "Extra Shining Bathroom Spray (625ml): effortlessly dissolves limescale and soap scum while protecting chrome faucets.",
      tagline: "«Zero limescale – Mirror-bright chrome taps»",
      features: [
        "Eliminates hard-water limescale deposits and stubborn soap scum fast",
        "Salva Cromature formula safely polishes and protects chrome-plated taps",
        "Non-corrosive on glass shower enclosures and fine bathroom porcelain",
        "Leaves a water-repellent shine that delays future water spots"
      ],
      surfaces: [
        "Chrome Taps & Stainless Shower Heads",
        "Glass Shower Doors & Mirrors",
        "Ceramic Washbasins & Bathtubs",
        "Bathroom Wall Tiles & Acrylic"
      ],
      dirtTypes: ["Hard-water limescale", "Soap scum buildup", "Cloudy water spots"],
      instructions: "Spray evenly onto bathroom fixtures, glass, or tiles. Leave for a few seconds, then rinse or wipe dry with a clean cloth.",
      specifications: {
        sku: "CHANTE-BAGNO-625",
        type: "Anti-Limescale Bathroom Spray",
        volume: "625 ml",
        packaging: "Large 625ml professional trigger bottle"
      }
    }
  },
  {
    id: "wc-disincrostante",
    title: "Xịt Bọt Hoạt Tính Tẩy Cặn WC Chanteclair Disincrostante Mousse (625ml)",
    italianName: "WC Disincrostante Mousse Spray",
    category: "bathroom",
    categoryName: "Vệ Sinh Phòng Tắm & WC",
    volume: "Chai xịt 625 ml",
    capacity: "625ml",
    scent: "Hương thơm vệ sinh diệt khuẩn tươi mát",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Xịt Ngược 360° Đột Phá",
    isFeatured: false,
    image: "./images/wc-disincrostante.webp",
    shortDesc: "Xịt bọt hoạt tính WC Disincrostante Mousse (625ml): Tẩy ố vàng, dùng được cả khi xịt ngược.",
    tagline: "«Xịt ngược 360° – Đánh bay cặn ố vàng WC»",
    features: [
      "Đầu xịt đột phá Funziona Sottosopra: Xịt được cả khi lộn ngược chai xịt",
      "Dễ dàng tiếp cận các góc khuất khó chạm tới như vành dưới bồn cầu",
      "Bọt hoạt tính Mousse bám chặt vào bề mặt dốc đứng phân rã ố vàng và cặn vôi",
      "Làm sạch toàn diện cả bên trong lòng bồn cầu và thành bồn bên ngoài"
    ],
    surfaces: [
      "Lòng bồn cầu và vành góc khuất",
      "Bệ ngồi và nắp bồn cầu",
      "Bồn tiểu nam và chân bồn cầu",
      "Gạch men sàn quanh khu vực vệ sinh"
    ],
    dirtTypes: ["Vết ố vàng bám két", "Cặn vôi nước tiểu", "Vi khuẩn & nấm mốc"],
    instructions: "Lắc đều, có thể dốc ngược chai xịt vào vành bồn cầu. Xịt bọt tuyết lên vết bẩn, để hoạt chất sủi bọt tẩy sạch trong vài phút rồi gạt nước hoặc xả sạch.",
    specifications: {
      sku: "CHANTE-WC-MOUSSE-625",
      type: "Bọt hoạt tính Mousse xịt 360 độ",
      volume: "625 ml",
      packaging: "Đầu xịt công nghệ dốc ngược Sottosopra độc quyền"
    },
    en: {
      title: "Chanteclair WC Active Foam Descaler Spray - Mousse (625ml)",
      categoryName: "Bathroom & WC Care",
      volume: "625 ml Spray Bottle",
      scent: "Hygienic Fresh Clean",
      origin: "100% Made & Imported from Italy",
      badge: "360° Upside-Down Spray",
      shortDesc: "WC Active Foam Descaler (625ml): clings to vertical surfaces to dissolve stubborn limescale and works upside down.",
      tagline: "«360° upside-down spray – Effortless WC descaling»",
      features: [
        "Innovative Funziona Sottosopra valve sprays evenly even upside down",
        "Easily reaches hidden inner toilet rims and tight corners",
        "Dense clinging mousse foam breaks down yellowing, rust, and limescale",
        "Sanitizes both inside the toilet bowl and exterior ceramic surfaces"
      ],
      surfaces: [
        "Toilet Bowl Interior & Under-Rim",
        "Toilet Seat & Lid Exterior",
        "Urinals & Bidets",
        "Restroom Ceramic Floor Tiles"
      ],
      dirtTypes: ["Stubborn yellow stains", "Limescale & mineral buildup", "Odor-causing germs"],
      instructions: "Spray the active mousse under the toilet rim (even upside down) and on dirty areas. Let sit for a few minutes, then brush or flush clean.",
      specifications: {
        sku: "CHANTE-WC-MOUSSE-625",
        type: "360° Active Descaling Mousse",
        volume: "625 ml",
        packaging: "Exclusive Sottosopra upside-down spray nozzle"
      }
    }
  },

  // 5. NHÓM NƯỚC LAU SÀN ĐA NĂNG (FLOOR DETERGENTS)
  {
    id: "pavimenti-muschio",
    title: "Nước Lau Sàn Đa Năng Chanteclair Hương Xạ Hương Trắng (750ml)",
    italianName: "Sgrassatore Grandi Superfici Pavimenti Muschio Bianco",
    category: "floor",
    categoryName: "Nước Lau Sàn Đa Năng",
    volume: "Chai 750 ml",
    capacity: "750ml",
    scent: "Hương Xạ Hương Trắng (Muschio Bianco) sang trọng",
    origin: "100% Sản xuất và nhập khẩu từ Ý",
    badge: "Không Cần Lau Lại Với Nước",
    isFeatured: true,
    image: "./images/pavimenti-muschio.webp",
    shortDesc: "Nước Lau Sàn Đa Năng (750ml) - Phiên bản: Hương Xạ Hương Trắng. Sạch bóng nhanh, không cần lau lại với nước, phù hợp gạch gres, đá hoa cương, gốm sứ.",
    tagline: "«Sạch bóng nhanh – Không cần lau lại với nước»",
    features: [
      "Công thức đặc biệt mạnh mẽ làm sạch hiệu quả các bề mặt diện tích rộng",
      "Loại bỏ cả những vết bẩn dầu mỡ cứng đầu bám dính trên mặt sàn",
      "Khô nhanh chóng (Asciuga Rapido), sạch bóng loáng không để lại vệt mờ",
      "KHÔNG CẦN LAU LẠI VỚI NƯỚC, lưu hương xạ hương trắng cao cấp cả ngày"
    ],
    surfaces: [
      "Gạch gres bóng kiếng",
      "Đá hoa cương (Granite) & đá cẩm thạch (Marble)",
      "Gạch gốm sứ tráng men",
      "Sàn đá nhân tạo cao cấp"
    ],
    dirtTypes: ["Vết dầu mỡ nhà bếp bám sàn", "Vết ố bẩn thức ăn rơi vãi", "Bụi bẩn bám dính"],
    instructions: "Pha loãng: Hòa 1 nắp (50ml) vào 5 lít nước sạch để lau sàn nhà hàng ngày. Với vết bẩn dầu mỡ cứng đầu: Đổ trực tiếp một ít dung dịch lên vết bẩn rồi dùng cây lau ẩm lau sạch.",
    specifications: {
      sku: "CHANTE-FLOOR-MB-750",
      type: "Dung dịch lau sàn đậm đặc",
      volume: "750 ml",
      packaging: "Chai quai cầm công thái học có nắp đong ml chuẩn"
    },
    en: {
      title: "Chanteclair Multi-Surface Floor Degreaser - White Musk (750ml)",
      categoryName: "Multi-Surface Floor Care",
      volume: "750 ml Bottle",
      scent: "Luxurious White Musk (Muschio Bianco)",
      origin: "100% Made & Imported from Italy",
      badge: "No Rinsing Required",
      shortDesc: "Multi-Surface Floor Cleaner (750ml) in White Musk: fast-drying, no-rinse brilliance for porcelain stoneware, granite, and ceramic tiles.",
      tagline: "«Quick-dry brilliance – No rinsing needed»",
      features: [
        "Powerful formula engineered to clean large household floor areas fast",
        "Removes sticky kitchen grease and stubborn tracked-in dirt effortlessly",
        "Fast-drying (Asciuga Rapido) finish leaves zero streaks or sticky residue",
        "NO RINSING REQUIRED — fills your home with long-lasting White Musk scent"
      ],
      surfaces: [
        "Porcelain Stoneware (Gres)",
        "Granite & Marble Floors",
        "Glazed Ceramic Tiles",
        "Engineered Stone Flooring"
      ],
      dirtTypes: ["Kitchen floor grease", "Food & drink spills", "Everyday tracked dirt"],
      instructions: "Diluted use: Add 1 cap (50ml) into 5L of water for daily mopping. For stubborn grease spots, pour directly onto the stain and wipe with a damp mop.",
      specifications: {
        sku: "CHANTE-FLOOR-MB-750",
        type: "Concentrated Floor Degreaser",
        volume: "750 ml",
        packaging: "Ergonomic handle bottle with measuring cap"
      }
    }
  }
];

export const categories = categoryDefinitions.map((cat) => ({
  ...cat,
  count: cat.id === "all"
    ? products.length
    : products.filter((p) => p.category === cat.id).length,
}));

export function getLocalizedProduct(product, language) {
  if (!product) return null;
  if (language === "en" && product.en) {
    return {
      ...product,
      ...product.en,
    };
  }
  return product;
}

export function getLocalizedCategories(language) {
  return categories.map((cat) => ({
    ...cat,
    name: language === "en" ? cat.nameEn : cat.name,
  }));
}
