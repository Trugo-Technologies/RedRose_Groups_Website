import { useEffect } from "react";

const titles: Record<string, string> = {
  "/": "Red Rose Group Of Companies | Building Trust Since 1980",
  "/about": "About Us | Red Rose Group Of Companies",
  "/companies": "Our Companies | Red Rose Group Of Companies",
  "/news": "Newsroom | Red Rose Group Of Companies",
  "/contact": "Contact Us | Red Rose Group Of Companies",
};

export function usePageTitle(path: string) {
  useEffect(() => {
    document.title = titles[path] ?? titles["/"];
  }, [path]);
}
