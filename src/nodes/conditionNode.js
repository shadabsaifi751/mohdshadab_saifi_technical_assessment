// conditionNode.js - New node type using BaseNode abstraction

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');
  const [compareValue, setCompareValue] = useState(data?.compareValue || '');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      className="condition-node"
      content="Conditional logic branching"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[
        { id: `${id}-output-true`, top: '30%' },
        { id: `${id}-output-false`, top: '70%' }
      ]}
      customFields={[
        {
          label: 'Condition',
          type: 'select',
          value: condition,
          onChange: (e) => setCondition(e.target.value),
          options: [
            { value: 'equals', label: 'Equals' },
            { value: 'greaterThan', label: 'Greater Than' },
            { value: 'lessThan', label: 'Less Than' },
            { value: 'notEquals', label: 'Not Equals' }
          ]
        },
        {
          label: 'Compare Value',
          type: 'text',
          value: compareValue,
          onChange: (e) => setCompareValue(e.target.value),
          placeholder: 'Enter value to compare'
        }
      ]}
    />
  );
}
