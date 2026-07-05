export interface Review {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Arben Krasniqi',
    role: 'Homeowner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'Elegant Home transformed our living room completely. The quality of the sofa and the attention to detail exceeded our expectations. Highly recommended!',
  },
  {
    id: '2',
    name: 'Besiana Hoxha',
    role: 'Interior Designer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'As an interior designer, I only recommend the best to my clients. Elegant Home offers premium furniture with modern designs and excellent customer service.',
  },
  {
    id: '3',
    name: 'Driton Mehmeti',
    role: 'Business Owner',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'We furnished our entire office with Elegant Home. The executive chairs and desks are not only beautiful but incredibly comfortable for long workdays.',
  },
  {
    id: '4',
    name: 'Shqipe Gashi',
    role: 'Newlywed',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'From bedroom to dining room, every piece we bought was stunning. The team helped us choose the perfect colors and materials for our new home.',
  },
];
