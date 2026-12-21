import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Business info',
  access: { read: () => true },
  fields: [
    { name: 'businessName', type: 'text', required: true },
    { name: 'tagline', type: 'text', localized: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text' },
        {
          name: 'whatsapp',
          type: 'text',
          admin: { description: 'International format, digits only, e.g. 9613123456' },
        },
        { name: 'email', type: 'email' },
      ],
    },
    { name: 'address', type: 'textarea' },
    { name: 'mapsUrl', type: 'text', label: 'Google Maps link' },
    {
      name: 'hours',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'days', type: 'text', required: true, localized: true },
            { name: 'time', type: 'text', required: true, localized: true },
          ],
        },
      ],
    },
    {
      name: 'primaryAction',
      type: 'group',
      admin: {
        description:
          'The main button across the site: a booking page, an order form, or leave the link empty to use WhatsApp.',
      },
      fields: [
        { name: 'label', type: 'text', localized: true },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'socials',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'facebook', type: 'text' },
        { name: 'tiktok', type: 'text' },
      ],
    },
  ],
}
