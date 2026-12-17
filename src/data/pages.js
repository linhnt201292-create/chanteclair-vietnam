import { products, getLocalizedProduct } from './products.js';

export const paths = ['/', '/store', '/about', '/contact', ...products.map(p => '/product/' + p.id)];

export function metadata(path, language = 'vi') {
  const en = language === 'en';
  const product = getLocalizedProduct(products.find(p => path === '/product/' + p.id), language);
  const sections = {
    '/': en ? ['Chanteclair Vietnam', 'Explore Italian cleaning products for kitchens, bathrooms, dishwashing and laundry.']
      : ['Chanteclair Việt Nam', 'Khám phá dòng sản phẩm làm sạch từ Ý dành cho nhà bếp, phòng tắm, rửa chén và quần áo.'],
    '/store': en ? ['Cleaning products', 'Find Chanteclair products by use, fragrance and size.']
      : ['Sản phẩm Chanteclair', 'Tìm và so sánh các sản phẩm Chanteclair theo nhu cầu làm sạch, mùi hương và dung tích.'],
    '/about': en ? ['About us', 'Discover the story of Chanteclair and the tradition of Marseille soap.']
      : ['Về chúng tôi', 'Câu chuyện thương hiệu Chanteclair và truyền thống xà phòng Marseille.'],
    '/contact': en ? ['Contact', 'Ask about products, wholesale prices or distribution in Vietnam.']
      : ['Liên hệ', 'Liên hệ Chanteclair Việt Nam để được tư vấn mua lẻ, báo giá sỉ và chính sách đại lý.']
  };
  const [name,description] = product
    ? [product.title, product.shortDesc]
    : sections[path] || [en ? 'Page not found' : 'Không tìm thấy trang', sections['/'][1]];
  const title = name + ' | ' + (path === '/' ? (en ? 'Italian home care' : 'Chăm sóc nhà cửa từ Ý') : (en ? 'Chanteclair Vietnam' : 'Chanteclair Việt Nam'));
  const image = product ? 'images/' + product.id + '.png' : 'images/family-cleaning.jpg';
  return {title, description, image};
}
