import { PROFILE_INFO } from './data/content';

export const whatsappLink = (message?: string) =>
  message ? `${PROFILE_INFO.whatsappUrl}?text=${encodeURIComponent(message)}` : PROFILE_INFO.whatsappUrl;

export const DEFAULT_MESSAGE = 'Olá! Vim pelo site da datechnologia e gostaria de conversar sobre um projeto.';

/** Letra de bloco de cada serviço, como nos blocos de uma superquadra */
export const BLOCK_LETTERS = ['A', 'B', 'C', 'D'];

/** Serviço da vitrine → opção correspondente no estimador */
export const SERVICE_TO_ESTIMATOR: Record<string, string | undefined> = {
  'web-pc': 'web',
  mobile: 'mobile',
  'iot-hardware': 'iot',
};
