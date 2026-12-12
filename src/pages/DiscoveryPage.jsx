import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, getKitchen, kitchens, products } from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { useFavorites } from '../hooks/useFavorites';
import { getRating } from '../components/ProductReviews';
import { EmptyState } from '../components/DesignSystem';
import kvFlying from '../assets/kv-mam-nha-bay.jpg';
import kvTable from '../assets/kv-mam-nha-chieu.jpg';
import { DishCard, KitchenCard } from '../components/CatalogCards';
import styles from '../styles/App.module.css';
import d from '../styles/Discovery.module.css';

const SORT_OPTIONS = [
  { id: 'default', label: 'Sắp xếp: Mặc định' },
  { id: 'rating', label: 'Đánh giá: cao đến thấp' },
  { id: 'price-asc', label: 'Giá: thấp đến cao' },
  { id: 'price-desc', label: 'Giá: cao đến thấp' },
  { id: 'name-asc', label: 'Tên món: A → Z' },
];

export function DiscoveryPage() {
  const { add, dialog } = useAddFlow();
  const [searchParams, setSearchParams] = useSearchParams();

  const view = searchParams.get('view') === 'kitchens' ? 'kitchens' : 'dishes';
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? 'all';
  const kitchenFilter = searchParams.get('kitchen') ?? 'all';
  const sort = searchParams.get('sort') ?? 'default';
  const onlyAvailable = searchParams.get('available') === '1';
  const onlyFavorites = searchParams.get('fav') === '1';
  const favoriteIds = useFavorites();

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all' || value === 'default' || value === 'dishes') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    const next = new URLSearchParams();
    if (view === 'kitchens') next.set('view', 'kitchens');
    setSearchParams(next, { replace: true });
  };

  const filteredDishes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) => {
      if (category !== 'all' && product.categoryId !== category) return false;
      if (kitchenFilter !== 'all' && product.kitchenId !== kitchenFilter) return false;
      if (onlyAvailable && !product.isAvailable) return false;
      if (onlyFavorites && !favoriteIds.includes(product.id)) return false;
      if (!q) return true;
      const kitchenName = getKitchen(product.kitchenId)?.name ?? '';
      const haystack = `${product.name} ${product.description} ${kitchenName} ${product.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sort === 'rating') {
      const score = (p) => getRating(p.id);
      return [...list].sort((a, b) => score(b).average - score(a).average || score(b).count - score(a).count);
    }
    if (sort === 'price-asc') return [...list].sort((a, b) => a.priceVnd - b.priceVnd);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.priceVnd - a.priceVnd);
    if (sort === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    return list;
  }, [query, category, kitchenFilter, onlyAvailable, onlyFavorites, favoriteIds, sort]);

  const filteredKitchens = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return kitchens;
    return kitchens.filter((k) =>
      `${k.name} ${k.cuisineStyle} ${k.summary}`.toLowerCase().includes(q)
    );
  }, [query]);

  const hasActiveDishFilters =
    Boolean(query.trim()) ||
    category !== 'all' ||
    kitchenFilter !== 'all' ||
    sort !== 'default' ||
    onlyAvailable ||
    onlyFavorites;

  return (
    <section className={styles.page} aria-labelledby="discovery-heading">
      <div className={d.hero}>
        <img
          className={d.heroPhoto}
          src={view === 'kitchens' ? kvTable : kvFlying}
          alt=""
          loading="eager"
          decoding="async"
          width="1200"
          height="1500"
        />
        <div className={d.heroCopy}>
          <p className={d.eyebrow}>{view === 'kitchens' ? 'Các căn bếp' : 'Thực đơn hôm nay'}</p>
          <h1 id="discovery-heading" className={d.title}>
            {view === 'kitchens' ? 'Mỗi căn bếp, một vị nhà' : 'Tìm món cho mâm hôm nay'}
          </h1>
          <p className={d.lead}>
            {view === 'kitchens'
              ? `${kitchens.length} căn bếp nhà ở TP. HCM. Ghé hồ sơ từng bếp để xem thực đơn và cách nấu.`
              : `${products.filter((p) => p.isAvailable).length} món nấu trong ngày từ ${kitchens.length} căn bếp. Lọc theo mâm, theo bếp, hoặc tìm theo tên món.`}
          </p>
          <div className={styles.viewTabs} role="tablist" aria-label="Chế độ xem khám phá">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'dishes'}
              className={view === 'dishes' ? styles.viewTabActive : styles.viewTab}
              onClick={() => updateParams({ view: 'dishes' })}
            >
              Khám phá món ({products.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'kitchens'}
              className={view === 'kitchens' ? styles.viewTabActive : styles.viewTab}
              onClick={() => updateParams({ view: 'kitchens' })}
            >
              Các căn bếp ({kitchens.length})
            </button>
          </div>
        </div>
      </div>

      {view === 'kitchens' ? (
        <>
          <div className={styles.filtersPanel}>
            <div className={styles.searchRow}>
              <label htmlFor="kitchen-search-input">
                Tìm căn bếp hoặc phong cách nấu
                <input
                  id="kitchen-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => updateParams({ q: event.target.value })}
                  placeholder="Ví dụ: Bếp Nắng, miền Nam, món chay..."
                />
              </label>
              {query && (
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => updateParams({ q: '' })}
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>

          <div className={styles.resultSummaryRow}>
            <p>
              Hiển thị <strong>{filteredKitchens.length}</strong> / {kitchens.length} căn bếp
            </p>
            <button
              type="button"
              className={styles.textLinkBtn}
              onClick={() => updateParams({ view: 'dishes' })}
            >
              Chuyển sang xem theo từng món →
            </button>
          </div>

          {filteredKitchens.length ? (
            <div className={styles.kitchenGrid}>
              {filteredKitchens.map((kitchen) => (
                <KitchenCard kitchen={kitchen} key={kitchen.id} poster />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Chưa tìm thấy căn bếp phù hợp."
              description="Thử từ khóa khác hoặc quay lại xem toàn bộ 5 căn bếp."
              actionLabel="Xem tất cả căn bếp"
              onAction={() => updateParams({ q: '' })}
            />
          )}
        </>
      ) : (
        <>
          <div className={styles.filtersPanel}>
            <div className={styles.filtersTopGrid}>
              <label htmlFor="dish-search-input">
                Tìm món ăn hoặc tên bếp
                <input
                  id="dish-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => updateParams({ q: event.target.value })}
                  placeholder="Ví dụ: cá kho, canh chua, Bếp Xanh..."
                />
              </label>

              <label htmlFor="kitchen-filter-select">
                Lọc theo căn bếp
                <select
                  id="kitchen-filter-select"
                  value={kitchenFilter}
                  onChange={(event) => updateParams({ kitchen: event.target.value })}
                >
                  <option value="all">Tất cả căn bếp ({kitchens.length})</option>
                  {kitchens.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.name}
                    </option>
                  ))}
                </select>
              </label>

              <label htmlFor="dish-sort-select">
                Sắp xếp
                <select
                  id="dish-sort-select"
                  value={sort}
                  onChange={(event) => updateParams({ sort: event.target.value })}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className={styles.filtersBottomRow}>
              <div className={styles.chips} role="group" aria-label="Lọc theo nhóm mâm">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    aria-pressed={category === cat.id}
                    className={category === cat.id ? styles.activeChip : styles.chip}
                    onClick={() => updateParams({ category: cat.id })}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className={styles.filterExtras}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(event) =>
                      updateParams({ available: event.target.checked ? '1' : '' })
                    }
                  />
                  <span>Chỉ hiện món sẵn sàng</span>
                </label>

                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={onlyFavorites}
                    onChange={(event) => updateParams({ fav: event.target.checked ? '1' : '' })}
                  />
                  <span>Món yêu thích ({favoriteIds.length})</span>
                </label>

                {hasActiveDishFilters && (
                  <button
                    type="button"
                    className={styles.resetButton}
                    onClick={resetAllFilters}
                  >
                    Đặt lại bộ lọc
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className={styles.resultSummaryRow} aria-live="polite">
            <p>
              Hiển thị <strong>{filteredDishes.length}</strong> / {products.length} món
              {kitchenFilter !== 'all' && (
                <> · Đang lọc từ <strong>{getKitchen(kitchenFilter)?.name}</strong></>
              )}
            </p>
            {hasActiveDishFilters && (
              <span className={styles.activeFilterNote}>Đang áp dụng bộ lọc</span>
            )}
          </div>

          {filteredDishes.length ? (
            <>
              <div className={styles.productGrid}>
                {filteredDishes.map((product) => (
                  <DishCard product={product} onAdd={add} key={product.id} />
                ))}
              </div>
              <div className={styles.listFooterPrompt}>
                <p>
                  Hiển thị đủ {filteredDishes.length} món phù hợp. Muốn xem thực đơn riêng từng gian bếp?
                </p>
                <Link className={styles.secondaryButton} to="/kham-pha?view=kitchens">
                  Xem các căn bếp
                </Link>
              </div>
            </>
          ) : (
            <EmptyState
              title="Chưa tìm thấy món phù hợp."
              description="Thử đổi từ khóa tìm kiếm, mở rộng sang tất cả căn bếp hoặc đặt lại bộ lọc nhé."
              actionLabel="Đặt lại bộ lọc"
              onAction={resetAllFilters}
              secondaryLabel="Xem danh sách căn bếp"
              secondaryTo="/kham-pha?view=kitchens"
            />
          )}
        </>
      )}

      {dialog}
    </section>
  );
}
