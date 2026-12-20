import {createElement} from '../render.js';
import {
  escapeHtml,
  getTypeLabel,
  getDateAttribute,
  getDateTimeAttribute,
  getDisplayDate,
  getDisplayTime,
  getDuration,
} from '../utils.js';

export default class EventView {
  #element = null;
  #point;
  #destination;
  #offers;

  constructor({point, destination, offers}) {
    this.#point = point;
    this.#destination = destination;
    this.#offers = offers;
  }

  getElement() {
    if (this.#element === null) {
      this.#element = createElement(this.getTemplate());
    }

    return this.#element;
  }

  getTemplate() {
    const point = this.#point;
    const destinationName = this.#destination?.name ?? '';

    const selectedOffers = this.#offers.filter(
      (offer) =>
        offer.type === point.type &&
        point.selectedOfferIds.includes(offer.id)
    );

    return `
      <li class="trip-events__item">
        <div class="event">
          <time class="event__date" datetime="${getDateAttribute(point.dateFrom)}">
            ${getDisplayDate(point.dateFrom)}
          </time>

          <div class="event__type">
            <img
              class="event__type-icon"
              width="42"
              height="42"
              src="img/icons/${escapeHtml(point.type)}.png"
              alt="Event type icon"
            >
          </div>

          <h3 class="event__title">
            ${getTypeLabel(point.type)} ${escapeHtml(destinationName)}
          </h3>

          <div class="event__schedule">
            <p class="event__time">
              <time
                class="event__start-time"
                datetime="${getDateTimeAttribute(point.dateFrom)}"
              >${getDisplayTime(point.dateFrom)}</time>
              &mdash;
              <time
                class="event__end-time"
                datetime="${getDateTimeAttribute(point.dateTo)}"
              >${getDisplayTime(point.dateTo)}</time>
            </p>

            <p class="event__duration">
              ${getDuration(point.dateFrom, point.dateTo)}
            </p>
          </div>

          <p class="event__price">
            &euro;&nbsp;<span class="event__price-value">
              ${point.basePrice}
            </span>
          </p>

          ${selectedOffers.length > 0 ? `
            <h4 class="visually-hidden">Offers:</h4>
            <ul class="event__selected-offers">
              ${selectedOffers.map((offer) => `
                <li class="event__offer">
                  <span class="event__offer-title">
                    ${escapeHtml(offer.title)}
                  </span>
                  &plus;&euro;&nbsp;
                  <span class="event__offer-price">${offer.price}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}

          <button
            class="event__favorite-btn
              ${point.isFavorite ? 'event__favorite-btn--active' : ''}"
            type="button"
          >
            <span class="visually-hidden">Add to favorite</span>
            <svg
              class="event__favorite-icon"
              width="28"
              height="28"
              viewBox="0 0 28 28"
            >
              <path d="M14 21l-8.22899 4.3262 1.57159-9.1631L.685209 9.67376 9.8855 8.33688 14 0l4.1145 8.33688 9.2003 1.33688-6.6574 6.48934 1.5716 9.1631L14 21z"/>
            </svg>
          </button>

          <button class="event__rollup-btn" type="button">
            <span class="visually-hidden">Open event</span>
          </button>
        </div>
      </li>
    `;
  }
}
