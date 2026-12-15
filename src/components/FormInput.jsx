import { useState } from 'react'

function FormInput({ label, id, value, onChange, placeholder, error, required = false, multiline = false, type = 'text', ...inputProps }) {

  const [showPassword, setShowPassword] = useState(false)

  const commonProps = {
    ...inputProps,
    id,
    name: id,
    value,
    onChange: (event) => onChange(event.target.value),
    placeholder,
    required,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}{required ? ' *' : ''}
      </label>

      {multiline ? (
        <textarea {...commonProps} rows="5" />
      ) : type === 'password' ? (

        <div className="password-wrapper">

          <input
            {...commonProps}
            type={showPassword ? 'text' : 'password'}
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />

              {showPassword && (
                <path d="M3 3l18 18" />
              )}
            </svg>
          </button>

        </div>

      ) : (
        <input {...commonProps} type={type} />
      )}

      {error && (
        <small className="form-error" id={`${id}-error`}>
          {error}
        </small>
      )}
    </div>
  )
}

export default FormInput