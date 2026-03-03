// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      className="llm-node"
      content="This is a LLM."
      inputHandles={[
        { id: `${id}-system`, top: `${100/3}%` },
        { id: `${id}-prompt`, top: `${200/3}%` }
      ]}
      outputHandles={[{ id: `${id}-response` }]}
    />
  );
}
