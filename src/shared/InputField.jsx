export default function InputField({
  id,
  label,
  error,
  required,
  isGroup,
  children,
}) {
  const errorId = id ? `${id}-error` : undefined;

  if (isGroup) {
    return (
      <fieldset aria-describedby={error ? errorId : undefined}>
        <legend className="mb-1 block text-sm font-medium text-gray-700">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
          )}
        </legend>
        {children}
        {error && (
          <p id={errorId} role="alert" className="mt-1 text-sm text-red-700">
            {error}
          </p>
        )}
      </fieldset>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-gray-700"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-red-700">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
