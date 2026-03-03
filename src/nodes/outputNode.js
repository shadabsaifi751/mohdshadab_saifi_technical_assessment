// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      className="output-node"
      inputHandles={[{ id: `${id}-value` }]}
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
          value: outputType,
          onChange: handleTypeChange,
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'Image' }
          ]
        }
      ]}
    />
  );
}
