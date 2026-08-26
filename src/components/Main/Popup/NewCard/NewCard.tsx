import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateText, validateUrl } from '../../../../utils/formValidation';

export default function NewCard(): React.JSX.Element {
  const { handleAddPlaceSubmit } = useContext(CurrentUserContext);
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [nameError, setNameError] = useState('');
  const [linkError, setLinkError] = useState('');

  const isFormValid =
    !validateText(name, 2, 30, 'El título') && !validateUrl(link);

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setName(value);
    setNameError(validateText(value, 2, 30, 'El título'));
  };

  const handleLinkChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setLink(value);
    setLinkError(validateUrl(value));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextNameError = validateText(name, 2, 30, 'El título');
    const nextLinkError = validateUrl(link);

    setNameError(nextNameError);
    setLinkError(nextLinkError);

    if (nextNameError || nextLinkError) {
      return;
    }

    handleAddPlaceSubmit({
      name: name.trim(),
      link: link.trim(),
    });
  };

  return (
    <form
      className='popup__form'
      id='new-card-form'
      name='new-card-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='card-name'
          className={`popup__input popup__input_type_card-name${
            nameError ? ' popup__input_type_error' : ''
          }`}
          name='name'
          placeholder='Título'
          minLength={2}
          maxLength={30}
          required
          type='text'
          value={name}
          onChange={handleNameChange}
        />
        <span
          className={`popup__error${nameError ? ' popup__error_visible' : ''}`}
          id='card-name-error'
        >
          {nameError}
        </span>
      </label>
      <label className='popup__field'>
        <input
          id='card-url'
          className={`popup__input popup__input_type_url${
            linkError ? ' popup__input_type_error' : ''
          }`}
          name='link'
          placeholder='Enlace de la imagen'
          required
          type='url'
          value={link}
          onChange={handleLinkChange}
        />
        <span
          className={`popup__error${linkError ? ' popup__error_visible' : ''}`}
          id='card-url-error'
        >
          {linkError}
        </span>
      </label>
      <button
        className={`button popup__button${
          !isFormValid ? ' popup__button_disabled' : ''
        }`}
        type='submit'
        disabled={!isFormValid}
      >
        Crear
      </button>
    </form>
  );
}
