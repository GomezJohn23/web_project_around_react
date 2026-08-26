type ConfirmDeleteProps = {
  onConfirm: () => void;
};

export default function ConfirmDelete(props: ConfirmDeleteProps): React.JSX.Element {
  return (
    <button
      className='button popup__button'
      type='button'
      onClick={props.onConfirm}
    >
      Sí
    </button>
  );
}
