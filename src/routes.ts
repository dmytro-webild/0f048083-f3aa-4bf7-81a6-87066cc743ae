export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/malerarbeiten', label: 'Malerarbeiten', pageFile: 'MalerarbeitenPage' },
  { path: '/trockenbau', label: 'Trockenbau', pageFile: 'TrockenbauPage' },
  { path: '/kontakt', label: 'Kontakt', pageFile: 'KontaktPage' },
  { path: '/datenschutz', label: 'Datenschutz', pageFile: 'DatenschutzPage' },
  { path: '/impressum', label: 'Impressum', pageFile: 'ImpressumPage' },
];
