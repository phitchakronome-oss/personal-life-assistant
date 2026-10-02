export default defineAppConfig({
  ui: {
    primary: 'indigo',
    gray: 'zinc',
    card: {
      rounded: 'rounded-2xl',
      shadow: 'shadow-sm hover:shadow-md transition-shadow duration-200'
    },
    button: {
      rounded: 'rounded-xl',
      default: {
        size: 'md',
        loadingIcon: 'i-heroicons-arrow-path-20-solid'
      }
    },
    input: {
      rounded: 'rounded-xl'
    },
    textarea: {
      rounded: 'rounded-xl'
    },
    select: {
      rounded: 'rounded-xl'
    },
    modal: {
      rounded: 'rounded-2xl'
    },
    slideover: {
      width: 'max-w-md'
    }
  }
})
