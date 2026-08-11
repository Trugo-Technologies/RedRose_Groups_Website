import { useLocation, useNavigate, useParams } from "react-router-dom";

/** Drop-in for next/navigation usePathname */
export function usePathname(): string {
  return useLocation().pathname;
}

/** Drop-in for next/navigation useRouter (subset used in this app) */
export function useRouter() {
  const navigate = useNavigate();
  return {
    push: (href: string) => navigate(href),
    replace: (href: string) => navigate(href, { replace: true }),
    back: () => navigate(-1),
    prefetch: async () => {},
  };
}

export function useSearchParams() {
  const { search } = useLocation();
  return new URLSearchParams(search);
}

export { useParams };
