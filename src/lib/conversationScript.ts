import { ChatStep } from './chatEngine';

export const conversationScript: ChatStep[] = [
  {
    id: 'name',
    botMessage: 'Hi there! 👋 Welcome to TenanTowner. To get started, what is your name?',
    inputType: 'text',
    placeholder: 'Enter your name'
  },
  {
    id: 'phone',
    botMessage: 'Nice to meet you! What is the best phone number to reach you at? (10-digit mobile number)',
    inputType: 'text',
    placeholder: 'e.g. 9876543210',
    validation: (value: string) => {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(value.replace(/\s+/g, ''))) {
        return 'Please enter a valid 10-digit Indian mobile number.';
      }
      return true;
    }
  },
  {
    id: 'location',
    botMessage: 'Got it. Where are you looking to rent a property?',
    inputType: 'text',
    placeholder: 'e.g. Sector 62, Noida'
  },
  {
    id: 'propertyType',
    botMessage: 'What type of property are you interested in?',
    inputType: 'quickReply',
    options: ['1BHK', '2BHK', '3BHK', 'PG/Shared', 'Other']
  },
  {
    id: 'budget',
    botMessage: 'What is your approximate budget?',
    inputType: 'quickReply',
    options: ['Under 15k', '15k-25k', '25k-40k', '40k+']
  },
  {
    id: 'tenantType',
    botMessage: 'Who will be staying in the property?',
    inputType: 'quickReply',
    options: ['Family', 'Bachelor Male', 'Bachelor Female', 'Couple']
  },
  {
    id: 'furnishing',
    botMessage: 'What are your furnishing requirements?',
    inputType: 'quickReply',
    options: ['Fully Furnished', 'Semi Furnished', 'Unfurnished']
  },
  {
    id: 'moveInDate',
    botMessage: 'When are you planning to move in?',
    inputType: 'quickReply',
    options: ['Immediate', 'Within 15 days', 'Within a month', 'Flexible']
  },
  {
    id: 'requirements',
    botMessage: 'Any other specific requirements or preferences? (e.g. Pet friendly, Gym, Parking)',
    inputType: 'text',
    placeholder: 'Type your requirements or select Skip',
    options: ['Skip']
  }
];
