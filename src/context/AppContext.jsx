import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

const AppContext = createContext(null);

const contactInitial = {
  name: '',
  email: '',
  message: '',
  status: 'idle',
  error: '',
};

function contactReducer(state, action) {
  switch (action.type) {
    case 'FIELD':
      return { ...state, [action.field]: action.value, error: '', status: 'idle' };
    case 'SUBMIT_START':
      return { ...state, status: 'submitting', error: '' };
    case 'SUBMIT_SUCCESS':
      return { ...contactInitial, status: 'success' };
    case 'SUBMIT_ERROR':
      return { ...state, status: 'error', error: action.error };
    case 'RESET':
      return contactInitial;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contact, dispatchContact] = useReducer(contactReducer, contactInitial);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  const value = useMemo(
    () => ({
      navOpen,
      setNavOpen,
      scrolled,
      contact,
      dispatchContact,
      closeNav: () => setNavOpen(false),
      toggleNav: () => setNavOpen((open) => !open),
    }),
    [navOpen, scrolled, contact],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
