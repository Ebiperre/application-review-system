import { validate } from 'class-validator';
import { CreateApplicationDto } from './create-application.dto';

describe('CreateApplicationDto', () => {
  it('should pass validation with valid data', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail validation when fullName is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('fullName');
  });

  it('should fail validation when email is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('email');
  });

  it('should fail validation when email format is invalid', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'not-a-valid-email';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('email');
    expect(errors[0].constraints).toHaveProperty('isEmail');
  });

  it('should fail validation when programName is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'john.doe@example.com';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('programName');
  });

  it('should fail validation when question1 is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('question1');
  });

  it('should fail validation when question2 is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('question2');
  });

  it('should fail validation when question3 is missing', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('question3');
  });

  it('should fail validation with multiple missing fields', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = 'John Doe';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(1);
  });

  it('should fail validation when fullName is empty string', async () => {
    const dto = new CreateApplicationDto();
    dto.fullName = '';
    dto.email = 'john.doe@example.com';
    dto.programName = 'Innovation Accelerator 2025';
    dto.question1 = 'Answer to question 1';
    dto.question2 = 'Answer to question 2';
    dto.question3 = 'Answer to question 3';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].property).toBe('fullName');
  });

  it('should accept various valid email formats', async () => {
    const validEmails = [
      'test@example.com',
      'user.name@example.com',
      'user+tag@example.co.uk',
      'test123@test-domain.org',
    ];

    for (const email of validEmails) {
      const dto = new CreateApplicationDto();
      dto.fullName = 'John Doe';
      dto.email = email;
      dto.programName = 'Innovation Accelerator 2025';
      dto.question1 = 'Answer to question 1';
      dto.question2 = 'Answer to question 2';
      dto.question3 = 'Answer to question 3';

      const errors = await validate(dto);
      expect(errors.length).toBe(0);
    }
  });

  it('should reject invalid email formats', async () => {
    const invalidEmails = [
      'notanemail',
      '@example.com',
      'user@',
      'user @example.com',
      'user@.com',
    ];

    for (const email of invalidEmails) {
      const dto = new CreateApplicationDto();
      dto.fullName = 'John Doe';
      dto.email = email;
      dto.programName = 'Innovation Accelerator 2025';
      dto.question1 = 'Answer to question 1';
      dto.question2 = 'Answer to question 2';
      dto.question3 = 'Answer to question 3';

      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
    }
  });
});
