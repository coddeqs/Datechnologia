import { PROFILE_INFO } from './data/content';

export const whatsappLink = (message?: string) =>
  message ? `${PROFILE_INFO.whatsappUrl}?text=${encodeURIComponent(message)}` : PROFILE_INFO.whatsappUrl;

export const DEFAULT_MESSAGE = 'Olá! Vim pelo site da datechnologia e gostaria de conversar sobre um projeto.';

/** Serviço da vitrine → opção correspondente no estimador */
export const SERVICE_TO_ESTIMATOR: Record<string, string | undefined> = {
  'web-pc': 'web',
  mobile: 'mobile',
  'iot-hardware': 'iot',
};

/** Pinos do chip: os quatro serviços, rotulados de forma curta */
export const SERVICE_PINS = [
  { id: 'web-pc', label: 'Sites e sistemas', href: '#servico-web-pc' },
  { id: 'mobile', label: 'Aplicativos', href: '#servico-mobile' },
  { id: 'iot-hardware', label: 'Automação e IoT', href: '#servico-iot-hardware' },
  { id: 'eng-refactor', label: 'Manutenção', href: '#servico-eng-refactor' },
];
