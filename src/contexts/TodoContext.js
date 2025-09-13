import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { todoAPI } from '../services/api';

const TodoContext = createContext();

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadTodos();
    } else {
      setTodos([]);
    }
  }, [user]);

  const loadTodos = async () => {
    if (!user) return;
    
    try {
      const response = await todoAPI.getTodos();
      if (response.success) {
        setTodos(response.data.todos);
      }
    } catch (error) {
      console.error('Failed to load todos:', error);
    }
  };

  const addTodo = async (title, description = '', dueDate = null, priority = 'medium') => {
    if (!user) return { success: false, error: 'User not authenticated' };
    
    setLoading(true);
    try {
      const response = await todoAPI.createTodo({
        title: title.trim(),
        description: description.trim(),
        dueDate,
        priority
      });
      
      if (response.success) {
        setTodos(prevTodos => [response.data.todo, ...prevTodos]);
        return { success: true, todo: response.data.todo };
      } else {
        return { success: false, error: response.error || 'Failed to add todo' };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to add todo';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const updateTodo = async (id, updates) => {
    if (!user) return { success: false, error: 'User not authenticated' };
    
    setLoading(true);
    try {
      const response = await todoAPI.updateTodo(id, updates);
      
      if (response.success) {
        setTodos(prevTodos => 
          prevTodos.map(todo => 
            todo._id === id ? response.data.todo : todo
          )
        );
        return { success: true };
      } else {
        return { success: false, error: response.error || 'Failed to update todo' };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to update todo';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const deleteTodo = async (id) => {
    if (!user) return { success: false, error: 'User not authenticated' };
    
    setLoading(true);
    try {
      const response = await todoAPI.deleteTodo(id);
      
      if (response.success) {
        setTodos(prevTodos => prevTodos.filter(todo => todo._id !== id));
        return { success: true };
      } else {
        return { success: false, error: response.error || 'Failed to delete todo' };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to delete todo';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t._id === id);
    if (todo) {
      return await updateTodo(id, { completed: !todo.completed });
    }
    return { success: false, error: 'Todo not found' };
  };

  const clearCompleted = async () => {
    if (!user) return { success: false, error: 'User not authenticated' };
    
    setLoading(true);
    try {
      const response = await todoAPI.clearCompleted();
      
      if (response.success) {
        setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
        return { success: true };
      } else {
        return { success: false, error: response.error || 'Failed to clear completed todos' };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to clear completed todos';
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    todos,
    loading,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};




