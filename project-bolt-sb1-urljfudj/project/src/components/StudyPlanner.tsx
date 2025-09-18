import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Plus, BookOpen, Target, CheckCircle, Circle, Trash2 } from 'lucide-react';
import { VoiceTextInput } from './VoiceTextInput';
import { SpeakableText } from './SpeakableText';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface StudyTask {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  estimatedHours: number;
  tags: string[];
}

interface StudyPlannerProps {
  language: string;
}

export const StudyPlanner: React.FC<StudyPlannerProps> = ({ language }) => {
  const [tasks, setTasks] = useState<StudyTask[]>([
    {
      id: '1',
      title: 'Review Calculus Chapter 5',
      description: 'Focus on derivatives and chain rule applications',
      subject: 'Mathematics',
      dueDate: '2024-12-20',
      priority: 'high',
      completed: false,
      estimatedHours: 3,
      tags: ['calculus', 'derivatives']
    },
    {
      id: '2',
      title: 'Essay on Climate Change',
      description: 'Write a 2000-word essay on the effects of climate change',
      subject: 'Environmental Science',
      dueDate: '2024-12-22',
      priority: 'medium',
      completed: false,
      estimatedHours: 5,
      tags: ['essay', 'environment']
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState<Partial<StudyTask>>({
    title: '',
    description: '',
    subject: '',
    dueDate: '',
    priority: 'medium',
    estimatedHours: 1,
    tags: []
  });

  useEffect(() => {
    // Register voice commands specific to Study Planner
    speechService.registerVoiceCommand({
      command: 'add new task',
      action: () => {
        setShowAddForm(true);
        speechService.speak('Opening new task form', language);
      },
      description: 'Open new task form'
    });

    speechService.registerVoiceCommand({
      command: 'mark task complete',
      action: () => {
        const firstIncomplete = tasks.find(task => !task.completed);
        if (firstIncomplete) {
          toggleTaskCompletion(firstIncomplete.id);
        }
      },
      description: 'Mark first incomplete task as complete'
    });
  }, [tasks, language]);

  const addTask = () => {
    if (!newTask.title || !newTask.subject || !newTask.dueDate) return;

    const task: StudyTask = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description || '',
      subject: newTask.subject,
      dueDate: newTask.dueDate,
      priority: newTask.priority || 'medium',
      completed: false,
      estimatedHours: newTask.estimatedHours || 1,
      tags: newTask.tags || []
    };

    setTasks([...tasks, task]);
    setNewTask({
      title: '',
      description: '',
      subject: '',
      dueDate: '',
      priority: 'medium',
      estimatedHours: 1,
      tags: []
    });
    setShowAddForm(false);
    speechService.speak(`Task "${task.title}" added successfully`, language);
  };

  const deleteTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.filter(task => task.id !== id));
    if (task) {
      speechService.speak(`Task "${task.title}" deleted`, language);
    }
  };

  const toggleTaskCompletion = (id: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    
    const task = tasks.find(t => t.id === id);
    if (task) {
      speechService.speak(`Task "${task.title}" marked as ${task.completed ? 'incomplete' : 'complete'}`, language);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <SpeakableText text="Study Planner Dashboard" language={language}>
          <h2 className="text-3xl font-bold text-gray-900">
            {translate('study_planner', language)}
          </h2>
        </SpeakableText>
        
        <button
          onClick={() => setShowAddForm(true)}
          data-voice="add"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {translate('add_task', language) || 'Add Task'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SpeakableText 
          text={`Total tasks: ${tasks.length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{tasks.length}</p>
              <p className="text-sm text-gray-600">Total Tasks</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`Completed tasks: ${tasks.filter(t => t.completed).length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{tasks.filter(t => t.completed).length}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`Pending tasks: ${tasks.filter(t => !t.completed).length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-yellow-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{tasks.filter(t => !t.completed).length}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`High priority tasks: ${tasks.filter(t => t.priority === 'high' && !t.completed).length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <Target className="w-8 h-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {tasks.filter(t => t.priority === 'high' && !t.completed).length}
              </p>
              <p className="text-sm text-gray-600">High Priority</p>
            </div>
          </div>
        </SpeakableText>
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Task</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Task Title
              </label>
              <VoiceTextInput
                value={newTask.title || ''}
                onChange={(value) => setNewTask({...newTask, title: value})}
                placeholder="Enter task title..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                language={language}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <VoiceTextInput
                value={newTask.subject || ''}
                onChange={(value) => setNewTask({...newTask, subject: value})}
                placeholder="Enter subject..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                language={language}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={newTask.dueDate || ''}
                onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={newTask.priority || 'medium'}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value as 'high' | 'medium' | 'low'})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <VoiceTextInput
                value={newTask.description || ''}
                onChange={(value) => setNewTask({...newTask, description: value})}
                placeholder="Enter task description..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                language={language}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={addTask}
              data-voice="save"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {translate('save', language)}
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              data-voice="cancel"
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg transition-colors"
            >
              {translate('cancel', language)}
            </button>
          </div>
        </div>
      )}

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <SpeakableText
            key={task.id}
            text={`Task: ${task.title}. Subject: ${task.subject}. Due: ${task.dueDate}. Priority: ${task.priority}. ${task.completed ? 'Completed' : 'Pending'}`}
            language={language}
            className="bg-white rounded-lg shadow-sm p-6 border"
          >
            <div className="flex items-start gap-4">
              <button
                onClick={() => toggleTaskCompletion(task.id)}
                className="mt-1 text-gray-400 hover:text-indigo-600 transition-colors"
              >
                {task.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{task.subject}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{task.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{task.estimatedHours}h</span>
                  </div>
                </div>

                {task.tags.length > 0 && (
                  <div className="flex gap-2 mt-3">
                    {task.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </SpeakableText>
        ))}

        {tasks.length === 0 && (
          <SpeakableText
            text="No tasks available. Add your first task to get started."
            language={language}
            className="text-center py-8"
          >
            <p className="text-gray-500">No tasks available. Add your first task to get started!</p>
          </SpeakableText>
        )}
      </div>
    </div>
  );
};