export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navigation: NavItem[] = [
  { label: "Inicio", href: "#inicio", id: "inicio" },
  { label: "Planes", href: "#planes", id: "planes" },
  { label: "Cobertura", href: "#cobertura", id: "cobertura" },
  { label: "Tecnología", href: "#tecnologia", id: "tecnologia" },
  { label: "Nosotros", href: "#nosotros", id: "nosotros" },
  { label: "Contacto", href: "#contacto", id: "contacto" },
];
