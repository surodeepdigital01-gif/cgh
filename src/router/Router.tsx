import React, { createContext, useContext, useState, useEffect, useLayoutEffect } from 'react';

interface RouterContextType {
  currentPath: string;
  navigate: (to: string, params?: Record<string, string>) => void;
  query: Record<string, string>;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  navigate: () => {},
  query: {},
});

export function parseQuery(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  const result: Record<string, string> = {};
  params.forEach((value, key) => {
    result[key] = value;
  });
  return result;
}

const scrollToTopInstant = () => {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [query, setQuery] = useState<Record<string, string>>(() => {
    if (typeof window !== 'undefined') {
      return parseQuery(window.location.search);
    }
    return {};
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setQuery(parseQuery(window.location.search));
      if (window.location.hash) {
        const targetId = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        scrollToTopInstant();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const rafId = window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          scrollToTopInstant();
        }
      });
      return () => window.cancelAnimationFrame(rafId);
    }
    scrollToTopInstant();
    const rafId = window.requestAnimationFrame(() => {
      scrollToTopInstant();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [currentPath]);

  const navigate = (to: string, params?: Record<string, string>) => {
    const [rawPath, hashPart] = to.split('#');
    const cleanPath = rawPath || '/';
    let url = cleanPath;

    if (params && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams(params);
      url = `${cleanPath}?${searchParams.toString()}`;
    }

    if (hashPart) {
      url = `${url}#${hashPart}`;
    }

    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', url);
      setCurrentPath(cleanPath);
      setQuery(params || {});

      if (hashPart) {
        window.setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            scrollToTopInstant();
          }
        }, 80);
      } else {
        scrollToTopInstant();
      }
    }
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate, query }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export const Link: React.FC<LinkProps> = ({ href, className, children, onClick, ...props }) => {
  const { navigate, currentPath } = useRouter();
  const cleanHref = href.split('#')[0] || '/';
  const isActive = currentPath === cleanHref;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;

    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || props.target === '_blank') {
      return;
    }

    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }

    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={href}
      className={className}
      onClick={handleClick}
      data-active={isActive ? 'true' : undefined}
      {...props}
    >
      {children}
    </a>
  );
};
