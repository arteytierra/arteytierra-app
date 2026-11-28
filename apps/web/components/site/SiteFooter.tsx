import Link from 'next/link';
import { Footer } from '@arteytierra/ui/navigation';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config';

interface Columna {
  title: string;
  items: Array<{ label: string; href: string }>;
}

/**
 * El pie, en cada idioma.
 *
 * Hasta el 28/11/2026 este archivo era una sola lista en castellano, y el pie
 * salía en castellano en las cuarenta páginas en inglés y francés —con los
 * enlaces sin prefijo, así que desde `/en/cursos` te sacaba del idioma aunque
 * la versión en inglés existiera—. El encabezado ya estaba traducido en los
 * cuatro.
 *
 * Los enlaces legales apuntan a la versión castellana a propósito: esas cuatro
 * páginas sólo existen en castellano, y mandar a una que existe en otro idioma
 * es mejor que mandar a un 404. El botón de arrepentimiento tiene que poder
 * alcanzarse desde cualquier página del sitio (Res. 424/2020), y el pie está
 * en todas: acá cumple, también en las traducidas.
 */
const COLUMNAS: Record<Locale, Columna[]> = {
  es: [
    {
      title: 'Aprender',
      items: [
        { label: 'Cursos',         href: '/cursos' },
        { label: 'Inmersión Viva', href: '/inmersion-viva' },
        { label: 'Ebooks',         href: '/ebooks' },
        { label: 'Asesorías',      href: '/asesorias' },
      ],
    },
    {
      title: 'Vivir',
      items: [
        { label: 'Hospedaje',     href: '/hospedaje' },
        { label: 'Biocosmética',  href: '/biocosmetica' },
        { label: 'Proyectos',     href: '/proyectos' },
      ],
    },
    {
      title: 'Nosotros',
      items: [
        { label: 'Quiénes somos', href: '/nosotros' },
        { label: 'Blog',          href: '/blog' },
        { label: 'Contacto',      href: '/contacto' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Términos de venta', href: '/terminos' },
        { label: 'Privacidad',        href: '/privacidad' },
        { label: 'Eliminar datos',    href: '/eliminar-datos' },
        { label: 'Botón de arrepentimiento', href: '/arrepentimiento' },
      ],
    },
  ],
  en: [
    {
      title: 'Learn',
      items: [
        { label: 'Courses',        href: '/en/cursos' },
        { label: 'Living Immersion', href: '/en/cursos/inmersion-viva' },
        { label: 'Ebooks',         href: '/en/ebooks' },
        { label: 'Consulting',     href: '/en/asesorias' },
      ],
    },
    {
      title: 'Stay',
      items: [
        { label: 'Accommodation', href: '/en/hospedaje' },
        { label: 'Biocosmetics',  href: '/en/biocosmetica' },
        { label: 'Projects',      href: '/en/proyectos' },
      ],
    },
    {
      title: 'About',
      items: [
        { label: 'About us', href: '/en/nosotros' },
        { label: 'Journal',  href: '/en/blog' },
        { label: 'Contact',  href: '/en/contacto' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Terms of sale',  href: '/terminos' },
        { label: 'Privacy',        href: '/privacidad' },
        { label: 'Delete my data', href: '/eliminar-datos' },
        { label: 'Cancel a purchase', href: '/arrepentimiento' },
      ],
    },
  ],
  fr: [
    {
      title: 'Apprendre',
      items: [
        { label: 'Formations',       href: '/fr/cursos' },
        { label: 'Immersion Vivante', href: '/fr/cursos/inmersion-viva' },
        { label: 'Ebooks',           href: '/fr/ebooks' },
        { label: 'Consultation',     href: '/fr/asesorias' },
      ],
    },
    {
      title: 'Séjourner',
      items: [
        { label: 'Hébergement',   href: '/fr/hospedaje' },
        { label: 'Biocosmétique', href: '/fr/biocosmetica' },
        { label: 'Projets',       href: '/fr/proyectos' },
      ],
    },
    {
      title: 'À propos',
      items: [
        { label: 'À propos', href: '/fr/nosotros' },
        { label: 'Journal',   href: '/fr/blog' },
        { label: 'Contact',   href: '/fr/contacto' },
      ],
    },
    {
      title: 'Légal',
      items: [
        { label: 'Conditions de vente', href: '/terminos' },
        { label: 'Confidentialité',    href: '/privacidad' },
        { label: 'Supprimer mes données', href: '/eliminar-datos' },
        { label: 'Annuler un achat',    href: '/arrepentimiento' },
      ],
    },
  ],
  pt: [
    {
      title: 'Aprender',
      items: [
        { label: 'Cursos',          href: '/pt/cursos' },
        { label: 'Imersão Viva',    href: '/pt/cursos/inmersion-viva' },
        { label: 'Ebooks',          href: '/pt/ebooks' },
        { label: 'Consultoria',     href: '/pt/asesorias' },
      ],
    },
    {
      title: 'Ficar',
      items: [
        { label: 'Hospedagem',    href: '/pt/hospedaje' },
        { label: 'Biocosméticos', href: '/pt/biocosmetica' },
        { label: 'Projetos',      href: '/pt/proyectos' },
      ],
    },
    {
      title: 'Sobre',
      items: [
        { label: 'Sobre nós', href: '/pt/nosotros' },
        { label: 'Diário',    href: '/pt/blog' },
        { label: 'Contato',   href: '/pt/contacto' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Termos de venda',    href: '/terminos' },
        { label: 'Privacidade',        href: '/privacidad' },
        { label: 'Excluir meus dados', href: '/eliminar-datos' },
        { label: 'Cancelar uma compra', href: '/arrepentimiento' },
      ],
    },
  ],
};

const DERECHOS: Record<Locale, string> = {
  es: 'Todos los derechos reservados.',
  en: 'All rights reserved.',
  fr: 'Tous droits réservés.',
  pt: 'Todos os direitos reservados.',
};

const HECHO: Record<Locale, string> = {
  es: 'Hecho con tierra, agua y código.',
  en: 'Made with earth, water and code.',
  fr: 'Fait de terre, d\'eau et de code.',
  pt: 'Feito com terra, água e código.',
};

const TAGLINE: Record<Locale, string> = {
  es: 'Bioarquitectura, agua, agroecología y biocosmética. Una escuela viva en el territorio.',
  en: 'Bioarchitecture, water, agroecology and biocosmetics. A living school rooted in its territory.',
  fr: 'Bioarchitecture, eau, agroécologie et biocosmétique. Une école vivante ancrée dans son territoire.',
  pt: 'Bioarquitetura, água, agroecologia e biocosmética. Uma escola viva no território.',
};

export function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: Locale } = {}) {
  return (
    <Footer
      columns={COLUMNAS[locale] ?? COLUMNAS[DEFAULT_LOCALE]}
      tagline={TAGLINE[locale] ?? TAGLINE[DEFAULT_LOCALE]}
      derechos={DERECHOS[locale] ?? DERECHOS[DEFAULT_LOCALE]}
      hecho={HECHO[locale] ?? HECHO[DEFAULT_LOCALE]}
      social={{
        instagram: 'https://instagram.com/arteytierra',
        whatsapp:  'https://wa.me/5493549431594',
        email:     'info.arteytierra@gmail.com',
      }}
      LinkComponent={Link}
    />
  );
}
