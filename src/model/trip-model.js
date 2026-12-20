import {
  getPoints,
  getOffers,
  getDestinations,
  getEmptyPoint,
} from '../mock/data.js';

export default class TripModel {
  get points() {
    return getPoints();
  }

  get offers() {
    return getOffers();
  }

  get destinations() {
    return getDestinations();
  }

  get emptyPoint() {
    return getEmptyPoint();
  }
}
