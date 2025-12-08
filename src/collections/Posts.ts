import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
  },
  hooks: {
    beforeOperation: [
      ({ operation }) => {
        // This will log 'undefined' for findByID operations due to the bug
        // in commit e9cd2a5333318b058b9c07a4bbdeb54319025789
        console.log('beforeOperation hook - operation:', operation)

        if (operation === undefined) {
          console.error(
            '❌ BUG: operation is undefined! This should be "read" for findByID operations.',
          )
        } else {
          console.log('✅ Operation is defined:', operation)
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'textarea',
    },
  ],
}
