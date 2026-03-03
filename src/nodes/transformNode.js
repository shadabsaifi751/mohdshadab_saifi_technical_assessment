// transformNode.js - New node type using BaseNode abstraction

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');
  const [inputData, setInputData] = useState(data?.inputData || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      className="transform-node"
      content="Apply transformations to data"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[{ id: `${id}-output` }]}
      customFields={[
        {
          label: 'Transform Type',
          type: 'select',
          value: transformType,
          onChange: (e) => setTransformType(e.target.value),
          options: [
            { value: 'uppercase', label: 'Uppercase' },
            { value: 'lowercase', label: 'Lowercase' },
            { value: 'trim', label: 'Trim' },
            { value: 'reverse', label: 'Reverse' }
          ]
        },
        {
          label: 'Input Data',
          type: 'text',
          value: inputData,
          onChange: (e) => setInputData(e.target.value),
          placeholder: 'Optional default value'
        }
      ]}
    />
  );
}
