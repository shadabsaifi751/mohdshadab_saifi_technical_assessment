// filterNode.js - New node type using BaseNode abstraction

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [filterCondition, setFilterCondition] = useState(data?.filterCondition || 'contains');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      className="filter-node"
      content="Filter data based on conditions"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[
        { id: `${id}-output-true`, top: '30%' },
        { id: `${id}-output-false`, top: '70%' }
      ]}
      customFields={[
        {
          label: 'Condition',
          type: 'select',
          value: filterCondition,
          onChange: (e) => setFilterCondition(e.target.value),
          options: [
            { value: 'contains', label: 'Contains' },
            { value: 'equals', label: 'Equals' },
            { value: 'startsWith', label: 'Starts With' },
            { value: 'endsWith', label: 'Ends With' }
          ]
        },
        {
          label: 'Filter Value',
          type: 'text',
          value: filterValue,
          onChange: (e) => setFilterValue(e.target.value),
          placeholder: 'Enter filter value'
        }
      ]}
    />
  );
}
