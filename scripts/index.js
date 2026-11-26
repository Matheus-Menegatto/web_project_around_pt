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

initialCards.forEach((card, name) => {
  console.log(`Name ${name}: ${card[0]} - ${card[1]}`);
});

const editButton = document.querySelector('.profile__edit-button');
const editModal = document.querySelector('#edit-popup');
const closeButton = editModal.querySelector('.popup__close');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');

const nameInput = document.querySelector('.popup__input_type_name');
const jobInput = document.querySelector('.popup__input_type_description');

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

closeButton.addEventListener('click', () => {
  closeModal(editModal);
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
