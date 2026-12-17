import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  vi: {
    // Navigation & Topbar
    topbar_badge: '100% Sản Xuất Tại Ý',
    topbar_text: 'Chanteclair Việt Nam — Phân phối chính hãng chất tẩy rửa số 1 nước Ý',
    hotline_label: 'Hotline 24/7:',
    nav_home: 'Trang chủ',
    nav_store: 'Tất cả sản phẩm',
    nav_about: 'Về chúng tôi',
    nav_contact: 'Liên hệ',
    nav_hotline_btn: 'Hotline:',
    brand_sub: 'Ý • TỪ NĂM 1900',

    // Hero Section
    hero_badge: 'Chanteclair • Từ năm 1900',
    hero_prod_1_title: 'Chất Tẩy Dầu Mỡ',
    hero_prod_1_accent: 'Nguyên Bản',
    hero_prod_1_end: 'Từ Ý',
    hero_prod_1_desc: 'Đánh bay dầu mỡ cháy khét, cặn bám cứng đầu chỉ sau 1 lần xịt.',
    hero_prod_2_title: 'Sạch Dầu Mỡ,',
    hero_prod_2_accent: 'Thơm Mát',
    hero_prod_2_end: 'Hương Chanh',
    hero_prod_2_desc: 'Làm sạch vết dầu mỡ trên bếp và để lại hương chanh tươi mát.',
    hero_prod_3_title: 'Phòng Tắm',
    hero_prod_3_accent: 'Sạch Bóng,',
    hero_prod_3_end: 'Sáng Như Mới',
    hero_prod_3_desc: 'Giúp loại bỏ cặn xà phòng và cặn vôi trên vòi nước, kính và gạch men.',
    hero_prod_4_title: 'Sạch Áo Quần,',
    hero_prod_4_accent: 'Dịu Thơm',
    hero_prod_4_end: 'Xạ Hương',
    hero_prod_4_desc: 'Giúp giặt sạch vết bẩn trên quần áo, lưu lại hương xạ hương trắng dịu nhẹ.',
    hero_cta_store: 'Xem sản phẩm',
    hero_cta_about: 'Về chúng tôi',
    hero_order_call: 'Tư vấn đặt hàng trực tiếp:',
    hero_card_made_in_italy: '100% Sản Xuất Tại Ý',
    hero_scent_label: 'Hương Marseille',
    hero_origin_note: '100% Sản Xuất Tại Ý',

    // Hero products
    hero_prod_1_name: 'Sgrassatore Universale Marsiglia',
    hero_prod_1_badge: 'TOP 1 TẠI Ý',
    hero_prod_1_cap: 'Chai xịt 600ml',
    hero_prod_1_scent: 'Hương Marseille truyền thống',
    hero_prod_1_tag: 'Đa Năng & Bếp',

    hero_prod_2_name: 'Sgrassatore Universale Limone',
    hero_prod_2_badge: 'KHỬ MÙI TANH SỐ 1',
    hero_prod_2_cap: 'Chai xịt 600ml',
    hero_prod_2_scent: 'Chiết xuất chanh Ý thanh mát',
    hero_prod_2_tag: 'Khử Mùi Tanh',

    hero_prod_3_name: 'Anticalcare Bagno Spray',
    hero_prod_3_badge: 'SÁNG SẠCH NHƯ MỚI',
    hero_prod_3_cap: 'Chai xịt 625ml',
    hero_prod_3_scent: 'Công thức hòa tan cặn vôi 360°',
    hero_prod_3_tag: 'Cặn Vôi & Kính',

    hero_prod_4_name: 'Lavatrice Muschio Bianco',
    hero_prod_4_badge: 'DẤU ẤN HƯƠNG XẠ HƯƠNG',
    hero_prod_4_cap: 'Can 1.5L (50 lần giặt)',
    hero_prod_4_scent: 'Xạ hương trắng quý phái',
    hero_prod_4_tag: 'Vải Mỏng & Lụa',

    // Trust Badges Strip
    trust_1_title: '100% MADE IN ITALY',
    trust_1_sub: 'Sản xuất tại Ý',
    trust_2_title: 'MARSEILLE',
    trust_2_sub: 'Tinh hoa xà phòng truyền thống',
    trust_3_title: 'TIÊU CHUẨN EU',
    trust_3_sub: 'Chất lượng châu Âu',
    trust_4_title: 'KIỂM NGHIỆM DA LIỄU',
    trust_4_sub: 'Đã qua kiểm nghiệm',
    trust_5_title: 'SỐ 1 TẠI Ý',
    trust_5_sub: 'Thương hiệu bán chạy',

    // Italian Essence Section
    essence_badge: 'Di Sản & Cuộc Sống Gia Đình',
    essence_title: 'TINH HOA LÀM SẠCH TỪ NƯỚC Ý',
    essence_sub: 'Hơn một thế kỷ đồng hành cùng các gia đình.',
    essence_p1: 'Khởi nguồn từ truyền thống xà phòng Marseille, Chanteclair mang tinh hoa làm sạch của nước Ý đến từng ngôi nhà Việt.',
    essence_p2: 'Từ căn bếp, phòng tắm đến từng bộ quần áo, Chanteclair giúp việc chăm sóc tổ ấm trở nên đơn giản và nhẹ nhàng hơn.',
    essence_point1_title: 'Di sản Marseille',
    essence_point1_desc: 'Kế thừa truyền thống xà phòng lâu đời của Ý.',
    essence_point2_title: 'Làm sạch hiệu quả',
    essence_point2_desc: 'Xử lý dầu mỡ và các vết bẩn cứng đầu.',
    essence_point3_title: 'Tiện lợi mỗi ngày',
    essence_point3_desc: 'Tiết kiệm thời gian cho việc chăm sóc tổ ấm.',
    essence_btn_products: 'Xem Sản Phẩm Chanteclair',
    essence_btn_about: 'Tìm Hiểu Về Chúng Tôi',
    essence_card_title: 'Đồng Hành Cùng Mọi Tổ Ấm',
    essence_card_sub: '100% Nhập Khẩu Nguyên Kiện Từ Ý • An Toàn Sức Khỏe',
    essence_card_badge: 'Từ Năm 1900',

    // Promo Cards
    promo_bestseller: 'Bán Chạy Nhất',
    promo1_title: 'Tẩy dầu mỡ đa năng',
    promo1_desc: 'Đánh bay dầu mỡ cháy khét, cặn bám cứng đầu chỉ sau 1 lần xịt.',
    promo_white_musk: 'Dấu Ấn Hương Xạ Hương',
    promo2_title: 'Giặt giũ & chăm sóc quần áo',
    promo2_desc: 'Làm sạch vết bẩn, chăm sóc sợi vải và lưu hương dễ chịu.',
    promo_shine: 'Sáng Sạch Như Mới',
    promo3_title: 'Vệ sinh phòng tắm & WC',
    promo3_desc: 'Loại bỏ cặn vôi, làm sạch vòi sen, kính và gạch men.',
    promo_btn: 'XEM NGAY',

    // Identity Card Section
    identity_badge: 'Tiêu Chuẩn Toàn Cầu',
    identity_title: 'Nhận Diện Thương Hiệu Quốc Tế Chanteclair',
    identity_sub: 'Bản Sắc Di Sản & Định Vị Chất Lượng Toàn Cầu',
    identity_countries_badge: '40+ Quốc Gia',
    identity_emblem_sub: 'Nước Ý • Từ Năm 1900 • Biểu Tượng Chú Gà Trống',
    stripe1_label: 'Định Vị Thương Hiệu',
    stripe1_title: 'Thương Hiệu Hiệu Năng Cao',
    stripe1_desc: 'Hiệu năng vượt trội được chứng thực — Luôn giữ trọn lời hứa về sức mạnh làm sạch và chất lượng hoàn hảo.',
    stripe2_label: 'Đặc Tính Cốt Lõi',
    stripe2_title: 'Siêu Mạnh Mẽ & Đa Năng Toàn Diện',
    stripe2_desc: 'Công thức bách dụng — Đánh bay mọi vết bẩn dầu mỡ cứng đầu trên mọi bề mặt vật dụng gia đình.',
    stripe3_label: 'Di Sản',
    stripe3_title: 'Chất Tẩy Dầu Mỡ Nguyên Bản Số 1 Nước Ý',
    stripe3_desc: 'Chất tẩy dầu mỡ nguyên bản số 1 nước Ý — Khởi nguồn từ công thức xà phòng Marseille truyền thống hơn một thế kỷ.',
    marquee_badge: 'Hiện Diện Toàn Cầu',
    marquee_title: 'Chanteclair trên thế giới',
    marquee_sub: 'Từ nước Ý đến nhiều quốc gia, Chanteclair mang đến những giải pháp làm sạch cho cuộc sống gia đình hiện đại.',

    // Featured Products
    featured_badge: 'Bộ Sưu Tập Chính Hãng',
    featured_title: 'Sản phẩm nổi bật',
    featured_sub: 'Khám phá các dòng sản phẩm Chanteclair cho từng nhu cầu làm sạch.',
    product_capacity_label: 'Quy cách:',
    product_contact_btn: 'LIÊN HỆ ĐẶT HÀNG',
    product_detail_link: 'Xem chi tiết →',
    product_view_all_btn: 'XEM TẤT CẢ 10 SẢN PHẨM',

    // Wholesale Special Banner
    special_badge: 'Chính Sách Đại Lý & Phân Phối',
    special_title: 'Trở thành đại lý Chanteclair',
    special_desc: 'Đồng hành cùng Chanteclair phát triển thị trường tại Việt Nam. Nhận chính sách giá sỉ, chiết khấu và hỗ trợ bán hàng dành riêng cho đối tác.',
    special_call_btn: 'LIÊN HỆ TƯ VẤN',
    special_quote_btn: 'NHẬN BÁO GIÁ SỈ',

    // 4 Features Bar
    feat1_title: 'GIAO HÀNG TOÀN QUỐC',
    feat1_desc: 'Đóng gói chuẩn quy cách, giao nhanh tận nơi trên toàn quốc.',
    feat2_title: '100% CHÍNH HÃNG Ý',
    feat2_desc: 'Nhập khẩu nguyên chai từ Ý, tem phụ tiếng Việt tiêu chuẩn.',
    feat3_title: 'CHIẾT KHẤU HẤP DẪN',
    feat3_desc: 'Giá sỉ tận gốc cho đại lý, chuỗi siêu thị và nhà hàng khách sạn.',
    feat4_title: 'HOTLINE HỖ TRỢ 24/7',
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
    store_contact_order: 'Liên hệ đặt hàng',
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
    modal_form_success: 'Chanteclair đã nhận được yêu cầu của bạn.',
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
    about_pillar2_title: 'Chăm sóc tổ ấm mỗi ngày',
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
    nav_home: 'Home',
    nav_store: 'All products',
    nav_about: 'About us',
    nav_contact: 'Contact',
    nav_hotline_btn: 'Hotline:',
    brand_sub: 'ITALY • SINCE 1900',

    // Hero Section
    hero_badge: 'Chanteclair • Since 1900',
    hero_prod_1_title: 'The Original',
    hero_prod_1_accent: 'Degreaser',
    hero_prod_1_end: 'From Italy',
    hero_prod_1_desc: 'Cuts through burnt-on grease and stubborn grime in just 1 spray.',
    hero_prod_2_title: 'Cut Grease,',
    hero_prod_2_accent: 'Freshen Up',
    hero_prod_2_end: 'With Lemon',
    hero_prod_2_desc: 'Remove greasy kitchen splashes and enjoy a fresh lemon scent.',
    hero_prod_3_title: 'A Bathroom',
    hero_prod_3_accent: 'That Shines',
    hero_prod_3_end: 'Like New',
    hero_prod_3_desc: 'Help remove soap scum and limescale from taps, glass and tiles.',
    hero_prod_4_title: 'Clean Clothes,',
    hero_prod_4_accent: 'Soft Notes',
    hero_prod_4_end: 'Of Musk',
    hero_prod_4_desc: 'Wash away everyday stains and leave clothes lightly scented with white musk.',
    hero_cta_store: 'View products',
    hero_cta_about: 'About us',
    hero_order_call: 'Direct order consultation:',
    hero_card_made_in_italy: '100% Made in Italy',
    hero_scent_label: 'Marseille Scent',
    hero_origin_note: '100% Made in Italy',

    // Hero products
    hero_prod_1_name: 'Sgrassatore Universale Marsiglia',
    hero_prod_1_badge: 'TOP 1 IN ITALY',
    hero_prod_1_cap: 'Spray 600ml',
    hero_prod_1_scent: 'Traditional Marseille Fragrance',
    hero_prod_1_tag: 'Kitchen & Universal',

    hero_prod_2_name: 'Sgrassatore Universale Limone',
    hero_prod_2_badge: 'ODOR REMOVER NO. 1',
    hero_prod_2_cap: 'Spray 600ml',
    hero_prod_2_scent: 'Fresh Italian Lemon Extract',
    hero_prod_2_tag: 'Odor Neutralizer',

    hero_prod_3_name: 'Anticalcare Bagno Spray',
    hero_prod_3_badge: 'CLEAN AS NEW',
    hero_prod_3_cap: 'Spray 625ml',
    hero_prod_3_scent: '360° Anti-limescale Formula',
    hero_prod_3_tag: 'Limescale & Glass',

    hero_prod_4_name: 'Lavatrice Muschio Bianco',
    hero_prod_4_badge: 'WHITE MUSK SIGNATURE',
    hero_prod_4_cap: 'Bottle 1.5L (50 washes)',
    hero_prod_4_scent: 'Noble White Musk Scent',
    hero_prod_4_tag: 'Delicates & Silk',

    // Trust Badges Strip
    trust_1_title: '100% MADE IN ITALY',
    trust_1_sub: 'Italian origin',
    trust_2_title: 'MARSEILLE',
    trust_2_sub: 'Traditional soap heritage',
    trust_3_title: 'EU STANDARD',
    trust_3_sub: 'European quality',
    trust_4_title: 'DERMATOLOGICALLY TESTED',
    trust_4_sub: 'Dermatological testing',
    trust_5_title: 'NO. 1 IN ITALY',
    trust_5_sub: 'Best-selling brand',

    // Italian Essence Section
    essence_badge: 'Heritage & Family Life',
    essence_title: 'THE ITALIAN ART OF CLEANING',
    essence_sub: 'Over a century of caring for homes.',
    essence_p1: 'Rooted in the tradition of Marseille soap, Chanteclair brings Italian cleaning expertise to homes across Vietnam.',
    essence_p2: 'From the kitchen and bathroom to the laundry, Chanteclair makes everyday cleaning easier.',
    essence_point1_title: 'Marseille heritage',
    essence_point1_desc: 'Inspired by Italian soapmaking traditions.',
    essence_point2_title: 'Effective cleaning',
    essence_point2_desc: 'Tackle grease and stubborn stains.',
    essence_point3_title: 'Everyday convenience',
    essence_point3_desc: 'Save time on household chores.',
    essence_btn_products: 'Explore Chanteclair Products',
    essence_btn_about: 'About Our Story',
    essence_card_title: 'Trusted in Every Home',
    essence_card_sub: '100% Imported From Italy • Safe & Certified',
    essence_card_badge: 'Since 1900',

    // Promo Cards
    promo_bestseller: 'Best Seller',
    promo1_title: 'All-purpose degreasers',
    promo1_desc: 'Removes stubborn burnt-on grease and grime in a single spray.',
    promo_white_musk: 'White Musk Signature',
    promo2_title: 'Laundry & fabric care',
    promo2_desc: 'Remove stains, care for fabrics and leave a fresh scent.',
    promo_shine: 'Clean As New',
    promo3_title: 'Bathroom & toilet care',
    promo3_desc: 'Remove limescale and clean shower heads, glass and tiles.',
    promo_btn: 'EXPLORE NOW',

    // Identity Card Section
    identity_badge: 'Global Standards',
    identity_title: 'Chanteclair International Brand Identity',
    identity_sub: 'Brand Heritage & Global Quality Positioning',
    identity_countries_badge: '40+ Countries',
    identity_emblem_sub: 'Italy • Since 1900 • The Rooster Heritage',
    stripe1_label: 'Positioning',
    stripe1_title: 'Performance Brand',
    stripe1_desc: 'Proven superior effectiveness — Delivering on the promise of pure cleaning power and exceptional quality.',
    stripe2_label: 'Key Attributes',
    stripe2_title: 'Super Powerful & Universal',
    stripe2_desc: 'Multi-purpose formula — Cuts through grease and stubborn dirt across all household surfaces.',
    stripe3_label: 'Heritage',
    stripe3_title: 'The Original Degreaser',
    stripe3_desc: 'The authentic original degreaser — Rooted in over a century of traditional Marseille soapmaking.',
    marquee_badge: 'Global Presence',
    marquee_title: 'Chanteclair around the world',
    marquee_sub: 'From Italy to homes around the world, Chanteclair helps families with everyday cleaning.',

    // Featured Products
    featured_badge: 'Authentic Collection',
    featured_title: 'Featured products',
    featured_sub: 'Find the right Chanteclair product for each cleaning task.',
    product_capacity_label: 'Specification:',
    product_contact_btn: 'ORDER & INQUIRE',
    product_detail_link: 'View Details →',
    product_view_all_btn: 'VIEW ALL 10 PRODUCTS',

    // Wholesale Special Banner
    special_badge: 'Wholesale & Dealer Policy',
    special_title: 'Become a Chanteclair distributor',
    special_desc: 'Grow with Chanteclair in Vietnam. Get wholesale pricing, partner discounts and sales support.',
    special_call_btn: 'CONTACT US',
    special_quote_btn: 'REQUEST WHOLESALE PRICING',

    // 4 Features Bar
    feat1_title: 'NATIONWIDE DELIVERY',
    feat1_desc: 'Secure packaging, fast delivery to your door nationwide.',
    feat2_title: '100% GENUINE ITALY',
    feat2_desc: 'Imported directly from Italy, compliant labels & certification.',
    feat3_title: 'ATTRACTIVE DISCOUNT',
    feat3_desc: 'Direct wholesale prices for retailers, supermarkets, and hotels.',
    feat4_title: '24/7 HOTLINE SUPPORT',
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
    store_contact_order: 'Order & inquire',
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
    modal_form_success: 'We have received your request.',
    modal_copy_success: 'Phone copied!',
    modal_close: 'Close',

    // About Page
    about_header_badge: 'Heritage Italian Brand • Since 1900',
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
    about_pillar2_title: 'Everyday care for your home',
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
    return localStorage.getItem('chanteclair_lang') === 'en' ? 'en' : 'vi';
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
