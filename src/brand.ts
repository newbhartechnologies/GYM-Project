export const brand = {
  name: 'Transformation Fitness & Gym',
  short: 'Transformation Gym',
  slug: 'transformation-fitness-gym',
  tagline: 'Strong body. Confident you.',
  address: '42, Elias Road, Agarpara, Kolkata, West Bengal, India.',
  phone: '+91 89108 06633',
  tel: '+918910806633',
  instagram: 'https://www.instagram.com/transformation_gymm/',
  instagramHandle: '@transformation_gymm',
  title: 'Transformation Fitness & Gym | Gym & Personal Training in Agarpara',
  description: 'Start your fitness journey at Transformation Fitness & Gym, Elias Road, Agarpara. Explore strength training, cardio, personal training, membership plans and fitness guidance.',
  directions: 'https://www.google.com/maps/search/?api=1&query=42%2C+Elias+Road%2C+Agarpara%2C+Kolkata%2C+West+Bengal%2C+India',
}

export function whatsappLink(value?: string) {
  const digits=value?.replace(/[^\d]/g,'')
  if (!digits || !/^[1-9]\d{7,14}$/.test(digits)) return undefined
  return 'https://wa.me/'+digits+'?text='+encodeURIComponent('Hello Transformation Fitness & Gym! I would like to know more about your membership plans and personal training services. Please share the details.')
}
