import { BadGatewayException, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import * as nodemailer from 'nodemailer';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';

jest.mock('nodemailer');

const createTransport = jest.mocked(nodemailer.createTransport);

const smtpEnv = {
  SMTP_HOST: 'smtp.example.com',
  SMTP_PORT: '587',
  SMTP_USER: 'user',
  SMTP_PASS: 'secret',
  CONTACT_FROM_EMAIL: 'site@example.com',
  CONTACT_TO_EMAIL: 'team@example.com',
};

const inquiry = plainToInstance(CreateContactDto, {
  name: 'Ana',
  email: 'ana@example.com',
  service: 'website',
  message: 'We need a website for our bakery.',
});

function serviceWith(env: Record<string, string>, sendMail: jest.Mock): ContactService {
  createTransport.mockReturnValue({ sendMail } as unknown as ReturnType<typeof nodemailer.createTransport>);
  return new ContactService(new ConfigService(env));
}

describe('ContactService', () => {
  beforeEach(() => {
    createTransport.mockReset();
  });

  it('reports NOT_CONFIGURED without contacting SMTP when settings are missing', async () => {
    const sendMail = jest.fn();
    const service = serviceWith({ ...smtpEnv, SMTP_HOST: '' }, sendMail);

    await expect(service.sendInquiry(inquiry)).rejects.toBeInstanceOf(ServiceUnavailableException);
    expect(createTransport).not.toHaveBeenCalled();
    expect(sendMail).not.toHaveBeenCalled();
  });

  it('resolves once the SMTP server accepts the message, with the sender as reply-to', async () => {
    const sendMail = jest.fn().mockResolvedValue({ accepted: ['team@example.com'] });
    const service = serviceWith(smtpEnv, sendMail);

    await expect(service.sendInquiry(inquiry)).resolves.toBeUndefined();
    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ replyTo: 'ana@example.com', to: 'team@example.com' }));
  });

  it('throws DELIVERY_FAILED when the SMTP server rejects the message', async () => {
    const sendMail = jest.fn().mockRejectedValue(new Error('535 authentication failed'));
    const service = serviceWith(smtpEnv, sendMail);

    await expect(service.sendInquiry(inquiry)).rejects.toBeInstanceOf(BadGatewayException);
  });
});

describe('CreateContactDto', () => {
  it('rejects an invalid email and a message that is too short', async () => {
    const dto = plainToInstance(CreateContactDto, { name: 'Ana', email: 'not-an-email', message: 'Hi' });
    const errors = await validate(dto, { whitelist: true });

    expect(errors.map((error) => error.property).sort()).toEqual(['email', 'message']);
  });
});
