export const WHATSAPP_NUMBER = '5516996213751';
export const WHATSAPP_DISPLAY = '(16) 99621-3751';
export const PHONE_DISPLAY = '(16) 3968-5000';
export const PHONE_HREF = 'tel:+551639685000';
export const INSTAGRAM_URL = 'https://www.instagram.com/arcomsolucoesindustriais';
export const FACEBOOK_URL = 'https://www.facebook.com/arcomsolucoesindustriais';
export const LOCATION_URL = 'https://share.google/Se9xsrNnqqu1ABwUb';
export const LOCATION_ADDRESS =
  'Rua Hélio Pinto Cardoso, 80 - Jardim Itapora, Ribeirão Preto - SP, 14092-250';

export const WHATSAPP_MESSAGES = {
  main: 'Olá! Vim pelo site da Arcom Soluções Industriais e gostaria de solicitar um orçamento.',
  quick: 'Olá! Vim pelo site e gostaria de um orçamento.',
  compressors: 'Olá! Vim pelo site e gostaria de informações sobre compressores de ar.',
  dryers: 'Olá! Vim pelo site e gostaria de informações sobre secadores de ar.',
  parts: 'Olá! Vim pelo site e gostaria de informações sobre peças.',
  rental: 'Olá! Vim pelo site e gostaria de informações sobre locação de equipamentos.',
  technical: 'Olá! Vim pelo site e gostaria de informações sobre assistência técnica.',
  projects: 'Olá! Vim pelo site e gostaria de informações sobre projetos de ar comprimido.',
  ducts: 'Olá! Vim pelo site e gostaria de informações sobre fabricação de dutos para exaustão.',
  engineering:
    'Olá! Vim pelo site e gostaria de informações sobre engenharia e instalações de ar comprimido.',
  kaeser: 'Olá! Vim pelo site e gostaria de informações sobre produtos Kaeser.',
  hb: 'Olá! Vim pelo site e gostaria de informações sobre produtos HB.',
};

export function whatsappLink(message = WHATSAPP_MESSAGES.main) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Marcas', href: '#marcas' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Engenharia', href: '#engenharia' },
  { label: 'Contato', href: '#contato' },
];

export const SERVICES = [
  {
    id: 'compressores',
    icon: 'gauge',
    title: 'Venda de compressores de ar',
    description:
      'Comercialização de compressores de ar para aplicações industriais, com orientação para a definição do equipamento.',
    message: WHATSAPP_MESSAGES.compressors,
    span: 'lg:col-span-2',
  },
  {
    id: 'secadores',
    icon: 'droplets',
    title: 'Venda de secadores de ar',
    description:
      'Comercialização de secadores de ar para sistemas de ar comprimido.',
    message: WHATSAPP_MESSAGES.dryers,
  },
  {
    id: 'pecas',
    icon: 'cog',
    title: 'Peças para compressores e secadores',
    description:
      'Comercialização de peças para compressores e secadores de ar.',
    message: WHATSAPP_MESSAGES.parts,
    image: {
      src: '/images/servico-pecas.jpg',
      alt: 'Peças e componentes para compressores e secadores',
      label: 'Peças para compressores e secadores',
      filename: 'servico-pecas.jpg',
    },
  },
  {
    id: 'locacao',
    icon: 'calendar',
    title: 'Locação de equipamentos',
    description: 'Locação de compressores e secadores de ar.',
    message: WHATSAPP_MESSAGES.rental,
    image: {
      src: '/images/servico-locacao.jpg',
      alt: 'Compressores de ar disponíveis para locação',
      label: 'Locação de equipamentos',
      filename: 'servico-locacao.jpg',
    },
  },
  {
    id: 'assistencia',
    icon: 'wrench',
    title: 'Assistência técnica',
    description:
      'Assistência técnica em compressores e secadores, com atendimento Kaeser, HB e multimarcas.',
    message: WHATSAPP_MESSAGES.technical,
    featured: true,
  },
  {
    id: 'projetos',
    icon: 'compass',
    title: 'Projetos de ar comprimido',
    description:
      'Projetos de sistemas de ar comprimido, incluindo projetos de sala de máquinas.',
    message: WHATSAPP_MESSAGES.projects,
    span: 'lg:col-span-3',
  },
];

export const GALLERY_IMAGES = Array.from({ length: 5 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    src: `/images/galeria-${number}.png`,
    filename: `galeria-${number}.png`,
    alt: `Imagem ${number} da galeria da Arcom Soluções Industriais`,
    label: `Galeria ${number}`,
  };
});
