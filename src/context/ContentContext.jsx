import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_BUSINESS_INFO,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_PACKAGES,
  DEFAULT_SERVICES,
} from '../data/cateringData';
import { fetchPublicContent } from '../lib/api';

const ContentContext = createContext({
  businessInfo: DEFAULT_BUSINESS_INFO,
  services: DEFAULT_SERVICES,
  menuItems: DEFAULT_MENU_ITEMS,
  galleryImages: DEFAULT_GALLERY_IMAGES,
  packages: DEFAULT_PACKAGES,
  source: 'fallback',
  supabaseConfigured: false,
  loading: true,
  refreshContent: async () => {},
});

export function ContentProvider({ children }) {
  const [state, setState] = useState({
    businessInfo: DEFAULT_BUSINESS_INFO,
    services: DEFAULT_SERVICES,
    menuItems: DEFAULT_MENU_ITEMS,
    galleryImages: DEFAULT_GALLERY_IMAGES,
    packages: DEFAULT_PACKAGES,
    source: 'fallback',
    supabaseConfigured: false,
    loading: true,
  });

  const refreshContent = useCallback(async () => {
    try {
      const data = await fetchPublicContent();
      setState({
        businessInfo: data.businessInfo || DEFAULT_BUSINESS_INFO,
        services: data.services?.length ? data.services : DEFAULT_SERVICES,
        menuItems: data.menuItems?.length ? data.menuItems : DEFAULT_MENU_ITEMS,
        galleryImages: data.galleryImages?.length ? data.galleryImages : DEFAULT_GALLERY_IMAGES,
        packages: data.packages?.length ? data.packages : DEFAULT_PACKAGES,
        source: data.source || 'fallback',
        supabaseConfigured: Boolean(data.supabaseConfigured),
        loading: false,
      });
    } catch {
      setState((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  return (
    <ContentContext.Provider value={{ ...state, refreshContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
