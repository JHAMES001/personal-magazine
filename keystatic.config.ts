import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: { kind: 'local' },
  collections: {
    stories: collection({
      label: 'Stories',
      slugField: 'title',
      path: 'src/content/stories/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        cover: fields.image({
          label: 'Cover photo',
          directory: 'src/assets/stories',
          publicPath: '../../assets/stories/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({ label: 'Story' }),
      },
    }),

    moments: collection({
      label: 'Moments',
      slugField: 'title',
      path: 'src/content/moments/*',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        photo: fields.image({
          label: 'Photo',
          directory: 'src/assets/moments',
          publicPath: '../../assets/moments/',
          validation: { isRequired: true },
        }),
        caption: fields.text({ label: 'Caption', multiline: true }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
      },
    }),

    journal: collection({
      label: 'Journal',
      slugField: 'title',
      path: 'src/content/journal/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({ label: 'Entry' }),
      },
    }),
  },
});