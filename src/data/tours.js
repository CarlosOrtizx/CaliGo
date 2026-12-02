export const TOURS = [
  {
    id: '1',
    title: 'Iglesia La Ermita',
    badge: 'POPULAR',
    rating: 4.8,
    location: 'Centro histórico',
    price: 35000,
    duration: '3 horas',
    departure: '9:00 AM',
    image: require('../../assets/img/imgiglesia.png'), // <-- NUEVO
    route: [
      { name: 'Parque de los Poetas', desc: 'Punto de encuentro · 15 min' },
      { name: 'Iglesia La Ermita', desc: 'Visita guiada · 40 min' },
      { name: 'Teatro Municipal', desc: 'Historia y arquitectura · 30 min' },
      { name: 'Plaza de Cayzedo', desc: 'Recorrido libre · 20 min' },
    ],
  },
  {
    id: '2',
    title: 'Mirador de San Antonio',
    badge: 'TOP',
    rating: 4.9,
    location: 'San Antonio',
    price: 28000,
    duration: '2 horas',
    departure: '4:00 PM',
    image: require('../../assets/img/imgmirador.png'), // <-- NUEVO
    route: [
      { name: 'Subida al Barrio San Antonio', desc: 'Caminata guiada · 20 min' },
      { name: 'Mirador de San Antonio', desc: 'Vista panorámica · 30 min' },
      { name: 'Iglesia de San Antonio', desc: 'Visita cultural · 25 min' },
      { name: 'Callejón de los Gatos', desc: 'Arte y fotografía · 15 min' },
    ],
  },
  {
    id: '3',
    title: 'Cristo Rey',
    badge: '',
    rating: 4.7,
    location: 'Los Andes',
    price: 42000,
    duration: '3.5 horas',
    departure: '10:00 AM',
    image: require('../../assets/img/imgcristo.png'), // <-- NUEVO
    route: [
      { name: 'Parque del Acueducto', desc: 'Punto de encuentro · 10 min' },
      { name: 'Sendero ecológico', desc: 'Caminata · 45 min' },
      { name: 'Monumento a Cristo Rey', desc: 'Visita y fotos · 40 min' },
      { name: 'Mirador de la ciudad', desc: 'Descanso · 20 min' },
    ],
  },
];

export const DRIVER = {
  name: 'Jhon',
  role: 'Guía turístico certificado',
  rating: 5.0,
  reviews: 248,
  experience: '3 años en CaliGo',
  vehicle: 'Renault Logan',
  color: 'Blanco',
  doors: '4 puertas',
  plate: 'EBW 213', // <-- Placa actualizada según la foto
  eta: '4 minutos',
  image: require('../../assets/img/imgconductor.png'), // <-- NUEVA FOTO
  vehicleImage: require('../../assets/img/imgvehiculo.png'), // <-- NUEVA FOTO
};