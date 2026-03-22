import { Handle, Position } from 'reactflow';

export default function TextInputNode({ data }) {
  return (
    <div className="node-input">
      <label className="node-input-label">Input Prompt</label>
      <textarea 
        className="node-input-textarea"
        placeholder="e.g., What is the capital of France?" 
        onChange={data.onChange}
      />
      
      <Handle 
        type="source" 
        position={data.isMobile ? Position.Bottom : Position.Right} 
        id="a" 
      />
    </div>
  );
}