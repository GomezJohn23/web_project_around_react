import { useContext, useState } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import { validateText } from '../../../../utils/formValidation';

export default function EditProfile(): React.JSX.Element {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);
  const [name, setName] = useState(currentUser?.name || '');
  const [description, setDescription] = useState(currentUser?.about || '');
  const [nameError, setNameError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');

  const isFormValid =
    !validateText(name, 2, 40, 'El nombre') &&
    !validateText(description, 2, 200, 'La descripción');

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setName(value);
    setNameError(validateText(value, 2, 40, 'El nombre'));
  };

  const handleDescriptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setDescription(value);
    setDescriptionError(validateText(value, 2, 200, 'La descripción'));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextNameError = validateText(name, 2, 40, 'El nombre');
    const nextDescriptionError = validateText(description, 2, 200, 'La descripción');

    setNameError(nextNameError);
    setDescriptionError(nextDescriptionError);

    if (nextNameError || nextDescriptionError) {
      return;
    }

    handleUpdateUser({
      name: name.trim(),
      about: description.trim(),
    });
  };

  return (
    <form
      className='popup__form'
      id='edit-profile-form'
      name='edit-profile-form'
      noValidate
      onSubmit={handleSubmit}
    >
      <label className='popup__field'>
        <input
          id='profile-name'
          className={`popup__input popup__input_type_name${
            nameError ? ' popup__input_type_error' : ''
          }`}
          name='name'
          placeholder='Nombre'
          minLength={2}
          maxLength={40}
          required
          type='text'
          value={name}
          onChange={handleNameChange}
        />
        <span
          className={`popup__error${nameError ? ' popup__error_visible' : ''}`}
          id='profile-name-error'
        >
          {nameError}
        </span>
      </label>
      <label className='popup__field'>
        <input
          id='profile-description'
          className={`popup__input popup__input_type_description${
            descriptionError ? ' popup__input_type_error' : ''
          }`}
          name='about'
          placeholder='Acerca de mí'
          minLength={2}
          maxLength={200}
          required
          type='text'
          value={description}
          onChange={handleDescriptionChange}
        />
        <span
          className={`popup__error${
            descriptionError ? ' popup__error_visible' : ''
          }`}
          id='profile-description-error'
        >
          {descriptionError}
        </span>
      </label>
      <button
        className={`button popup__button${
          !isFormValid ? ' popup__button_disabled' : ''
        }`}
        type='submit'
        disabled={!isFormValid}
      >
        Guardar
      </button>
    </form>
  );
}
