import { useContext } from 'react';
import CurrentUserContext from '../../contexts/CurrentUserContext';
import type { CardData, PopupConfig } from '../../types/types';
import Popup from './Popup/Popup';
import NewCard from './Popup/NewCard/NewCard';
import EditProfile from './Popup/EditProfile/EditProfile';
import EditAvatar from './Popup/EditAvatar/EditAvatar';
import Card from './Card/Card';

type MainProps = {
  cards: CardData[];
  handleOpenPopup: (popup: PopupConfig) => void;
  handleClosePopup: () => void;
  popup: PopupConfig | null;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function Main(props: MainProps): React.JSX.Element {
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup: PopupConfig = {
    title: 'Nuevo lugar',
    children: <NewCard />,
  };

  const editProfilePopup: PopupConfig = {
    title: 'Editar perfil',
    children: <EditProfile />,
  };

  const editAvatarPopup: PopupConfig = {
    title: 'Cambiar foto de perfil',
    children: <EditAvatar />,
  };

  return (
    <main className='content'>
      <section className='profile page__section'>
        <img
          className='profile__image'
          src={currentUser?.avatar}
          alt={currentUser?.name || 'Avatar'}
          onClick={() => props.handleOpenPopup(editAvatarPopup)}
        />
        <div className='profile__info'>
          <h1 className='profile__title'>{currentUser?.name}</h1>
          <button
            aria-label='Editar perfil'
            className='profile__edit-button'
            type='button'
            onClick={() => props.handleOpenPopup(editProfilePopup)}
          />
          <p className='profile__description'>{currentUser?.about}</p>
        </div>
        <button
          aria-label='Add card'
          className='profile__add-button'
          type='button'
          onClick={() => props.handleOpenPopup(newCardPopup)}
        />
      </section>
      <section className='cards page__section'>
        <ul className='cards__list'>
          {props.cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={props.handleOpenPopup}
              handleCardLike={props.handleCardLike}
              handleCardDelete={props.handleCardDelete}
            />
          ))}
        </ul>
      </section>
      {props.popup && (
        <Popup
          onClose={props.handleClosePopup}
          title={props.popup.title}
          isOpen={props.popup !== null}
        >
          {props.popup.children}
        </Popup>
      )}
    </main>
  );
}
