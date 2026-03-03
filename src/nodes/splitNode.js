// splitNode.js - New node type using BaseNode abstraction

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const SplitNode = ({ id, data }) => {
  const [splitDelimiter, setSplitDelimiter] = useState(data?.splitDelimiter || ',');
  const [maxSplits, setMaxSplits] = useState(data?.maxSplits || '0');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Split"
      className="split-node"
      content="Split input into multiple outputs"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[
        { id: `${id}-output-1`, top: '25%' },
        { id: `${id}-output-2`, top: '50%' },
        { id: `${id}-output-3`, top: '75%' }
      ]}
      customFields={[
        {
          label: 'Delimiter',
          type: 'text',
          value: splitDelimiter,
          onChange: (e) => setSplitDelimiter(e.target.value),
          placeholder: ','
        },
        {
          label: 'Max Splits',
          type: 'text',
          value: maxSplits,
          onChange: (e) => setMaxSplits(e.target.value),
          placeholder: '0 (unlimited)'
        }
      ]}
    />
  );
}
