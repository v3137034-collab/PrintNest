
function Form({
  children,
  onSubmit,
  className = "",
}) {
  function handleSubmit(event) {
    event.preventDefault();

    if (onSubmit) {
      onSubmit(event);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 ${className}`}
    >
      {children}
    </form>
  );
}

export default Form;
