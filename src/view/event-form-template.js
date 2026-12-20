import {
  escapeHtml,
  getTypeLabel,
  getFormDate,
} from '../utils.js';

const EVENT_TYPES = [
  'taxi',
  'bus',
  'train',
  'ship',
  'drive',
  'flight',
  'check-in',
  'sightseeing',
  'restaurant',
];

const getTypeOptions = (point, suffix) => EVENT_TYPES.map((type) => `
  <div class="event__type-item">
    <input
      id="event-type-${type}-${suffix}"
      class="event__type-input visually-hidden"
      type="radio"
      name="event-type"
      value="${type}"
      ${type === point.type ? 'checked' : ''}
    >
    <label
      class="event__type-label event__type-label--${type}"
      for="event-type-${type}-${suffix}"
    >${getTypeLabel(type)}</label>
  </div>
`).join('');

const getDestinationOptions = (destinations) => destinations.map(
  (destination) => `<option value="${escapeHtml(destination.name)}"></option>`
).join('');

const getOffersSection = (point, offers, suffix) => {
  const availableOffers = offers.filter((offer) => offer.type === point.type);

  if (availableOffers.length === 0) {
    return '';
  }

  return `
    <section class="event__section event__section--offers">
      <h3 class="event__section-title event__section-title--offers">Offers</h3>

      <div class="event__available-offers">
        ${availableOffers.map((offer) => `
          <div class="event__offer-selector">
            <input
              class="event__offer-checkbox visually-hidden"
              id="event-offer-${escapeHtml(offer.id)}-${suffix}"
              type="checkbox"
              name="event-offer-${escapeHtml(offer.id)}"
              ${point.selectedOfferIds.includes(offer.id) ? 'checked' : ''}
            >
            <label
              class="event__offer-label"
              for="event-offer-${escapeHtml(offer.id)}-${suffix}"
            >
              <span class="event__offer-title">${escapeHtml(offer.title)}</span>
              &plus;&euro;&nbsp;<span class="event__offer-price">${offer.price}</span>
            </label>
          </div>
        `).join('')}
      </div>
    </section>
  `;
};

const getDestinationSection = (destination) => {
  if (!destination || (!destination.description && destination.pictures.length === 0)) {
    return '';
  }

  return `
    <section class="event__section event__section--destination">
      <h3 class="event__section-title event__section-title--destination">
        Destination
      </h3>

      ${destination.description
    ? `<p class="event__destination-description">${escapeHtml(destination.description)}</p>`
    : ''}

      ${destination.pictures.length > 0 ? `
        <div class="event__photos-container">
          <div class="event__photos-tape">
            ${destination.pictures.map((picture) => `
              <img
                class="event__photo"
                src="${escapeHtml(picture.src)}"
                alt="${escapeHtml(picture.description)}"
              >
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>
  `;
};

export const getEventFormTemplate = ({
  point,
  destination,
  destinations,
  offers,
  isNew,
}) => {
  const suffix = isNew
    ? 'new'
    : String(point.id).replace(/[^a-zA-Z0-9-]/g, '');

  const typeLabel = getTypeLabel(point.type);
  const offersSection = getOffersSection(point, offers, suffix);
  const destinationSection = getDestinationSection(destination);

  return `
    <li class="trip-events__item">
      <form class="event event--edit" action="#" method="post">
        <header class="event__header">
          <div class="event__type-wrapper">
            <label
              class="event__type event__type-btn"
              for="event-type-toggle-${suffix}"
            >
              <span class="visually-hidden">Choose event type</span>
              <img
                class="event__type-icon"
                width="17"
                height="17"
                src="img/icons/${escapeHtml(point.type)}.png"
                alt="Event type icon"
              >
            </label>

            <input
              class="event__type-toggle visually-hidden"
              id="event-type-toggle-${suffix}"
              type="checkbox"
            >

            <div class="event__type-list">
              <fieldset class="event__type-group">
                <legend class="visually-hidden">Event type</legend>
                ${getTypeOptions(point, suffix)}
              </fieldset>
            </div>
          </div>

          <div class="event__field-group event__field-group--destination">
            <label
              class="event__label event__type-output"
              for="event-destination-${suffix}"
            >${typeLabel}</label>

            <input
              class="event__input event__input--destination"
              id="event-destination-${suffix}"
              type="text"
              name="event-destination"
              value="${destination ? escapeHtml(destination.name) : ''}"
              list="destination-list-${suffix}"
            >

            <datalist id="destination-list-${suffix}">
              ${getDestinationOptions(destinations)}
            </datalist>
          </div>

          <div class="event__field-group event__field-group--time">
            <label class="visually-hidden" for="event-start-time-${suffix}">
              From
            </label>
            <input
              class="event__input event__input--time"
              id="event-start-time-${suffix}"
              type="text"
              name="event-start-time"
              value="${getFormDate(point.dateFrom)}"
            >

            &mdash;

            <label class="visually-hidden" for="event-end-time-${suffix}">
              To
            </label>
            <input
              class="event__input event__input--time"
              id="event-end-time-${suffix}"
              type="text"
              name="event-end-time"
              value="${getFormDate(point.dateTo)}"
            >
          </div>

          <div class="event__field-group event__field-group--price">
            <label class="event__label" for="event-price-${suffix}">
              <span class="visually-hidden">Price</span>
              &euro;
            </label>
            <input
              class="event__input event__input--price"
              id="event-price-${suffix}"
              type="text"
              name="event-price"
              value="${point.basePrice}"
            >
          </div>

          <button class="event__save-btn btn btn--blue" type="submit">
            Save
          </button>

          <button class="event__reset-btn" type="reset">
            ${isNew ? 'Cancel' : 'Delete'}
          </button>

          ${isNew ? '' : `
            <button class="event__rollup-btn" type="button">
              <span class="visually-hidden">Open event</span>
            </button>
          `}
        </header>

        ${offersSection || destinationSection ? `
          <section class="event__details">
            ${offersSection}
            ${destinationSection}
          </section>
        ` : ''}
      </form>
    </li>
  `;
};
