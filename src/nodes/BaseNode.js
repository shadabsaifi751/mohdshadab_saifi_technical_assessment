// BaseNode.js
// Base abstraction for all node types

import { Handle, Position } from 'reactflow';
import './NodeStyles.css';

export const BaseNode = ({ 
  id, 
  data,
  title,
  content,
  inputHandles = [],
  outputHandles = [],
  customFields = [],
  className = '',
  minWidth = 200,
  minHeight = 80
}) => {
  return (
    <div 
      className={`base-node ${className}`}
      style={{ minWidth, minHeight }}
    >
      {/* Input Handles (Left Side) */}
      {inputHandles.map((handle, index) => (
        <Handle
          key={handle.id || `${id}-input-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id || `${id}-input-${index}`}
          style={handle.style || { top: handle.top || `${((index + 1) * 100) / (inputHandles.length + 1)}%` }}
        />
      ))}

      {/* Node Content */}
      <div className="node-header">
        <span className="node-title">{title}</span>
      </div>
      
      <div className="node-body">
        {content && <div className="node-content">{content}</div>}
        
        {/* Custom Fields */}
        {customFields.map((field, index) => (
          <div key={index} className="node-field">
            {field.render ? field.render() : (
              <>
                <label className="node-label">
                  {field.label}:
                  {field.type === 'select' ? (
                    <select 
                      value={field.value || ''} 
                      onChange={field.onChange}
                      className="node-input"
                    >
                      {field.options?.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  ) : (
                    <input 
                      type={field.type || 'text'}
                      value={field.value || ''} 
                      onChange={field.onChange}
                      placeholder={field.placeholder}
                      className="node-input"
                    />
                  )}
                </label>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Output Handles (Right Side) */}
      {outputHandles.map((handle, index) => (
        <Handle
          key={handle.id || `${id}-output-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id || `${id}-output-${index}`}
          style={handle.style || { top: handle.top || `${((index + 1) * 100) / (outputHandles.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
