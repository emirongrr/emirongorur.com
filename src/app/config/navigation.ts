import { Locale, RouteKey, routeLabels, routeMetadata } from "./site";

export type NavigationItem = {
  key: RouteKey;
  title: string;
  href: string;
};

const order: RouteKey[] = ["home", "about", "projects", "blog"];

export function getNavigationItems(lng: string): NavigationItem[] {
  const locale: Locale = lng === "tr" ? "tr" : "en";

  return order.map((key) => ({
    key,
    title: routeLabels[locale][key],
    href: routeMetadata[locale][key].path,
  }));
}
