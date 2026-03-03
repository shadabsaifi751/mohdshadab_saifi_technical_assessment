// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

// Helper function to extract variables from text (e.g., "{{variable}}")
const extractVariables = (text) => {
  const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
  const matches = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1];
    if (!matches.includes(varName)) {
      matches.push(varName);
    }
  }
  
  return matches;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 200, height: 80 });

  // Extract variables whenever text changes
  useEffect(() => {
    const extractedVars = extractVariables(currText);
    setVariables(extractedVars);
  }, [currText]);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      // Reset height to calculate scrollHeight
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      
      // Calculate dimensions based on content
      const minWidth = 200;
      const minHeight = 80;
      const lineHeight = 20;
      const padding = 24;
      
      // Estimate width based on longest line
      const lines = currText.split('\n');
      const maxLineLength = Math.max(...lines.map(line => line.length));
      const estimatedWidth = Math.max(minWidth, Math.min(400, maxLineLength * 8 + padding));
      
      // Calculate height based on number of lines
      const estimatedHeight = Math.max(minHeight, Math.min(300, lines.length * lineHeight + padding));
      
      setDimensions({
        width: estimatedWidth,
        height: estimatedHeight
      });
      
      textarea.style.height = `${scrollHeight}px`;
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div 
      className="base-node text-node"
      style={{ 
        minWidth: dimensions.width, 
        minHeight: dimensions.height,
        width: dimensions.width,
        height: 'auto'
      }}
    >
      {/* Dynamic Input Handles based on variables */}
      {variables.map((variable, index) => (
        <Handle
          key={`${id}-input-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-input-${variable}`}
          style={{ 
            top: `${((index + 1) * 100) / (variables.length + 1)}%` 
          }}
        />
      ))}

      <div className="node-header">
        <span className="node-title">Text</span>
      </div>
      
      <div className="node-body">
        <div className="node-field">
          <label className="node-label">
            Text:
            <textarea
              ref={textareaRef}
              value={currText}
              onChange={handleTextChange}
              placeholder="Enter text... Use {{variable}} for variables"
              className="node-input node-textarea"
              rows={3}
              style={{
                resize: 'vertical',
                minHeight: '60px',
                fontFamily: 'inherit'
              }}
            />
          </label>
        </div>
        
        {/* Show detected variables */}
        {variables.length > 0 && (
          <div style={{ 
            fontSize: '10px', 
            color: 'rgba(0, 0, 0, 0.7)',
            marginTop: '4px'
          }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
}
