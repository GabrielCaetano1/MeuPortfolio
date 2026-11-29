import type { L } from '../i18n/I18nProvider'

export const profile = {
  firstName: 'Gabriel',
  lastName: 'Caetano',
  location: { pt: 'Fortaleza · CE', en: 'Fortaleza · Brazil' } satisfies L,
  stackLine: 'react · typescript · c# · python',

  // TODO: defina o e-mail público de contato. Vazio = links de e-mail ficam ocultos.
  email: '',
  github: 'https://github.com/GabrielCaetano1',
  linkedin: 'https://www.linkedin.com/in/gabriel-caetano-492a512bb/',
  // TODO: coloque o PDF em public/cv.pdf e troque para '/cv.pdf'. Vazio = botão oculto.
  cvUrl: '',

  // TODO: revisar com o "Sobre" do LinkedIn.
  // Trechos entre ** ficam destacados na cor de destaque.
  about: {
    pt: 'Sou desenvolvedor full-stack em Fortaleza. No **Grupo Illa** construo o **Wave** e o **Hermes**, de **C# / .NET** a **React + TypeScript**, transformando processos manuais em sistemas rápidos. Estudo **arquitetura de software** e **IA**, e faço faculdade no **Senac**.',
    en: "I'm a full-stack developer in Fortaleza, Brazil. At **Grupo Illa** I build **Wave** and **Hermes**, from **C# / .NET** to **React + TypeScript**, turning manual processes into fast systems. I study **software architecture** and **AI**, and I'm in college at **Senac**.",
  } satisfies L,
}
