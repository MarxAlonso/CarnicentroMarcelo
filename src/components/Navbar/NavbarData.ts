interface SubMenuItem {
  title: string;
  link: string;
}

interface MenuItem {
  id: number;
  title: string;
  link: string;
  submenu?: SubMenuItem[];
}

export const NavbarMenu: MenuItem[] = [
  {
    id: 1,
    title: 'Inicio',
    link: '/',
  },
  {
    id: 2,
    title: 'Productos',
    link: '#',
    submenu: [
      {
        title: 'Carne de Res',
        link: '/carne-de-res',
      },
      {
        title: 'Carne de Cerdo',
        link: '/carne-de-cerdo',
      },
      /*{
        title: 'Cortes Especiales',
        link: '/productos/especiales',
      },*/
    ],
  },
  {
    id: 3,
    title: 'Nosotros',
    link: '/nosotros',
  },
  {
    id: 4,
    title: 'Contacto',
    link: '/contacto',
  },
  {
    id: 5,
    title: 'Guías',
    link: '#',
    submenu: [
      { title: 'Blog de carnes', link: '/blog' },
      { title: 'Calculadora de parrilla', link: '/calculadora-de-parrilla' },
      { title: 'Cortes y equivalencias', link: '/glosario-de-cortes' },
      { title: 'Cómo llegar', link: '/carniceria-en-san-martin-de-porres' },
    ],
  },
];
