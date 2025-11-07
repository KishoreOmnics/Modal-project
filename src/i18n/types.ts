import { type MessageFormatElement } from 'react-intl';

export type LanguageCode = 'en' | 'fr' | 'ar' | 'zh';

export type LanguageDirection = 'ltr' | 'rtl';

<<<<<<< HEAD
export interface ITeamMember {
  filename?: string;
  fallback?: string;
}

export interface IProjects2Item {
  logo?: string;
  name: string;
  description: string;
  startDate?: string;
  endDate?: string;
  status: {
    label: string;
    variant: string;
  };
  progress: {
    variant: string;
    value: number;
  };
  team?: {
    group?: ITeamMember[];
    more?: { number?: number; variant?: string };
  };
}



=======
>>>>>>> f75884836e8f8c201a30a0790edf677c58566761
export interface Language {
  label: string;
  code: LanguageCode;
  direction: LanguageDirection;
  flag: string;
  messages: Record<string, string> | Record<string, MessageFormatElement[]>;
}

export interface I18nProviderProps {
  currenLanguage: Language;
  isRTL: () => boolean;

  changeLanguage: (lang: Language) => void;
}
