/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 20,
      regex: /^[a-zA-Z0-9_]+$/
    },
    password: {
      minLength: 8,
      maxLength: 100,
      regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ // At least one letter and one number
    },
    email: {
      regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    }
  },
  errorMessages: {
    requiredField: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordMismatch: 'Passwords do not match',
    usernameTaken: 'This username is already taken'
  }
};