import type { CardData, PopupConfig } from '../../../types/types';
import ConfirmDelete from '../Popup/ConfirmDelete/ConfirmDelete';
import ImagePopup from '../Popup/ImagePopup/ImagePopup';

type CardProps = {
  card: CardData;
  handleOpenPopup: (popup: PopupConfig) => void;
  handleCardLike: (card: CardData) => Promise<void>;
  handleCardDelete: (card: CardData) => Promise<void>;
};

export default function Card(props: CardProps): React.JSX.Element {
  const { name, link, isLiked } = props.card;

  const imageComponent: PopupConfig = {
    children: <ImagePopup card={props.card} />,
  };

  const confirmDeletePopup: PopupConfig = {
    title: '¿Estás seguro/a?',
    children: (
      <ConfirmDelete onConfirm={() => props.handleCardDelete(props.card)} />
    ),
  };

  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? 'card__like-button_is-active' : ''
  }`;

  return (
    <li className='card'>
      <img
        className='card__image'
        src={link}
        alt={name}
        onClick={() => props.handleOpenPopup(imageComponent)}
      />
      <button
        aria-label='Delete card'
        className='card__delete-button'
        type='button'
        onClick={() => props.handleOpenPopup(confirmDeletePopup)}
      />
      <div className='card__description'>
        <h2 className='card__title'>{name}</h2>
        <button
          aria-label='Like card'
          type='button'
          className={cardLikeButtonClassName}
          onClick={() => props.handleCardLike(props.card)}
        />
      </div>
    </li>
  );
}
