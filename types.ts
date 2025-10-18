
export enum Sender {
  USER = 'user',
  BOT = 'bot',
  SYSTEM = 'system',
}

export enum MessageType {
  TEXT = 'text',
  OPTIONS = 'options',
  REGISTRATION_FORM = 'registration_form',
  REGISTRATION_CARD = 'registration_card',
  CALENDLY = 'calendly',
}

export interface RegistrationData {
  fullName: string;
  cnic: string;
  course: string;
  email: string;
  phone: string;
  photoUrl: string;
}

export interface Message {
  id: string;
  sender: Sender;
  type: MessageType;
  text?: string;
  options?: string[];
  registrationData?: RegistrationData;
}
