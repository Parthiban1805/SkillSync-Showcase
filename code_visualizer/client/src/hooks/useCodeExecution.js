// src/hooks/useCodeExecution.js
import { useState } from 'react';
import toast from 'react-hot-toast';

// Use environment variable or default to localhost:5001
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

const useCodeExecution = () => {
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [trace, setTrace] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isVisualizing, setIsVisualizing] = useState(false);

    const clearOutputs = () => {
        setOutput('');
        setError('');
        setTrace([]);
    };

    const runCode = async (language, code, input) => {
        // In showcase mode, we might only support Python for now or show a message
        if (language !== 'python') {
            toast.error("Showcase Mode: Only Python execution is supported locally.");
            return;
        }

        clearOutputs();
        setIsLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/run`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language, code, input }),
            });
            const data = await response.json();

            if (data.success) {
                setOutput(data.output);
                setError(data.error);
                if (data.output) {
                    toast.success('Code executed successfully!');
                }
            } else {
                setError(data.error || 'An unknown error occurred.');
                toast.error('Execution failed.');
            }
        } catch (err) {
            setError(`Failed to connect to the server at ${API_BASE_URL}. Ensure the backend is running.`);
            toast.error('Server connection failed.');
        } finally {
            setIsLoading(false);
        }
    };

    const visualizeCode = async (language, code, input) => {
        clearOutputs();
        setIsVisualizing(true);
        try {
            const response = await fetch(`${API_BASE_URL}/visualize`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language, code, input }),
            });
            const data = await response.json();

            if (data.success && data.trace?.length > 0) {
                setTrace(data.trace);
                toast.success('Visualization ready!');
                return { success: true, trace: data.trace };
            } else {
                setError(data.error || "Visualization failed to produce a trace.");
                toast.error(data.error ? "Visualization Error" : "Visualization Failed");
                return { success: false };
            }
        } catch (err) {
            setError(`Failed to connect to the server at ${API_BASE_URL}.`);
            toast.error('Server connection failed.');
            return { success: false };
        } finally {
            setIsVisualizing(false);
        }
    };

    return {
        output,
        error,
        trace,
        isLoading,
        isVisualizing,
        runCode,
        visualizeCode,
    };
};

export default useCodeExecution;
