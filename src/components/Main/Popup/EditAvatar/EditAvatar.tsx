import { useContext, useRef, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateUrl } from '../../../../utils/formValidation';

export default function EditAvatar(): React.JSX.Element {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarRef = useRef<HTMLInputElement>(null);
  const [avatarError, setAvatarError] = useState('');
  const [isValid, setIsValid] = useState(false);

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const error = validateUrl(value);
    setAvatarError(error);
    setIsValid(!error);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!avatarRef.current) {
      return;
    }

    const value = avatarRef.current.value;
    const error = validateUrl(value);
    setAvatarError(error);
    setIsValid(!error);

    if (error) {
      return;
    }

    handleUpdateAvatar({ avatar: value.trim() });
  };

  return (
    <form
      className='popup__form'
      id='edit-avatar-form'
      name='edit-avatar-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='avatar-url'
          className={`popup__input popup__input_type_url${
            avatarError ? ' popup__input_type_error' : ''
          }`}
          name='avatar'
          placeholder='Enlace de la imagen'
          required
          type='url'
          ref={avatarRef}
          onChange={handleInput}
        />
        <span
          className={`popup__error${avatarError ? ' popup__error_visible' : ''}`}
          id='avatar-url-error'
        >
          {avatarError}
        </span>
      </label>
      <button
        className={`button popup__button${
          !isValid ? ' popup__button_disabled' : ''
        }`}
        type='submit'
        disabled={!isValid}
      >
        Guardar
      </button>
    </form>
  );
}
