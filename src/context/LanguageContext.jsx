import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  vi: {
    // Navigation & Topbar
    topbar_badge: '100% Sản Xuất Tại Ý',
    topbar_text: 'Chanteclair Việt Nam — Phân phối chính hãng chất tẩy rửa số 1 nước Ý',
    hotline_label: 'Hotline 24/7:',
    nav_home: 'TRANG CHỦ',
    nav_store: 'TẤT CẢ SẢN PHẨM',
    nav_about: 'VỀ CHÚNG TÔI',
    nav_contact: 'LIÊN HỆ',
    nav_hotline_btn: 'Hotline:',
    brand_sub: 'Ý • TỪ NĂM 1900',

    // Hero Section
    hero_badge: 'Thương Hiệu Tẩy Rửa Số 1 Nước Ý • Từ Năm 1900',
    hero_title_1: 'Chất Tẩy Dầu Mỡ',
    hero_title_accent: 'Nguyên Bản',
    hero_title_2: 'Từ Ý',
    hero_desc: 'Khám phá sức mạnh của Chanteclair (Đại Công Kê) với hơn 100 năm di sản xà phòng Marseille. Đánh bay dầu mỡ cháy khét, cặn vôi phòng tắm và vết ố quần áo chỉ trong một lần xịt.',
    hero_cta_store: 'XEM SẢN PHẨM',
    hero_cta_about: 'VỀ CHÚNG TÔI',
    hero_order_call: 'Tư vấn đặt hàng trực tiếp:',
    hero_card_made_in_italy: '100% Sản Xuất Tại Ý',
    hero_scent_label: 'Hương Marseille',
    hero_origin_note: '100% Sản Xuất Tại Ý',

    // Hero products
    hero_prod_1_name: 'Sgrassatore Universale Marsiglia',
    hero_prod_1_badge: 'TOP 1 TẠI Ý',
    hero_prod_1_cap: 'Chai xịt 600ml',
    hero_prod_1_scent: 'Hương Marseille truyền thống',
    hero_prod_1_desc: 'Đánh bay dầu mỡ cháy khét, cặn bám cứng đầu chỉ sau 1 lần xịt.',
    hero_prod_1_tag: 'Đa Năng & Bếp',

    hero_prod_2_name: 'Sgrassatore Universale Limone',
    hero_prod_2_badge: 'KHỬ MÙI TANH SỐ 1',
    hero_prod_2_cap: 'Chai xịt 600ml',
    hero_prod_2_scent: 'Chiết xuất chanh Ý thanh mát',
    hero_prod_2_desc: 'Tẩy sạch dầu mỡ và triệt tiêu hoàn toàn mùi tanh khó chịu.',
    hero_prod_2_tag: 'Khử Mùi Tanh',

    hero_prod_3_name: 'Anticalcare Bagno Spray',
    hero_prod_3_badge: 'SÁNG BÓNG SEN VÒI',
    hero_prod_3_cap: 'Chai xịt 625ml',
    hero_prod_3_scent: 'Công thức hòa tan cặn vôi 360°',
    hero_prod_3_desc: 'Đánh bóng sen vòi crôm, gương kính và gạch men sáng bóng như mới.',
    hero_prod_3_tag: 'Cặn Vôi & Kính',

    hero_prod_4_name: 'Lavatrice Muschio Bianco',
    hero_prod_4_badge: 'XẠ HƯƠNG TRẮNG Ý',
    hero_prod_4_cap: 'Can 1.75L (35 lần giặt)',
    hero_prod_4_scent: 'Xạ hương trắng quý phái',
    hero_prod_4_desc: 'Dưỡng mềm sợi vải mỏng manh, lưu hương nước hoa Ý sang trọng.',
    hero_prod_4_tag: 'Vải Mỏng & Lụa',

    // Trust Badges Strip
    trust_1_title: '100% Ý',
    trust_1_sub: 'Sản Xuất Tại Ý',
    trust_2_title: 'MARSEILLE',
    trust_2_sub: 'Xà Phòng Tự Nhiên',
    trust_3_title: 'TIÊU CHUẨN EU',
    trust_3_sub: 'Đạt Chuẩn Châu Âu',
    trust_4_title: 'AN TOÀN DA LIỄU',
    trust_4_sub: 'Kiểm Nghiệm Da Liễu',
    trust_5_title: 'SỐ 1 TẠI NƯỚC Ý',
    trust_5_sub: 'Bán Chạy Nhất',

    // Italian Essence Section
    essence_badge: 'Di Sản & Cuộc Sống Gia Đình',
    essence_title: 'Tinh Hoa Làm Sạch Chuẩn Nước Ý',
    essence_sub: 'Giải Pháp Tẩy Rửa & Chăm Sóc Gia Đình Cao Cấp • Từ Năm 1900',
    essence_p1: 'Chanteclair là thương hiệu chăm sóc và làm sạch gia đình biểu tượng của nước Ý, mang đến các giải pháp tẩy rửa đa năng đột phá, đáp ứng trọn vẹn mọi nhu cầu của các hộ gia đình hiện đại.',
    essence_p2: 'Lấy cảm hứng từ di sản xà phòng Marseille tự nhiên hơn một thế kỷ và liên tục cải tiến theo tiêu chuẩn làm sạch khắt khe ngày nay, Chanteclair là sự kết hợp hoàn hảo giữa truyền thống lâu đời, hiệu năng tẩy rửa vượt trội và sự tiện lợi trong từng khoảnh khắc chăm sóc tổ ấm.',
    essence_point1_title: 'Marseille Tự Nhiên',
    essence_point1_desc: 'Kế thừa công thức xà phòng cổ truyền an toàn, dịu nhẹ.',
    essence_point2_title: 'Hiệu Năng Vượt Trội',
    essence_point2_desc: 'Đánh bay dầu mỡ cháy khét, cặn vôi cứng đầu chỉ trong 1 lần xịt.',
    essence_point3_title: 'Gắn Kết Gia Đình',
    essence_point3_desc: 'Việc nhà trở nên nhẹ nhàng, vui vẻ và ngát hương thơm dịu nhẹ.',
    essence_btn_products: 'Xem Sản Phẩm Chanteclair',
    essence_btn_about: 'Tìm Hiểu Về Chúng Tôi',
    essence_card_title: 'Đồng Hành Cùng Mọi Tổ Ấm',
    essence_card_sub: '100% Nhập Khẩu Nguyên Kiện Từ Ý • An Toàn Sức Khỏe',
    essence_card_badge: 'Từ Năm 1900',

    // Promo Cards
    promo_bestseller: 'Bán Chạy Nhất',
    promo1_title: 'Chất Tẩy Dầu Mỡ Đa Năng',
    promo1_desc: 'Đánh bay mọi vết dầu mỡ cháy khét chỉ trong 1 lần xịt.',
    promo_white_musk: 'Xạ Hương Trắng',
    promo2_title: 'Xà Phòng Giặt Marseille',
    promo2_desc: 'Bảo vệ vải mỏng manh, lưu hương quý phái suốt 50 lần giặt.',
    promo_shine: 'Sáng Bóng Sen Vòi',
    promo3_title: 'Phòng Tắm & WC 360°',
    promo3_desc: 'Hòa tan cặn vôi canxi, vòi sen crôm và kính tắm luôn như mới.',
    promo_btn: 'XEM NGAY',

    // Identity Card Section
    identity_badge: 'Tiêu Chuẩn Toàn Cầu',
    identity_title: 'Thẻ Nhận Diện Thương Hiệu Quốc Tế Chanteclair',
    identity_sub: 'Bản Sắc Di Sản & Định Vị Chất Lượng Toàn Cầu',
    identity_countries_badge: '40+ Quốc Gia',
    identity_emblem_sub: 'Nước Ý • Từ Năm 1900 • Biểu Tượng Chú Gà Trống',
    stripe1_label: 'Định Vị Thương Hiệu',
    stripe1_title: 'Thương Hiệu Hiệu Năng Cao',
    stripe1_desc: 'Hiệu năng vượt trội được chứng thực — Luôn giữ trọn lời hứa về sức mạnh làm sạch và chất lượng hoàn hảo.',
    stripe2_label: 'Đặc Tính Cốt Lõi',
    stripe2_title: 'Siêu Mạnh Mẽ & Đa Năng Toàn Diện',
    stripe2_desc: 'Công thức bách dụng — Đánh bay mọi vết bẩn dầu mỡ cứng đầu trên mọi bề mặt vật dụng gia đình.',
    stripe3_label: 'Di Sản Độc Bản',
    stripe3_title: 'Chất Tẩy Dầu Mỡ Nguyên Bản Số 1 Nước Ý',
    stripe3_desc: 'Chất tẩy dầu mỡ nguyên bản số 1 nước Ý — Khởi nguồn từ công thức xà phòng Marseille truyền thống hơn một thế kỷ.',
    marquee_badge: 'Hiện Diện Toàn Cầu',
    marquee_title: 'Các Quốc Gia Đã Có Mặt Thương Hiệu Chanteclair',
    marquee_sub: 'Được tin dùng tại hơn 40 quốc gia trên toàn thế giới • Rê chuột để tạm dừng',

    // Featured Products
    featured_badge: 'Bộ Sưu Tập Chính Hãng',
    featured_title: 'Sản Phẩm Nổi Bật',
    featured_sub: 'Các sản phẩm được tin dùng hàng đầu tại thị trường Việt Nam',
    product_capacity_label: 'Quy cách:',
    product_contact_btn: 'Liên Hệ Đặt Hàng',
    product_detail_link: 'Xem chi tiết →',
    product_view_all_btn: 'XEM TẤT CẢ 13 SẢN PHẨM',

    // Wholesale Special Banner
    special_badge: 'Chính Sách Đại Lý & Phân Phối',
    special_title: 'Ưu Đãi Chiết Khấu Đặc Biệt Dành Cho Đại Lý & Khách Hàng Sỉ',
    special_desc: 'Hợp tác phân phối thương hiệu chất tẩy rửa số 1 nước Ý với đầy đủ hóa đơn chứng từ, chính sách bảo vệ giá và hỗ trợ bán hàng toàn diện.',
    special_call_btn: 'GỌI NGAY:',
    special_quote_btn: 'GỬI YÊU CẦU BÁO GIÁ',

    // 4 Features Bar
    feat1_title: 'Giao Hàng Toàn Quốc',
    feat1_desc: 'Đóng gói chuẩn quy cách, giao nhanh tận nơi trên toàn quốc.',
    feat2_title: '100% Chính Hãng Ý',
    feat2_desc: 'Nhập khẩu nguyên chai từ Ý, tem phụ tiếng Việt tiêu chuẩn.',
    feat3_title: 'Chiết Khấu Hấp Dẫn',
    feat3_desc: 'Giá sỉ tận gốc cho đại lý, chuỗi siêu thị và nhà hàng khách sạn.',
    feat4_title: 'Hotline Hỗ Trợ 24/7',
    feat4_desc: 'Chuyên viên tư vấn sản phẩm và giải đáp mọi thắc mắc.',

    // Footer
    footer_desc: 'Thương hiệu chất tẩy dầu mỡ nguyên bản và chăm sóc gia đình số 1 tại Ý. Di sản xà phòng Marseille hơn 100 năm mang đến hiệu quả vượt trội trên mọi bề mặt.',
    footer_check1: '✓ 100% Nhập khẩu chính ngạch từ Ý',
    footer_check2: '✓ Tem phụ tiếng Việt và hóa đơn VAT tiêu chuẩn',
    footer_quicklinks: 'Trang Chính',
    footer_categories: 'Dòng Sản Phẩm',
    footer_hotline_title: 'Hotline Đặt Hàng 24/7',
    footer_hotline_main: 'Đường dây nóng chính:',
    footer_hotline_sub: 'Hotline phụ:',
    footer_zalo: 'Zalo tư vấn:',
    footer_email: 'Email:',
    footer_copyright: '© 2026 Chanteclair Việt Nam. Phân phối chính hãng thương hiệu Chanteclair Italy.',
    footer_back_to_top: 'Lên đầu trang',

    // Store & Product Listing
    store_breadcrumb_home: 'Trang Chủ',
    store_breadcrumb_all: 'Tất Cả Sản Phẩm',
    store_search_title: 'Tìm Kiếm Sản Phẩm',
    store_search_placeholder: 'Nhập tên sản phẩm...',
    store_category_title: 'Danh Mục Sản Phẩm',
    store_filter_capacity: 'Dung Tích',
    store_sort_default: 'Mặc định',
    store_sort_asc: 'Tên A - Z',
    store_sort_desc: 'Tên Z - A',
    store_best_seller: 'Sản Phẩm Bán Chạy',
    store_no_products: 'Không tìm thấy sản phẩm phù hợp',
    store_contact_order: 'Liên Hệ Đặt Hàng',
    store_capacity_all: 'Tất cả dung tích',

    // Contact Modal
    modal_badge: 'Phân Phối Chính Hãng Từ Ý',
    modal_title_prefix: 'Đặt mua sản phẩm',
    modal_title_suffix: 'chính hãng',
    modal_desc: 'Không cần qua giỏ hàng phức tạp. Liên hệ trực tiếp nhận ưu đãi & giao hàng siêu tốc toàn quốc.',
    modal_call_now: 'GỌI NGAY TƯ VẤN',
    modal_chat_zalo: 'CHAT ZALO TƯ VẤN',
    modal_form_title: 'Hoặc để lại thông tin tư vấn nhanh',
    modal_form_name: 'Họ và tên của bạn',
    modal_form_phone: 'Số điện thoại liên hệ',
    modal_form_note: 'Ghi chú / Số lượng cần mua...',
    modal_form_submit: 'GỬI YÊU CẦU ĐẶT HÀNG',
    modal_form_success: 'Đã gửi yêu cầu thành công! Chúng tôi sẽ liên hệ lại trong ít phút.',
    modal_copy_success: 'Đã sao chép số!',
    modal_close: 'Đóng',

    // About Page
    about_header_badge: 'Thương Hiệu Di Sản Từ Ý • Từ Năm 1900',
    about_header_title: 'Về Chúng Tôi',
    about_header_desc: 'Khám phá câu chuyện thương hiệu Chanteclair và hành trình mang tiêu chuẩn làm sạch số 1 nước Ý đến hàng triệu gia đình Việt Nam.',
    about_achieve_badge: 'Thành Tựu & Cam Kết',
    about_achieve_title: 'Chìa Khóa Thành Công Của Chanteclair',
    about_card1_title: 'Chất Tẩy Dầu Mỡ Tại Ý',
    about_card1_desc: 'Thương hiệu bán chạy nhất nhiều năm liền tại thị trường Ý và Châu Âu.',
    about_card2_title: 'Sản Xuất Tại Ý',
    about_card2_desc: 'Sản xuất và đóng chai nguyên kiện tại Ý, đạt chứng nhận EU khắt khe.',
    about_card3_title: 'Quốc Gia Toàn Cầu',
    about_card3_desc: 'Được hàng triệu gia đình tại hơn 40 quốc gia tin tưởng lựa chọn.',
    about_card4_title: 'Hài Lòng Về Hiệu Quả',
    about_card4_desc: 'Đánh giá xuất sắc về khả năng đánh bật vết bẩn và hương thơm tự nhiên.',
    about_pillars_title: '4 Trụ Cột Giá Trị Cốt Lõi',
    about_pillars_sub: 'Nguyên tắc định hình mọi sản phẩm mang thương hiệu Chanteclair',
    about_pillar1_title: 'Hiệu Quả Nguyên Bản Đỉnh Cao',
    about_pillar1_desc: 'Đánh bay 4 nhóm vết bẩn chính: Dầu mỡ thực vật, dầu mỡ khoáng chất cơ khí, vết bám cháy khét và vết bẩn sinh học mà không làm mòn hỏng bề mặt vật dụng.',
    about_pillar2_title: 'An Toàn Tuyệt Đối Cho Gia Đình',
    about_pillar2_desc: 'Công thức được kiểm nghiệm da liễu nghiêm ngặt, không chứa hóa chất độc hại, thân thiện với môi trường và an toàn cho làn da khi sử dụng thường xuyên.',
    about_pillar3_title: 'Hương Thơm Nước Hoa Ý Sang Trọng',
    about_pillar3_desc: 'Lưu lại hương thơm tinh tế đặc trưng từ xà phòng Marseille truyền thống, hoa xạ hương trắng và chiết xuất cam chanh Địa Trung Hải tươi mát.',
    about_pillar4_title: '100% Sản Xuất & Nhập Khẩu Từ Ý',
    about_pillar4_desc: 'Từng sản phẩm đều được nghiên cứu, sản xuất và đóng chai nguyên kiện tại Ý theo tiêu chuẩn chất lượng Châu Âu khắt khe nhất.',
    about_cta_title: 'Trải Nghiệm Sự Khác Biệt Cùng Chanteclair Ngay Hôm Nay',
    about_cta_desc: 'Khám phá bộ sưu tập chất tẩy rửa cao cấp giúp việc chăm sóc tổ ấm trở nên dễ dàng và thư thái hơn bao giờ hết.',
    about_cta_btn_store: 'XEM TẤT CẢ SẢN PHẨM',
    about_cta_btn_contact: 'LIÊN HỆ ĐẠI LÝ & TƯ VẤN',
  },
  en: {
    // Navigation & Topbar
    topbar_badge: '100% Made in Italy',
    topbar_text: 'Chanteclair Vietnam — Official Distributor of Italy\'s No.1 Home Care Brand',
    hotline_label: 'Hotline 24/7:',
    nav_home: 'HOME',
    nav_store: 'ALL PRODUCTS',
    nav_about: 'ABOUT US',
    nav_contact: 'CONTACT',
    nav_hotline_btn: 'Hotline:',
    brand_sub: 'ITALY • DAL 1900',

    // Hero Section
    hero_badge: 'Italy’s No. 1 Cleaning Brand • Dal 1900',
    hero_title_1: 'The Original',
    hero_title_accent: 'Degreaser',
    hero_title_2: 'From Italy',
    hero_desc: 'Discover the unmatched cleaning power of Chanteclair with over 100 years of Marseille soap heritage. Eliminates stubborn burnt grease, bathroom limescale, and fabric stains in a single spray.',
    hero_cta_store: 'VIEW PRODUCTS',
    hero_cta_about: 'ABOUT US',
    hero_order_call: 'Direct order consultation:',
    hero_card_made_in_italy: '100% Made in Italy',
    hero_scent_label: 'Marseille Scent',
    hero_origin_note: '100% Made in Italy',

    // Hero products
    hero_prod_1_name: 'Sgrassatore Universale Marsiglia',
    hero_prod_1_badge: 'TOP 1 IN ITALY',
    hero_prod_1_cap: 'Spray 600ml',
    hero_prod_1_scent: 'Traditional Marseille Fragrance',
    hero_prod_1_desc: 'Cuts through stubborn grease and burnt-on grime in just 1 spray.',
    hero_prod_1_tag: 'Kitchen & Universal',

    hero_prod_2_name: 'Sgrassatore Universale Limone',
    hero_prod_2_badge: 'ODOR REMOVER NO. 1',
    hero_prod_2_cap: 'Spray 600ml',
    hero_prod_2_scent: 'Fresh Italian Lemon Extract',
    hero_prod_2_desc: 'Deep degreasing with refreshing citrus scent that neutralizes bad odors.',
    hero_prod_2_tag: 'Odor Neutralizer',

    hero_prod_3_name: 'Anticalcare Bagno Spray',
    hero_prod_3_badge: 'BRILLIANT SHINE',
    hero_prod_3_cap: 'Spray 625ml',
    hero_prod_3_scent: '360° Anti-limescale Formula',
    hero_prod_3_desc: 'Leaves chrome taps, mirrors, and shower glass crystal clear and spotless.',
    hero_prod_3_tag: 'Limescale & Glass',

    hero_prod_4_name: 'Lavatrice Muschio Bianco',
    hero_prod_4_badge: 'WHITE MUSK ITALY',
    hero_prod_4_cap: 'Bottle 1.75L (35 washes)',
    hero_prod_4_scent: 'Noble White Musk Scent',
    hero_prod_4_desc: 'Protects delicate fabrics while leaving a luxurious Italian fragrance.',
    hero_prod_4_tag: 'Delicates & Silk',

    // Trust Badges Strip
    trust_1_title: '100% ITALY',
    trust_1_sub: 'Made in Italy',
    trust_2_title: 'MARSEILLE',
    trust_2_sub: 'Natural Soap Formula',
    trust_3_title: 'EU STANDARD',
    trust_3_sub: 'European Quality Certified',
    trust_4_title: 'DERMA TESTED',
    trust_4_sub: 'Dermatologically Tested',
    trust_5_title: 'NO. 1 IN ITALY',
    trust_5_sub: 'Best Selling Brand',

    // Italian Essence Section
    essence_badge: 'Heritage & Family Life',
    essence_title: 'The Essence of Italian Cleaning',
    essence_sub: 'Versatile Cleaning & Family Care Solutions • Dal 1900',
    essence_p1: 'Chanteclair is an iconic Italian home care and cleaning brand, offering versatile cleaning solutions designed to meet the needs of modern households.',
    essence_p2: 'Inspired by the heritage of Marseille soap and developed for today’s cleaning needs, Chanteclair combines tradition, performance, and convenience in everyday home care.',
    essence_point1_title: 'Natural Marseille',
    essence_point1_desc: 'Inherited traditional authentic soap formula, safe & gentle.',
    essence_point2_title: 'High Performance',
    essence_point2_desc: 'Cuts through burnt grease and limescale in a single spray.',
    essence_point3_title: 'Family Care',
    essence_point3_desc: 'Housework becomes effortless, joyful, and pleasantly scented.',
    essence_btn_products: 'Explore Chanteclair Products',
    essence_btn_about: 'About Our Story',
    essence_card_title: 'Trusted in Every Home',
    essence_card_sub: '100% Imported From Italy • Safe & Certified',
    essence_card_badge: 'Dal 1900',

    // Promo Cards
    promo_bestseller: 'Best Seller',
    promo1_title: 'Universal Degreaser',
    promo1_desc: 'Removes stubborn burnt-on grease in a single spray.',
    promo_white_musk: 'White Musk',
    promo2_title: 'Marseille Laundry Detergent',
    promo2_desc: 'Protects delicate fabrics, keeps Italian fragrance for 50 washes.',
    promo_shine: 'Shine & Descale',
    promo3_title: 'Bathroom & WC 360°',
    promo3_desc: 'Dissolves limescale, keeps chrome faucets and glass crystal clear.',
    promo_btn: 'EXPLORE NOW',

    // Identity Card Section
    identity_badge: 'Global Standards',
    identity_title: 'Chanteclair International Identity Card',
    identity_sub: 'Brand Heritage & Global Quality Positioning',
    identity_countries_badge: '40+ Countries',
    identity_emblem_sub: 'Italy • Dal 1900 • The Rooster Heritage',
    stripe1_label: 'Positioning',
    stripe1_title: 'Performance Brand',
    stripe1_desc: 'Proven superior effectiveness — Delivering on the promise of pure cleaning power and exceptional quality.',
    stripe2_label: 'Key Attributes',
    stripe2_title: 'Super Powerful & Universal',
    stripe2_desc: 'Multi-purpose formula — Cuts through grease and stubborn dirt across all household surfaces.',
    stripe3_label: 'Unique Heritage',
    stripe3_title: 'The Original Degreaser',
    stripe3_desc: 'The authentic original degreaser — Rooted in over a century of traditional Marseille soapmaking.',
    marquee_badge: 'Global Presence',
    marquee_title: 'Countries Where Chanteclair Is Established',
    marquee_sub: 'Trusted in more than 40 countries worldwide • Hover to pause',

    // Featured Products
    featured_badge: 'Authentic Collection',
    featured_title: 'Featured Products',
    featured_sub: 'Top trusted products for households and businesses',
    product_capacity_label: 'Specification:',
    product_contact_btn: 'Order & Inquire',
    product_detail_link: 'View Details →',
    product_view_all_btn: 'VIEW ALL 13 PRODUCTS',

    // Wholesale Special Banner
    special_badge: 'Wholesale & Dealer Policy',
    special_title: 'Special Wholesale Discount For Dealers & Wholesalers',
    special_desc: 'Partner to distribute Italy\'s No.1 cleaning brand with full certification, price protection policy, and comprehensive sales support.',
    special_call_btn: 'CALL NOW:',
    special_quote_btn: 'REQUEST A QUOTE',

    // 4 Features Bar
    feat1_title: 'Nationwide Delivery',
    feat1_desc: 'Secure packaging, fast delivery to your door nationwide.',
    feat2_title: '100% Genuine Italy',
    feat2_desc: 'Imported directly from Italy, compliant labels & certification.',
    feat3_title: 'Attractive Discount',
    feat3_desc: 'Direct wholesale prices for retailers, supermarkets, and hotels.',
    feat4_title: '24/7 Hotline Support',
    feat4_desc: 'Professional product consultants ready to answer all inquiries.',

    // Footer
    footer_desc: 'Italy’s No. 1 authentic degreaser and household care brand. Over 100 years of Marseille soap heritage delivering outstanding performance on all surfaces.',
    footer_check1: '✓ 100% Officially imported from Italy',
    footer_check2: '✓ Standard certification and full VAT invoices',
    footer_quicklinks: 'Quick Links',
    footer_categories: 'Product Lines',
    footer_hotline_title: '24/7 Order Hotline',
    footer_hotline_main: 'Primary Hotline:',
    footer_hotline_sub: 'Secondary Hotline:',
    footer_zalo: 'Zalo Support:',
    footer_email: 'Email:',
    footer_copyright: '© 2026 Chanteclair Vietnam. Official distributor of Chanteclair Italy.',
    footer_back_to_top: 'Back to top',

    // Store & Product Listing
    store_breadcrumb_home: 'Home',
    store_breadcrumb_all: 'All Products',
    store_search_title: 'Search Products',
    store_search_placeholder: 'Search products...',
    store_category_title: 'Categories',
    store_filter_capacity: 'Capacity',
    store_sort_default: 'Default',
    store_sort_asc: 'Name: A - Z',
    store_sort_desc: 'Name: Z - A',
    store_best_seller: 'Best Sellers',
    store_no_products: 'No products found matching your filter',
    store_contact_order: 'Order & Inquire',
    store_capacity_all: 'All sizes',

    // Contact Modal
    modal_badge: 'Official Italian Import',
    modal_title_prefix: 'Order genuine',
    modal_title_suffix: 'directly',
    modal_desc: 'No complex shopping cart needed. Contact directly for wholesale pricing and express nationwide delivery.',
    modal_call_now: 'CALL FOR CONSULTATION',
    modal_chat_zalo: 'CHAT VIA ZALO',
    modal_form_title: 'Or leave your contact for quick assistance',
    modal_form_name: 'Your full name',
    modal_form_phone: 'Phone number',
    modal_form_note: 'Notes / Desired quantity...',
    modal_form_submit: 'SUBMIT ORDER REQUEST',
    modal_form_success: 'Request submitted successfully! We will contact you shortly.',
    modal_copy_success: 'Phone copied!',
    modal_close: 'Close',

    // About Page
    about_header_badge: 'Heritage Italian Brand • Dal 1900',
    about_header_title: 'About Us',
    about_header_desc: 'Discover the Chanteclair brand story and our journey bringing Italy’s No. 1 cleaning standards to Vietnamese homes.',
    about_achieve_badge: 'Milestones & Commitments',
    about_achieve_title: 'The Keys To Chanteclair’s Success',
    about_card1_title: 'Degreaser in Italy',
    about_card1_desc: 'Best-selling brand for consecutive years across Italy and Europe.',
    about_card2_title: 'Made in Italy',
    about_card2_desc: 'Manufactured and bottled in Italy under strict European standards.',
    about_card3_title: 'Countries Worldwide',
    about_card3_desc: 'Trusted by millions of families across more than 40 countries.',
    about_card4_title: 'Satisfaction Rate',
    about_card4_desc: 'Outstanding ratings for cleaning efficacy and authentic fragrance.',
    about_pillars_title: '4 Core Value Pillars',
    about_pillars_sub: 'Guiding principles behind every Chanteclair product',
    about_pillar1_title: 'Peak Original Effectiveness',
    about_pillar1_desc: 'Eliminates 4 main grease types: vegetable grease, mechanical mineral grease, burnt residues, and organic dirt without damaging surfaces.',
    about_pillar2_title: 'Absolute Family Safety',
    about_pillar2_desc: 'Dermatologically tested formulas, free of harsh toxins, eco-friendly, and completely safe for frequent household use.',
    about_pillar3_title: 'Luxurious Italian Fragrances',
    about_pillar3_desc: 'Leaves signature elegant scents from authentic Marseille soap, noble white musk, and sunny Mediterranean citrus extracts.',
    about_pillar4_title: '100% Made & Bottled in Italy',
    about_pillar4_desc: 'Every single product is formulated, manufactured, and bottled in Italy according to the highest European standards.',
    about_cta_title: 'Experience The Chanteclair Difference Today',
    about_cta_desc: 'Explore our collection of premium Italian cleaners that make household care easier, faster, and more enjoyable than ever.',
    about_cta_btn_store: 'VIEW ALL PRODUCTS',
    about_cta_btn_contact: 'DEALER INQUIRY & CONTACT',
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('chanteclair_lang') || 'vi';
  });

  useEffect(() => {
    localStorage.setItem('chanteclair_lang', language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.vi[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'vi',
      setLanguage: () => {},
      t: (key) => translations.vi[key] || key
    };
  }
  return context;
}
