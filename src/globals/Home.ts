import type { GlobalConfig } from 'payload'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home page',
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          name: 'hero',
          fields: [
            { name: 'eyebrow', type: 'text', localized: true },
            { name: 'heading', type: 'text', required: true, localized: true },
            { name: 'subheading', type: 'textarea', localized: true },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'About',
          name: 'about',
          fields: [
            { name: 'heading', type: 'text', localized: true },
            { name: 'text', type: 'textarea', localized: true },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'How it works',
          name: 'steps',
          fields: [
            { name: 'heading', type: 'text', localized: true },
            {
              name: 'items',
              type: 'array',
              maxRows: 6,
              fields: [
                { name: 'title', type: 'text', required: true, localized: true },
                { name: 'text', type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: 'FAQ',
          name: 'faq',
          fields: [
            { name: 'heading', type: 'text', localized: true },
            {
              name: 'items',
              type: 'array',
              fields: [
                { name: 'question', type: 'text', required: true, localized: true },
                { name: 'answer', type: 'textarea', required: true, localized: true },
              ],
            },
          ],
        },
        {
          label: 'Closing call to action',
          name: 'cta',
          fields: [
            { name: 'heading', type: 'text', localized: true },
            { name: 'text', type: 'textarea', localized: true },
          ],
        },
      ],
    },
  ],
}
