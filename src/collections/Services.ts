import type { CollectionConfig } from 'payload'

import { siteConfig } from '../site.config'

/** The main catalog: services for a clinic, products for a shop. */
export const Services: CollectionConfig = {
  slug: 'services',
  labels: {
    singular: siteConfig.catalog.singular.en,
    plural: siteConfig.catalog.plural.en,
  },
  defaultSort: 'order',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'price', 'order', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Web address of the page, e.g. "laser-hair-removal". Lowercase, no spaces.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      admin: { description: 'One or two sentences shown on cards.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'price',
      type: 'text',
      localized: true,
      admin: {
        position: 'sidebar',
        description: 'Optional, e.g. "From $45" or "12 pieces – $30".',
      },
    },
    { name: 'description', type: 'richText', localized: true },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
