/**
 * Bot Configuration Types
 */

export interface BotButton {
  text: string;
  url: string;
}

export interface BotConfig {
  // Bot metadata
  name: string;
  description?: string;

  // Consultant information
  consultants: {
    names: string[];
    role: string;
  };

  // Welcome message content
  welcome: {
    greeting: string; // e.g., "⚜️ Merhaba {username}! ⚜️"
    introduction: string; // Main introduction text
    partnershipInfo: {
      title: string;
      description: string;
      benefits: string[];
    };
    offer: {
      title: string;
      bonus: string;
      freeSpins?: string;
    };
    loginLink: {
      label: string;
      url: string;
    };
    supportMessage: string;
  };

  // Media files (optional)
  media?: {
    image?: string; // Path to image file
    video?: string; // Path to video file
  };

  // Buttons
  buttons: BotButton[];
}

