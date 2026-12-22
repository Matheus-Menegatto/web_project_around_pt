const initialCards = [
  [
    'Vale de Yosemite',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg',
  ],
  [
    'Lago Louise',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg',
  ],
  [
    'Montanhas Carecas',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg',
  ],
  [
    'Latemar',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg',
  ],
  [
    'Parque Nacional de Vanoise',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg',
  ],
  [
    'Lago di Braies',
    'https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago-di-braies.jpg',
  ],
];

const cardTemplate = document.querySelector('#card-template');
const cardList = document.querySelector('.cards__list');

const imageModal = document.querySelector('#image-popup');
const closeImageModal = imageModal.querySelector('.popup__close');

const popupImage = imageModal.querySelector('.popup__image');
const popupCaption = imageModal.querySelector('.popup__caption');

function handleImageClick(evt) {
  popupImage.src = evt.target.src;
  popupImage.alt = evt.target.alt;

  popupCaption.textContent = evt.target.alt;

  openModal(imageModal);
}

function handleLikeButton(evt) {
  evt.target.classList.toggle('card__like-button_is-active');
}

function getCardElement(
  name = 'Lugar sem nome',
  link = './images/placeholder.jpg',
) {
  const cardElement = cardTemplate.content
    .querySelector('.card')
    .cloneNode(true);

  const cardTitle = cardElement.querySelector('.card__title');
  const cardImage = cardElement.querySelector('.card__image');

  const likeButton = cardElement.querySelector('.card__like-button');
  const deleteButton = cardElement.querySelector('.card__delete-button');

  cardTitle.textContent = name;
  cardImage.src = link;
  cardImage.alt = name;

  likeButton.addEventListener('click', handleLikeButton);
  deleteButton.addEventListener('click', () => {
    cardElement.remove();
  });

  cardImage.addEventListener('click', handleImageClick);

  return cardElement;
}

closeImageModal.addEventListener('click', () => {
  closeModal(imageModal);
});

function renderCard(name, link, container) {
  const cardElement = getCardElement(name, link);

  container.prepend(cardElement);
}

initialCards.forEach((card) => {
  renderCard(card[0], card[1], cardList);
});

const editButton = document.querySelector('.profile__edit-button');
const addButton = document.querySelector('.profile__add-button');

const editModal = document.querySelector('#edit-popup');
const closeEditModal = editModal.querySelector('.popup__close');

const newCardModal = document.querySelector('#new-card-popup');
const closeNewCardModal = newCardModal.querySelector('.popup__close');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');

const nameInput = document.querySelector('.popup__input_type_name');
const jobInput = document.querySelector('.popup__input_type_description');

const cardInput = document.querySelector('.popup__input_type_card-name');
const urlInput = document.querySelector('.popup__input_type_url');

function openModal(modal) {
  modal.classList.add('popup_is-opened');
}

function closeModal(modal) {
  modal.classList.remove('popup_is-opened');
}

function fillProfileForm() {
  nameInput.value = profileTitle.textContent;
  jobInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  openModal(editModal);
}

editButton.addEventListener('click', handleOpenEditModal);
addButton.addEventListener('click', () => {
  openModal(newCardModal);
});

closeEditModal.addEventListener('click', () => {
  closeModal(editModal);
});
closeNewCardModal.addEventListener('click', () => {
  closeModal(newCardModal);
});

let formElement = document.querySelector('.popup__form');

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  const name = nameInput.value;
  const job = jobInput.value;

  profileTitle.textContent = name;
  profileDescription.textContent = job;

  closeModal(editModal);
}

formElement.addEventListener('submit', handleProfileFormSubmit);

let cardFormElement = document.querySelector('#new-card-form');

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const card = cardInput.value;
  const url = urlInput.value;

  renderCard(card, url, cardList);

  closeModal(newCardModal);
}

cardFormElement.addEventListener('submit', handleCardFormSubmit);
