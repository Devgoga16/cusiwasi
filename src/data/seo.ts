// Datos estructurados (schema.org, JSON-LD) para buscadores.
// Ayudan a Google a entender qué es Cusiwasi, dónde está, qué servicios
// ofrece y cómo contactarlo. Se generan a partir de site.ts y nido.ts.

import { site, terapias, primeraInfancia, NIDO_URL } from './site';
import { nido, inversion } from './nido';

const address = {
  '@type': 'PostalAddress',
  streetAddress: 'Av. Próceres de Huandoy Mz D Lt 2',
  addressLocality: 'Los Olivos',
  addressRegion: 'Lima',
  postalCode: '15113',
  addressCountry: 'PE',
};

const ids = (base: URL) => ({
  org: new URL('/#organizacion', base).href,
  web: new URL('/#sitio', base).href,
  centro: new URL('/#centro', base).href,
  nido: new URL(`${NIDO_URL}#nido`, base).href,
});

/** Organización + sitio web: se incluyen en todas las páginas. */
export function baseSchema(base: URL, logoUrl: string) {
  const id = ids(base);
  return [
    {
      '@type': 'Organization',
      '@id': id.org,
      name: 'Cusiwasi',
      alternateName: 'Cusiwasi Perú',
      url: base.href,
      logo: { '@type': 'ImageObject', url: logoUrl },
      telephone: site.phone,
      sameAs: Object.values(site.social),
    },
    {
      '@type': 'WebSite',
      '@id': id.web,
      url: base.href,
      name: 'Cusiwasi',
      inLanguage: 'es-PE',
      publisher: { '@id': id.org },
    },
  ];
}

/** Página principal: el centro como negocio local, con sus servicios. */
export function homeSchema(base: URL, imageUrl: string) {
  const id = ids(base);
  const servicios = [...terapias, ...primeraInfancia].map((s) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: s.age ? `${s.title} (${s.age})` : s.title,
      description: s.text,
    },
  }));
  return [
    {
      '@type': 'ChildCare',
      '@id': id.centro,
      name: 'Cusiwasi — Centro Integral de Desarrollo Infantil',
      description: site.description,
      url: base.href,
      image: imageUrl,
      telephone: site.phone,
      address,
      areaServed: ['Los Olivos', 'Lima Norte', 'Lima'],
      parentOrganization: { '@id': id.org },
      hasMap: site.local.link,
      sameAs: Object.values(site.social),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios de Cusiwasi',
        itemListElement: servicios,
      },
    },
  ];
}

/** Página del nido: preescolar con precios por sede y migas de pan. */
export function nidoSchema(base: URL, pageUrl: string, imageUrl: string) {
  const id = ids(base);
  const precio = (v: string) => v.replace(/[^\d.]/g, '');
  const olivos = inversion.sedes.find((s) => s.sede === 'Los Olivos');
  return [
    {
      '@type': ['Preschool', 'ChildCare'],
      '@id': id.nido,
      name: nido.fullName,
      slogan: nido.slogan,
      description: nido.description,
      url: pageUrl,
      image: imageUrl,
      telephone: nido.contacto.phone,
      address,
      parentOrganization: { '@id': id.org },
      sameAs: Object.values(site.social),
      ...(olivos && {
        makesOffer: [
          { name: 'Matrícula Nido 2027 — Los Olivos', price: olivos.matricula },
          { name: 'Cuota mensual, 3 veces por semana — Los Olivos (10 cuotas)', price: olivos.tres },
          { name: 'Cuota mensual, 5 veces por semana — Los Olivos (10 cuotas)', price: olivos.cinco },
        ].map((o) => ({
          '@type': 'Offer',
          name: o.name,
          price: precio(o.price),
          priceCurrency: 'PEN',
          itemOffered: { '@type': 'Service', name: `${nido.fullName} 2027 (1 a 4 años)` },
        })),
      }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: base.href },
        { '@type': 'ListItem', position: 2, name: nido.fullName, item: pageUrl },
      ],
    },
  ];
}
