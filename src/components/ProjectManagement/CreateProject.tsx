import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, Save, ArrowLeft, CheckCircle } from 'lucide-react';
import { FormField, Project } from '../../types';
import GlassCard from '../GlassCard';

const CreateProject: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [project, setProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    type: 'grant',
    totalAmount: 0,
    maxApplicants: 0,
    applicationDeadline: '',
    status: 'draft',
    applicationFormFields: [],
  });

  const [newField, setNewField] = useState<Partial<FormField>>({
    type: 'text',
    label: '',
    required: false,
  });

  const fieldTypes = [
    { value: 'text', label: 'Text' },
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
    { value: 'number', label: 'Number' },
    { value: 'textarea', label: 'Textarea' },
    { value: 'select', label: 'Dropdown' },
    { value: 'file', label: 'File Upload' },
  ];

  const addFormField = () => {
    if (newField.label) {
      const field: FormField = {
        id: Date.now().toString(),
        type: newField.type as FormField['type'],
        label: newField.label,
        placeholder: newField.placeholder,
        required: newField.required || false,
        options: newField.type === 'select' ? newField.options : undefined,
      };

      setProject(prev => ({
        ...prev,
        applicationFormFields: [...(prev.applicationFormFields || []), field],
      }));

      setNewField({
        type: 'text',
        label: '',
        required: false,
        options: [],
      });
    }
  };

  const removeFormField = (fieldId: string) => {
    setProject(prev => ({
      ...prev,
      applicationFormFields: prev.applicationFormFields?.filter(f => f.id !== fieldId) || [],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Creating project:', project);
      // Here you would normally send the data to your backend
      
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/projects');
      }, 2000);
      
    } catch (error) {
      console.error('Error creating project:', error);
      alert('Failed to create project. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAsDraft = () => {
    setProject(prev => ({ ...prev, status: 'draft' }));
    handleSubmit(new Event('submit') as any);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'grant': return 'bg-emerald-500/20 text-emerald-400';
      case 'loan': return 'bg-blue-500/20 text-blue-400';
      case 'palliative': return 'bg-purple-500/20 text-purple-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  if (showSuccess) {
    return (
      <div className="space-y-6">
        <GlassCard className="p-12 text-center">
          <div className="h-16 w-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Project Created Successfully!</h2>
          <p className="text-slate-400 mb-6">Your project has been created and is now in draft status.</p>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => navigate('/projects')}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium"
            >
              View Projects
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 border border-slate-600 text-slate-300 hover:bg-slate-700/50 rounded-lg transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Create New Project</h1>
            <p className="text-slate-400">Set up a new grant, loan, or palliative program</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(project.type || 'grant')}`}>
            {project.type?.charAt(0).toUpperCase() + project.type?.slice(1)}
          </span>
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-slate-500/20 text-slate-400">
            Draft
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Project Details */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Project Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Project Title *
              </label>
              <input
                type="text"
                value={project.title}
                onChange={(e) => setProject(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                placeholder="Enter project title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Project Type *
              </label>
              <select
                value={project.type}
                onChange={(e) => setProject(prev => ({ ...prev, type: e.target.value as Project['type'] }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
              >
                <option value="grant">Grant</option>
                <option value="loan">Loan</option>
                <option value="palliative">Palliative</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Total Amount (₦) *
              </label>
              <input
                type="number"
                value={project.totalAmount || ''}
                onChange={(e) => setProject(prev => ({ ...prev, totalAmount: Number(e.target.value) }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                placeholder="0"
                required
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Maximum Applicants
              </label>
              <input
                type="number"
                value={project.maxApplicants || ''}
                onChange={(e) => setProject(prev => ({ ...prev, maxApplicants: Number(e.target.value) }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                placeholder="Unlimited"
                min="0"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Application Deadline *
              </label>
              <input
                type="datetime-local"
                value={project.applicationDeadline}
                onChange={(e) => setProject(prev => ({ ...prev, applicationDeadline: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Description *
              </label>
              <textarea
                value={project.description}
                onChange={(e) => setProject(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
                placeholder="Describe your project and eligibility criteria"
                required
              />
            </div>
          </div>
        </GlassCard>

        {/* Application Form Builder */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Application Form Builder</h2>
          
          {/* Form Fields List */}
          {project.applicationFormFields && project.applicationFormFields.length > 0 && (
            <div className="space-y-4 mb-6">
              <h3 className="text-lg font-medium text-white">Form Fields ({project.applicationFormFields.length})</h3>
              {project.applicationFormFields.map((field, index) => (
                <div key={field.id} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-slate-500 text-sm font-mono">#{index + 1}</span>
                    <div>
                      <span className="text-white font-medium">{field.label}</span>
                      <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
                        field.type === 'file' ? 'bg-purple-500/20 text-purple-400' :
                        field.type === 'select' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-slate-500/20 text-slate-400'
                      }`}>
                        {field.type}
                      </span>
                      {field.required && <span className="text-red-400 ml-1">*</span>}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFormField(field.id)}
                    className="text-red-400 hover:text-red-300 transition-colors p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Field */}
          <div className="space-y-4 p-4 bg-slate-700/20 rounded-lg">
            <h3 className="text-lg font-medium text-white">Add Form Field</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Field Type
                </label>
                <select
                  value={newField.type}
                  onChange={(e) => setNewField(prev => ({ ...prev, type: e.target.value as FormField['type'] }))}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:border-emerald-500/50"
                >
                  {fieldTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Field Label
                </label>
                <input
                  type="text"
                  value={newField.label}
                  onChange={(e) => setNewField(prev => ({ ...prev, label: e.target.value }))}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50"
                  placeholder="e.g., Full Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Placeholder (optional)
                </label>
                <input
                  type="text"
                  value={newField.placeholder || ''}
                  onChange={(e) => setNewField(prev => ({ ...prev, placeholder: e.target.value }))}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50"
                  placeholder="Enter placeholder text"
                />
              </div>
            </div>

            {newField.type === 'select' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Options (one per line)
                </label>
                <textarea
                  value={newField.options?.join('\n') || ''}
                  onChange={(e) => setNewField(prev => ({ 
                    ...prev, 
                    options: e.target.value.split('\n').filter(option => option.trim() !== '') 
                  }))}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/50"
                  placeholder="Option 1&#10;Option 2&#10;Option 3"
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 text-slate-300">
                <input
                  type="checkbox"
                  checked={newField.required}
                  onChange={(e) => setNewField(prev => ({ ...prev, required: e.target.checked }))}
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 bg-slate-700 border-slate-600 rounded"
                />
                <span>Required field</span>
              </label>

              <button
                type="button"
                onClick={addFormField}
                disabled={!newField.label}
                className="flex items-center space-x-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" />
                <span>Add Field</span>
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={handleSaveAsDraft}
              disabled={isSubmitting}
              className="px-6 py-3 border border-slate-600 text-slate-300 hover:bg-slate-700/50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save as Draft
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Save className="h-5 w-5" />
              )}
              <span>{isSubmitting ? 'Creating...' : 'Create Project'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateProject;