export const emailPattern = /^[\w.-]+@([\w-]+\.)+[\w-]{2,}$/i

export const createValidator = (schema) => {
  return (values) => {
    const errors = {}

    schema.forEach((field) => {
      const value = values[field.name]?.trim?.() ?? ''

      if (field.required && !value) {
        errors[field.name] = `${field.label} is required`
        return
      }

      if (field.pattern && value && !field.pattern.value.test(value)) {
        errors[field.name] = field.pattern.message
      }

      if (field.minLength && value.length < field.minLength.value) {
        errors[field.name] = field.minLength.message
      }
    })

    return errors
  }
}














