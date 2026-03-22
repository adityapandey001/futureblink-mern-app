import { Handle, Position } from 'reactflow';

export default function ResultNode({ data }) {
  const hasResponse = !!data.response;

  return (
    <div className="node-result">
      <Handle 
        type="target" 
        position={data.isMobile ? Position.Top : Position.Left} 
        id="b" 
      />
      <div className="node-result-title">AI Response</div>
      
    
      <div className={`node-result-content nowheel nodrag ${hasResponse ? 'text-active' : 'text-muted'}`}>
        {data.response || "Waiting for AI..."}
      </div>
    </div>
  );
}