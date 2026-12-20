import { ValidationError } from 'yup';
import { getValidationErrors } from '../../../src/helpers/getValidationErrors';

describe('getValidationErrors', () => {
  it('should be able to return validation errors', () => {
    const error = new ValidationError([
      new ValidationError('Please enter a name, it is required', false, 'name'),
    ]);
    expect(getValidationErrors(error)).toStrictEqual({
      name: 'Please enter a name, it is required',
    });
  });

  it('should not be able to return validation errors with the field name is not provided', () => {
    const error = new ValidationError([
      new ValidationError('Please enter a name, it is required'),
    ]);
    expect(getValidationErrors(error)).toStrictEqual({});
  });
});
