// mergeNode.js - New node type using BaseNode abstraction

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const [mergeStrategy, setMergeStrategy] = useState(data?.mergeStrategy || 'concat');
  const [separator, setSeparator] = useState(data?.separator || ', ');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      className="merge-node"
      content="Merge multiple inputs into one output"
      inputHandles={[
        { id: `${id}-input-1`, top: '25%' },
        { id: `${id}-input-2`, top: '50%' },
        { id: `${id}-input-3`, top: '75%' }
      ]}
      outputHandles={[{ id: `${id}-output` }]}
      customFields={[
        {
          label: 'Merge Strategy',
          type: 'select',
          value: mergeStrategy,
          onChange: (e) => setMergeStrategy(e.target.value),
          options: [
            { value: 'concat', label: 'Concatenate' },
            { value: 'sum', label: 'Sum' },
            { value: 'average', label: 'Average' },
            { value: 'join', label: 'Join' }
          ]
        },
        {
          label: 'Separator',
          type: 'text',
          value: separator,
          onChange: (e) => setSeparator(e.target.value),
          placeholder: ', '
        }
      ]}
    />
  );
}
