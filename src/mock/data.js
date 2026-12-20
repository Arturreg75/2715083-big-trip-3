const points = [
  {
    id: 'point-1',
    type: 'taxi',
    destinationId: 'amsterdam',
    dateFrom: '2019-03-18T10:30',
    dateTo: '2019-03-18T11:00',
    basePrice: 20,
    isFavorite: true,
    selectedOfferIds: ['taxi-uber'],
  },
  {
    id: 'point-2',
    type: 'flight',
    destinationId: 'chamonix',
    dateFrom: '2019-03-18T12:25',
    dateTo: '2019-03-18T13:35',
    basePrice: 160,
    isFavorite: false,
    selectedOfferIds: ['flight-luggage', 'flight-comfort'],
  },
  {
    id: 'point-3',
    type: 'drive',
    destinationId: 'geneva',
    dateFrom: '2019-03-19T16:00',
    dateTo: '2019-03-19T17:00',
    basePrice: 20,
    isFavorite: false,
    selectedOfferIds: [],
  },
];

const offers = [
  { id: 'taxi-uber', type: 'taxi', title: 'Order Uber', price: 20 },
  { id: 'flight-luggage', type: 'flight', title: 'Add luggage', price: 50 },
  { id: 'flight-comfort', type: 'flight', title: 'Switch to comfort', price: 80 },
  { id: 'flight-meal', type: 'flight', title: 'Add meal', price: 15 },
  { id: 'flight-seats', type: 'flight', title: 'Choose seats', price: 5 },
  { id: 'drive-car', type: 'drive', title: 'Rent a car', price: 200 },
];

const destinations = [
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    description: 'Amsterdam is the capital of the Netherlands, known for its canals and historic streets.',
    pictures: [],
  },
  {
    id: 'chamonix',
    name: 'Chamonix',
    description: 'Chamonix-Mont-Blanc is a resort area near the junction of France, Switzerland and Italy. At the base of Mont Blanc, it is renowned for its skiing.',
    pictures: [
      {
        src: 'https://picsum.photos/id/1018/248/152',
        description: 'Mountains near Chamonix',
      },
      {
        src: 'https://picsum.photos/id/1015/248/152',
        description: 'Mountain landscape',
      },
    ],
  },
  {
    id: 'geneva',
    name: 'Geneva',
    description: 'Geneva is a city in Switzerland, situated beside Lake Geneva.',
    pictures: [],
  },
];

export const getPoints = () => points.map((point) => ({
  ...point,
  selectedOfferIds: [...point.selectedOfferIds],
}));

export const getOffers = () => offers.map((offer) => ({ ...offer }));

export const getDestinations = () => destinations.map((destination) => ({
  ...destination,
  pictures: destination.pictures.map((picture) => ({ ...picture })),
}));

export const getEmptyPoint = () => ({
  id: 'new',
  type: 'flight',
  destinationId: null,
  dateFrom: null,
  dateTo: null,
  basePrice: 0,
  isFavorite: false,
  selectedOfferIds: [],
});
