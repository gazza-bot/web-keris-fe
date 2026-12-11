export type RoleId = "analyst-pm" | "customer-service" | "admin-data";

export type RoleOption = {
  id: RoleId;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};
