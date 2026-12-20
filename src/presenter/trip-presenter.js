import {render} from '../render.js';
import FilterView from '../view/filter-view.js';
import SortView from '../view/sort-view.js';
import EventListView from '../view/event-list-view.js';
import EventView from '../view/event-view.js';
import EditEventView from '../view/edit-event-view.js';
import NewEventView from '../view/new-event-view.js';

export default class TripPresenter {
  #tripModel;

  constructor({tripModel}) {
    this.#tripModel = tripModel;
  }

  init() {
    const filtersContainer = document.querySelector('.trip-controls__filters');
    const eventsContainer = document.querySelector('.trip-events');

    const points = this.#tripModel.points;
    const offers = this.#tripModel.offers;
    const destinations = this.#tripModel.destinations;

    render(new FilterView(), filtersContainer);
    render(new SortView(), eventsContainer);

    const eventListComponent = new EventListView();
    render(eventListComponent, eventsContainer);

    const eventListElement = eventListComponent.getElement();

    // Как и в предыдущем задании, сначала показываем форму редактирования.
    const pointToEdit = points[1];

    if (pointToEdit) {
      render(new EditEventView({
        point: pointToEdit,
        destination: destinations.find(
          (item) => item.id === pointToEdit.destinationId
        ),
        destinations,
        offers,
      }), eventListElement);
    }

    render(new NewEventView({
      point: this.#tripModel.emptyPoint,
      destination: null,
      destinations,
      offers,
    }), eventListElement);

    points.forEach((point) => {
      render(new EventView({
        point,
        destination: destinations.find(
          (item) => item.id === point.destinationId
        ),
        offers,
      }), eventListElement);
    });
  }
}
