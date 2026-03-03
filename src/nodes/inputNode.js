// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      className="input-node"
      outputHandles={[{ id: `${id}-value` }]}
      customFields={[
        {
          label: 'Name',
          type: 'text',
          value: currName,
          onChange: handleNameChange
        },
        {
          label: 'Type',
          type: 'select',
          value: inputType,
          onChange: handleTypeChange,
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' }
          ]
        }
      ]}
    />
  );
}
