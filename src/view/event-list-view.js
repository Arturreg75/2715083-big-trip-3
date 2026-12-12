import {createElement} from '../render.js';

export default class EventListView {
  #element = null;

  getElement() {
    if (this.#element === null) {
      this.#element = createElement(this.getTemplate());
    }

    return this.#element;
  }

  getTemplate() {
    return '<ul class="trip-events__list"></ul>';
  }
}
