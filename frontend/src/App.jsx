import { useState, useCallback, useEffect } from 'react';
import ReactFlow, { Background, Controls, applyNodeChanges, ReactFlowProvider, useReactFlow } from 'reactflow';
import 'reactflow/dist/style.css';
import './App.css'; 

import TextInputNode from './components/TextInputNode';
import ResultNode from './components/ResultNode';


const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const nodeTypes = {
  textInput: TextInputNode,
  resultNode: ResultNode,
};

function FlowApp() {
  const [promptText, setPromptText] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const { fitView } = useReactFlow();

  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const handleInputChange = useCallback((event) => {
    setPromptText(event.target.value);
  }, []);

  useEffect(() => {
    const updateLayout = () => {
      const isMobile = window.innerWidth < 768;
      
      setNodes([
        {
          id: '1',
          type: 'textInput',
          position: { x: 0, y: 0 },
          data: { onChange: handleInputChange, isMobile },
        },
        {
          id: '2',
          type: 'resultNode',
          position: { x: isMobile ? -25 : 350, y: isMobile ? 200 : 0 }, 
          data: { response: aiResponse, isMobile },
        },
      ]);

      setEdges([
        { 
          id: 'e1-2', 
          source: '1', 
          target: '2', 
          animated: true,
          type: isMobile ? 'smoothstep' : 'straight', // 'straight' forces no bending on desktop
          style: { stroke: '#9e9e9e', strokeWidth: 2 } // A clean gray color
        }
      ]);

      setTimeout(() => {
        fitView({ padding: 0.5, duration: 500 });
      }, 50);
    };

    updateLayout(); 

    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [handleInputChange, aiResponse, fitView]); 

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);

  const handleRunFlow = async () => {
    if (!promptText) return alert("Please enter a prompt first!");
    
    setIsLoading(true);
    setAiResponse("Thinking...");

    try {
      const res = await fetch(`${BASE_URL}/api/ask-ai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText }),
      });
      const data = await res.json();
      setAiResponse(data.answer); 
    } catch (error) {
      console.error(error);
      setAiResponse("Error connecting to backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!promptText || !aiResponse) return alert("Run the flow first to generate a response!");

    try {
      const res = await fetch(`${BASE_URL}/api/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText, response: aiResponse }),
      });
      const data = await res.json();
      alert(data.message); 
    } catch (error) {
      console.error(error);
      alert("Failed to save to database.");
    }
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <h2 className="header-title">FutureBlink AI Flow</h2>
        <div>
          <button 
            className="btn btn-primary"
            onClick={handleRunFlow} 
            disabled={isLoading}
          >
            {isLoading ? "Running..." : "Run Flow"}
          </button>
          <button 
            className="btn btn-success"
            onClick={handleSave}
          >
            Save to DB
          </button>
        </div>
      </header>

      <div className="flow-container">
        <ReactFlow 
          nodes={nodes} 
          edges={edges} 
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
        >
          <Background color="#ccc" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <FlowApp />
    </ReactFlowProvider>
  );
}