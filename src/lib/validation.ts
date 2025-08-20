import Joi from 'joi';

const userSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required(),
  email: Joi.string().email().required()
});

const validateData = (table: string, data: object): object => {
  let schema;
  switch (table) {
    case 'Users':
      schema = userSchema;
      break;
    default:
      throw new Error('Validation schema not found for table: ' + table);
  }

  const { error, value } = schema.validate(data);
  if (error) {
    throw new Error('Validation error: ' + error.message);
  }
  return value;
};

export { validateData };