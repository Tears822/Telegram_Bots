import { BotConfig } from '../types/config';

/**
 * Build the welcome message from configuration
 */
export function buildWelcomeMessage(config: BotConfig, username: string): string {
  const { welcome, consultants } = config;

  // Replace {username} placeholder
  let message = welcome.greeting.replace(/{username}/g, username || 'there');

  // Add consultant introduction
  const consultantNames = consultants.names.join(' ve ');
  message += `\n\n${welcome.introduction.replace(/{consultants}/g, consultantNames)}`;

  // Add partnership information
  if (welcome.partnershipInfo) {
    message += `\n\n${welcome.partnershipInfo.title}`;
    message += `\n\n${welcome.partnershipInfo.description}`;
    
    if (welcome.partnershipInfo.benefits && welcome.partnershipInfo.benefits.length > 0) {
      message += '\n\n';
      welcome.partnershipInfo.benefits.forEach(benefit => {
        message += `\n${benefit}`;
      });
    }
  }

  // Add offer information
  if (welcome.offer) {
    message += `\n\n${welcome.offer.title}`;
    message += `\n\n${welcome.offer.bonus}`;
    if (welcome.offer.freeSpins) {
      message += `\n${welcome.offer.freeSpins}`;
    }
  }

  // Add login link
  if (welcome.loginLink) {
    message += `\n\n${welcome.loginLink.label}`;
    message += `\n👉 ${welcome.loginLink.url}`;
  }

  // Add support message
  if (welcome.supportMessage) {
    message += `\n\n${welcome.supportMessage}`;
  }

  return message;
}

