import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageHead({ title, description, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = `${title} | Shree Rajasthan Caterers`;
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow');

    if (!noindex && typeof window !== 'undefined') {
      const canonicalHref = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalHref);
    } else {
      const existingCanonical = document.querySelector('link[rel="canonical"]');
      if (existingCanonical) existingCanonical.remove();
    }
  }, [title, description, noindex, pathname]);

  return null;
}
