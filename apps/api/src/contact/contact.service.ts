import { BadGatewayException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import type { CreateContactDto, ServiceInterest } from './dto/create-contact.dto';
import { readSmtpSettings, type SmtpSettings } from './smtp-settings';

const SERVICE_LABELS: Record<ServiceInterest, string> = {
  website: 'Website',
  app: 'Custom app',
  automation: 'Automation',
  unsure: 'Not sure yet',
};

@Injectable()
export class ContactService {
  private readonly logger = new Logger('ContactService');
  private transporter: Transporter | null = null;

  constructor(private readonly config: ConfigService) {}

  /** Resolves only after the SMTP server accepts the message. */
  async sendInquiry(inquiry: CreateContactDto): Promise<void> {
    const settings = readSmtpSettings((key) => this.config.get<string>(key));
    if (!settings) {
      this.logger.warn('Contact inquiry received but SMTP is not configured.');
      throw new ServiceUnavailableException({
        code: 'NOT_CONFIGURED',
        message: 'Contact delivery is not configured.',
      });
    }

    try {
      await this.getTransporter(settings).sendMail({
        from: settings.from,
        to: settings.to,
        replyTo: inquiry.email,
        subject: 'New inquiry from the Tribal Apps website',
        text: buildBody(inquiry),
      });
    } catch (error) {
      this.logger.error(`SMTP delivery failed: ${error instanceof Error ? error.message : 'unknown error'}`);
      throw new BadGatewayException({
        code: 'DELIVERY_FAILED',
        message: 'The message could not be delivered.',
      });
    }
  }

  private getTransporter(settings: SmtpSettings): Transporter {
    this.transporter ??= nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.secure,
      auth: settings.user && settings.pass ? { user: settings.user, pass: settings.pass } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    return this.transporter;
  }
}

function buildBody(inquiry: CreateContactDto): string {
  const service = inquiry.service ? SERVICE_LABELS[inquiry.service] : 'Not specified';
  return [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Service: ${service}`,
    '',
    'Message:',
    inquiry.message,
  ].join('\n');
}
