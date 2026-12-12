import {render} from '../render.js';
import FilterView from '../view/filter-view.js';
import SortView from '../view/sort-view.js';
import EventListView from '../view/event-list-view.js';
import EventView from '../view/event-view.js';
import EditEventView from '../view/edit-event-view.js';
import NewEventView from '../view/new-event-view.js';

const EVENT_COUNT = 3;

export default class TripPresenter {
  init() {
    const filtersContainer = document.querySelector('.trip-controls__filters');
    const eventsContainer = document.querySelector('.trip-events');

    render(new FilterView(), filtersContainer);
    render(new SortView(), eventsContainer);

    const eventListComponent = new EventListView();
    render(eventListComponent, eventsContainer);

    const eventListElement = eventListComponent.getElement();

    render(new EditEventView(), eventListElement);
    render(new NewEventView(), eventListElement);

    for (let index = 0; index < EVENT_COUNT; index++) {
      render(new EventView(), eventListElement);
    }
  }
}
