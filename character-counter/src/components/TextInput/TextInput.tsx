import type { ChangeEvent } from 'react';
import type { TextInputProps } from '../../types';

function TextInput({
  value,
  onTextChange,
  placeholder = 'Paste text here:',
}: TextInputProps) {

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onTextChange(event.target.value);

  };

  return (

    <textarea
      id="storyInput"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}

      aria-label="Your text"
    />

  );

}

export default TextInput;