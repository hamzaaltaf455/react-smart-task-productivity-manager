import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'

const SubtaskItem = ({ subtask, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(subtask.title)

  const handleSave = () => {
    if (title.trim()) {
      onUpdate(subtask.id, { title: title.trim() })
      setIsEditing(false)
    }
  }

  return (
    <div className="flex items-center gap-2 py-2 group">
      <input
        type="checkbox"
        checked={subtask.completed}
        onChange={() => onToggle(subtask.id)}
        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
      />
      
      {isEditing ? (
        <div className="flex-1 flex gap-2">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            onBlur={handleSave}
            autoFocus
          />
        </div>
      ) : (
        <span 
          className={`flex-1 ${subtask.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {subtask.title}
        </span>
      )}
      
      <button
        onClick={() => onDelete(subtask.id)}
        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded transition-opacity"
      >
        <X size={16} className="text-gray-500" />
      </button>
    </div>
  )
}

const SubtaskList = ({ taskId, subtasks = [], onAdd, onToggle, onDelete, onUpdate }) => {
  const [newSubtask, setNewSubtask] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (newSubtask.trim()) {
      onAdd(taskId, newSubtask.trim())
      setNewSubtask('')
    }
  }

  const completedCount = subtasks.filter(st => st.completed).length

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-gray-900">
          Subtasks {subtasks.length > 0 && `(${completedCount}/${subtasks.length})`}
        </h3>
      </div>

      {/* Subtask List */}
      <div className="space-y-1 mb-3">
        {subtasks.map((subtask) => (
          <SubtaskItem
            key={subtask.id}
            subtask={subtask}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </div>

      {/* Add Subtask */}
      <form onSubmit={handleAdd} className="flex gap-2">
        <Input
          value={newSubtask}
          onChange={(e) => setNewSubtask(e.target.value)}
          placeholder="Add a subtask..."
          className="flex-1"
        />
        <Button type="submit" size="sm" icon={<Plus size={16} />}>
          Add
        </Button>
      </form>
    </div>
  )
}

export default SubtaskList
