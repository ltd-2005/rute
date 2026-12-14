import type { Page } from './types';
import { home } from './home';
import { story, workshop, sustainability } from './about';
import { collectionsPage, product, roomsPage } from './shop';
import { journal, article, servicesPage, showroomsPage, galleryPage, contact } from './more';

export const pages: Record<string, Page> = {
  home,
  story,
  workshop,
  collections: collectionsPage,
  product,
  rooms: roomsPage,
  journal,
  article,
  services: servicesPage,
  showrooms: showroomsPage,
  sustainability,
  gallery: galleryPage,
  contact,
};
