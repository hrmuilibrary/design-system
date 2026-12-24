import type { TranslationLocale } from '../../types';

interface UnderConstructionTranslations {
  title: string;
  description: string;
}

export const UNDER_CONSTRUCTION_TRANSLATIONS: Record<
  TranslationLocale,
  UnderConstructionTranslations
> = {
  'en-US': {
    title: "We'll be back soon",
    description:
      "We're currently performing scheduled maintenance to make your experience even better. Please check back shortly.",
  },
  'ru-RU': {
    title: 'Мы скоро вернёмся',
    description:
      'Сейчас проводятся плановые технические работы, чтобы сделать сервис ещё удобнее. Пожалуйста, зайдите чуть позже.',
  },
  'hy-AM': {
    title: 'Շուտով կվերադառնանք',
    description:
      'Այժմ իրականացվում են պլանային տեխնիկական աշխատանքներ՝ Ձեր փորձն ավելի լավը դարձնելու համար։ Խնդրում ենք այցելել մի փոքր ուշ։',
  },
};
