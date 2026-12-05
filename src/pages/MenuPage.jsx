import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, UtensilsCrossed } from 'lucide-react';
import PageHead from '../components/PageHead';
import { useContent } from '../context/ContentContext';
import { MENU_CATEGORIES } from '../data/cateringData';

export default function MenuPage() {
  const { menuItems } = useContent();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietFilter !== 'All' && item.dietary_type !== dietFilter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menuItems, selectedCategory, dietFilter, query]);

  return (
    <>
      <PageHead
        title="The Culinary Experience — Menu"
        description="Explore sample Vegetarian, Non-Vegetarian, and Rajasthani Specialities from Shree Rajasthan Caterers."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            <UtensilsCrossed size={14} /> 03 — THE CULINARY EXPERIENCE
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            A Feast Worth <span className="text-gold">Remembering.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85 sm:text-lg">
            Browse our sample culinary showcase across Vegetarian, Non-Vegetarian, and Rajasthani
            Specialities. All dishes are customised around your event upon consultation.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-beige-deep bg-beige/60 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sample dishes..."
                  className="w-full rounded-sm border border-beige-deep bg-ivory py-2.5 pl-10 pr-4 text-sm text-charcoal focus:border-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Veg', 'Non-Veg'].map((diet) => (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietFilter(diet)}
                    className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      dietFilter === diet
                        ? 'bg-charcoal text-gold-light'
                        : 'border border-beige-deep bg-ivory text-charcoal hover:border-gold'
                    }`}
                  >
                    {diet === 'All' ? 'All Dietary' : diet}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-beige-deep pt-4">
              {['All', ...MENU_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.13em] transition ${
                    selectedCategory === cat
                      ? 'bg-forest text-gold-light'
                      : 'border border-beige-deep bg-ivory text-charcoal hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs text-muted">
            Note: Dishes listed below represent editable sample categories. Final menu availability
            and regional specialities are confirmed directly on enquiry.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-sm border border-beige-deep bg-white transition hover:border-gold"
              >
                {item.image_url && (
                  <div className="aspect-[16/10] overflow-hidden bg-charcoal">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                        item.dietary_type === 'Non-Veg'
                          ? 'bg-[#f4e9e4] text-[#7c2d12]'
                          : 'bg-[#e8efe9] text-forest'
                      }`}
                    >
                      {item.dietary_type}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-medium text-charcoal">
                    {item.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="mt-10 rounded-sm border border-beige-deep bg-beige/40 p-10 text-center">
              <p className="font-serif text-xl text-charcoal">No dishes match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setDietFilter('All');
                  setQuery('');
                }}
                className="mt-4 rounded-sm bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory"
              >
                Reset Filters
              </button>
            </div>
          )}

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm border border-gold/40 bg-forest p-8 text-ivory sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium">
                Want to Design Your Event Menu?
              </h2>
              <p className="mt-1 text-sm text-ivory/80">
                Share your event preferences and we will prepare a custom menu consultation.
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal hover:bg-gold-light"
            >
              ENQUIRE ABOUT YOUR MENU <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
