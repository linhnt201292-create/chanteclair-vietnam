import { Sheet, Compare } from '../components/Shopping';
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, Star, Phone, ChevronRight, X 
} from 'lucide-react';
import { categories, products, getLocalizedProduct, getLocalizedCategories } from '../data/products';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';

function normalize(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
}

export default function StorePage({ onOpenContact }) {
  const { t, language } = useLanguage();
  const isEn = language === 'en';

  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategoryParam = searchParams.get('category') || 'all';
  const categoryParam = categories.some((c) => c.id === rawCategoryParam) ? rawCategoryParam : 'all';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedCapacity, setSelectedCapacity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [compared, setCompared] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next);
  };

  const capacities = ['all', '600ml', '625ml', '1.5L', '500ml', '300g'];

  const localizedCategories = useMemo(
    () => getLocalizedCategories(language),
    [language]
  );

  const words = useMemo(() => normalize(searchQuery).split(' ').filter(Boolean), [searchQuery]);
  const filteredProducts = useMemo(() => {
    let list = products
      .map((raw) => ({ raw, localized: getLocalizedProduct(raw, language) }))
      .filter(({ raw, localized }) => {
        const matchCat = selectedCategory === 'all' || localized.category === selectedCategory;
        const matchCap =
          selectedCapacity === 'all' ||
          localized.capacity.toLowerCase() === selectedCapacity.toLowerCase();
        const spacedCapacity = localized.capacity.replace(/(\d)([a-z])/gi, '$1 $2');
        const text = normalize([
          localized.title, localized.shortDesc, localized.italianName,
          localized.categoryName, localized.volume, localized.scent,
          ...localized.surfaces, raw.title, raw.volume, raw.scent,
          localized.capacity, spacedCapacity
        ].filter(Boolean).join(' '));
        const tokens = text.split(' ');
        const matchSearch = words.every(word => tokens.some(token => token.startsWith(word)));
        return matchCat && matchCap && matchSearch;
      })
      .map(({ localized }) => localized);

    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title, language));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.title.localeCompare(a.title, language));
    }

    return list;
  }, [selectedCategory, selectedCapacity, words, sortBy, language]);

  const bestSellers = useMemo(
    () => products.filter((p) => p.isFeatured).slice(0, 3).map((p) => getLocalizedProduct(p, language)),
    [language]
  );

  const comparedProducts = useMemo(
    () => compared.map((id) => getLocalizedProduct(products.find((p) => p.id === id), language)).filter(Boolean),
    [compared, language]
  );

  const activeCategoryName = localizedCategories.find((c) => c.id === selectedCategory)?.name;
  const activeFilterParts = [
    selectedCategory !== 'all' ? activeCategoryName : '',
    selectedCapacity !== 'all' ? selectedCapacity : '',
  ].filter(Boolean);

  const filters = (<>
            {/* Filter by Category */}
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-900 mb-3 pb-2 border-b border-slate-100">
                {t('store_category_title')}
              </h4>
              <ul className="space-y-2 text-xs">
                {localizedCategories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`w-full flex items-center justify-between text-left py-1.5 px-2 rounded-md transition-colors ${
                        selectedCategory === cat.id
                          ? 'bg-red-50 text-[#D9232E] font-bold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">({cat.count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter by Capacity */}
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-900 mb-3 pb-2 border-b border-slate-100">
                {t('store_filter_capacity')}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {capacities.map((cap) => (
                  <button
                    key={cap}
                    onClick={() => setSelectedCapacity(cap)}
                    className={`text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                      selectedCapacity === cap
                        ? 'bg-[#D9232E] text-white border-[#D9232E] font-bold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {cap === 'all' ? (isEn ? 'All' : 'Tất cả') : cap}
                  </button>
                ))}
              </div>
            </div>

  </>);

  return (
    <div className="store-view bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link to="/" className="hover:text-slate-900">{t('store_breadcrumb_home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {selectedCategory !== 'all' ? (
            <>
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="hover:text-slate-900 transition-colors"
              >
                {t('store_breadcrumb_all')}
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#D9232E] font-semibold">
                {activeCategoryName}
              </span>
            </>
          ) : (
            <span className="text-slate-900 font-semibold">{t('store_breadcrumb_all')}</span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* LEFT SIDEBAR */}
          <aside className="store-tools lg:col-span-3 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:space-y-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">

            {/* Search widget */}
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#D9232E] mb-3">
                {t('store_search_title')}
              </h4>
              <div className="relative">
                <input
                  type="search" aria-label={t('store_search_title')}
                  placeholder={t('store_search_placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#D9232E]"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="hidden lg:block space-y-6">{filters}</div>
            {filtersOpen && <Sheet title={isEn ? 'Filters' : 'Bộ lọc'} close={() => setFiltersOpen(false)}>
              <div className="mobile-filters space-y-4">{filters}</div>
              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  className="px-4 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                  onClick={() => { handleCategoryChange('all'); setSelectedCapacity('all'); setSearchQuery(''); }}
                >
                  {isEn ? 'Clear all' : 'Xóa lọc'}
                </button>
                <button className="flex-1 rounded-xl py-3 text-white bg-red-600 font-bold" onClick={() => setFiltersOpen(false)}>
                  {isEn ? 'Show results' : 'Xem kết quả'} ({filteredProducts.length})
                </button>
              </div>
            </Sheet>}
            <div className="hidden lg:block space-y-6">
            {/* Sidebar Best Sellers Widget */}
            <div className="pt-2">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-900 mb-4 pb-2 border-b border-slate-100">
                {t('store_best_seller')}
              </h4>
              <div className="space-y-4">
                {bestSellers.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-14 h-16 bg-slate-50 border border-slate-100 rounded-md p-1 flex items-center justify-center shrink-0">
                      <img loading="lazy" src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-slate-800 group-hover:text-[#D9232E] line-clamp-2">
                        {item.title}
                      </h5>
                      <div className="flex items-center gap-0.5 my-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-[#FFCA08] text-[#FFCA08]" />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {item.capacity}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar Hotline Box */}
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-center space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#D9232E] block">
                {isEn ? 'Need direct consultation?' : 'Cần tư vấn trực tiếp?'}
              </span>
              <button
                onClick={() => onOpenContact()}
                className="w-full bg-[#D9232E] hover:bg-[#B51B24] text-white text-xs font-bold py-2.5 uppercase tracking-wider flex items-center justify-center gap-1.5 rounded-lg shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>{companyInfo.hotline}</span>
              </button>
            </div>

            </div>
            <button className="lg:hidden bg-blue-950 text-white px-3 rounded-xl text-sm font-bold whitespace-nowrap" onClick={() => setFiltersOpen(true)}>
              {isEn ? 'Filter' : 'Bộ lọc'}{activeFilterParts.length > 0 && ' · ' + activeFilterParts.join(' · ')}
            </button>
          </aside>

          {/* RIGHT PRODUCT CATALOG AREA */}
          <div className="store-results min-w-0 lg:col-span-9 space-y-6">
            
            {/* Catalog Top Header Bar */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 uppercase">
                  {selectedCategory === 'all' 
                    ? (isEn ? 'All Chanteclair Products' : 'Tất Cả Sản Phẩm Chanteclair') 
                    : localizedCategories.find((c) => c.id === selectedCategory)?.name}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isEn 
                    ? `Showing ${filteredProducts.length} of ${products.length} authentic products` 
                    : `Hiển thị ${filteredProducts.length} trên tổng số ${products.length} sản phẩm chính hãng`}
                </p>
              </div>

              {/* Sort by dropdown */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 whitespace-nowrap font-medium">{isEn ? 'Sort by:' : 'Sắp xếp:'}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 border border-slate-200 rounded-md bg-white text-slate-700 text-xs focus:outline-none focus:border-[#D9232E]"
                >
                  <option value="default">{t('store_sort_default')}</option>
                  <option value="name-asc">{t('store_sort_asc')}</option>
                  <option value="name-desc">{t('store_sort_desc')}</option>
                </select>
              </div>
            </div>

            {compared.length > 0 && <div className="comparison-bar">
              <button type="button" onClick={() => setCompared([])}>{isEn ? 'Clear' : 'Bỏ chọn'}</button>
              <div className="flex items-center gap-2 flex-1 min-w-0 justify-center flex-wrap">
                <span className="text-xs font-bold bg-white/15 px-2 py-0.5 rounded-full">
                  {comparedProducts.length}/2
                </span>
                {comparedProducts.map((item) => (
                  <span key={item.id} className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs px-2 py-1 rounded-lg max-w-[190px]">
                    <img src={item.image} alt="" className="w-4 h-4 object-contain bg-white rounded-xs shrink-0" />
                    <span className="truncate">{item.title}</span>
                    <button
                      type="button"
                      aria-label={(isEn ? 'Remove ' : 'Bỏ ') + item.title}
                      onClick={() => setCompared((prev) => prev.filter((id) => id !== item.id))}
                      className="p-0.5 hover:text-red-200 shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <button type="button" className="comparison-cta" disabled={compared.length !== 2} onClick={() => setShowCompare(true)}>
                {compared.length === 2 ? (isEn ? 'Compare now' : 'So sánh ngay') : (isEn ? 'Choose 1 more' : 'Chọn thêm 1 sản phẩm')}
              </button>
            </div>}
            {showCompare && <Compare close={() => setShowCompare(false)} onOpenContact={onOpenContact}
              items={comparedProducts}/>}
            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="catalog-card group"
                  >
                    <div>
                      {/* Image Box with Non-overlapping Top Badge */}
                      <Link to={`/product/${p.id}`} className="flex flex-col h-72 w-full p-3.5 mb-4 bg-slate-50 rounded-lg overflow-hidden">
                        <div className="min-h-[24px] flex items-center justify-between mb-2 shrink-0">
                          {p.badge && (
                            <span className="inline-block bg-[#D9232E] text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-sm shadow-2xs">
                              {p.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-h-0 flex items-center justify-center p-1">
                          <img loading="lazy"
                            src={p.image}
                            alt={p.title}
                            className="max-h-full max-w-full mx-auto object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </Link>

                      {/* Category */}
                      <span className="text-[11px] uppercase tracking-wider text-[#16387C] font-bold hidden sm:block mb-1">
                        {p.categoryName}
                      </span>

                      {/* Title */}
                      <Link to={`/product/${p.id}`}>
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#D9232E] transition-colors leading-snug">
                          {p.title}
                        </h3>
                      </Link>

                      {/* Rating stars */}
                      <div className="flex items-center gap-1 my-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#FFCA08] text-[#FFCA08]" />
                        ))}
                        <span className="text-[10px] text-slate-400 ml-1 font-semibold">(5.0)</span>
                      </div>

                      {/* Specs */}
                      <p className="text-xs text-slate-500 mb-4">
                        {isEn ? 'Capacity:' : 'Dung tích:'} <strong className="text-slate-800">{p.capacity}</strong><span className="hidden sm:inline"> • {p.origin}</span>
                      </p>
                    </div>

                    <label className="mt-auto flex gap-2 items-center text-sm py-3 text-blue-950 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" checked={compared.includes(p.id)}
                        disabled={compared.length === 2 && !compared.includes(p.id)}
                        onChange={e => setCompared(e.target.checked ? [...compared,p.id] : compared.filter(id => id !== p.id))}/>
                      {isEn ? 'Compare' : 'So sánh'}
                    </label>
                    {/* Nút Đỏ */}
                    <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                      <button
                        onClick={() => onOpenContact(p)}
                        className="w-full bg-[#D9232E] hover:bg-[#B51B24] text-white text-xs font-bold py-2.5 px-3 uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 rounded-lg shadow-sm"
                      >
                        <Phone className="w-3.5 h-3.5 fill-white" />
                        <span>{t('store_contact_order')}</span>
                      </button>

                      <Link
                        to={`/product/${p.id}`}
                        className="w-full text-center text-[11px] font-bold text-[#16387C] hover:text-[#D9232E] py-1"
                      >
                        {t('product_detail_link')}
                      </Link>
                    </div>

                  </div>
                ))}
                {filteredProducts.length > 1 && filteredProducts.length % 3 === 1 && (
                  <div className="hidden lg:flex lg:col-span-2 flex-col justify-center bg-white border border-slate-200 rounded-[18px] p-8 text-left space-y-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#D9232E]">
                      {isEn ? 'Direct Consultation & Wholesale' : 'Tư vấn trực tiếp & Giá sỉ'}
                    </span>
                    <h3 className="text-xl font-bold text-[#102f64]">
                      {isEn ? 'Need help picking the right Chanteclair cleaner?' : 'Cần tư vấn chọn đúng dòng Chanteclair cho gia đình hoặc đại lý?'}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isEn
                        ? 'Contact our team directly for surface-specific recommendations, retail orders, or nationwide distributor pricing.'
                        : 'Liên hệ đội ngũ Chanteclair Việt Nam để được tư vấn theo từng bề mặt vết bẩn, đặt hàng nhanh hoặc nhận chính sách chiết khấu đại lý.'}
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenContact()}
                        className="inline-flex items-center gap-2 bg-[#D9232E] hover:bg-[#102f64] text-white text-sm font-bold px-6 py-3 rounded-full transition-colors shadow-sm"
                      >
                        <Phone className="w-4 h-4 fill-white" />
                        <span>{isEn ? `Hotline: ${companyInfo.hotline}` : `Tư vấn ngay: ${companyInfo.hotline}`}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded-xl border border-slate-200">
                <p className="text-sm text-slate-500 mb-4">
                  {t('store_no_products')}
                </p>
                <button
                  onClick={() => {
                    handleCategoryChange('all');
                    setSelectedCapacity('all');
                    setSearchQuery('');
                  }}
                  className="bg-[#D9232E] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg"
                >
                  {isEn ? 'CLEAR FILTERS' : 'XÓA BỘ LỌC'}
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
