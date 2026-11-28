// Centralized navigation configuration. Data only: no JSX, components, or handlers.

export type NavLink = {
  readonly type: "link";
  readonly label: string;
  readonly href: string;
  /** Optional longer label for screen readers when `label` alone is ambiguous. */
  readonly ariaLabel?: string;
};

export type NavDropdown = {
  readonly type: "dropdown";
  readonly id: string;
  readonly label: string;
  readonly ariaLabel?: string;
  readonly items: readonly NavLink[];
};

export type NavItem = NavLink | NavDropdown;

export const servicesDropdown: NavDropdown = {
  type: "dropdown",
  id: "services",
  label: "Services",
  ariaLabel: "Services menu",
  items: [
    { type: "link", label: "Therapies", href: "/services/therapies" },
    { type: "link", label: "Packages", href: "/services/packages" },
  ],
};

/** Primary navigation, in display order. Links and dropdowns only. */
export const primaryNav: readonly NavItem[] = [
  { type: "link", label: "Home", href: "/" },
  servicesDropdown,
  { type: "link", label: "Membership", href: "/membership" },
  { type: "link", label: "About Us", href: "/about" },
  { type: "link", label: "Contact Us", href: "/#contact" },
];
