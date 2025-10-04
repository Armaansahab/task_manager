import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import { createTask, updateTask } from '../api/tasks';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../types/task';

interface Props {
    mode: 'create' | 'edit';
}

export default function TaskFormPage({ mode }: Props) {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [task, setTask] = useState<Task | null>(null);
    const tasks = useTaskStore((s) => s.tasks);
    const isLoaded = useTaskStore((s) => s.isLoaded);

    useEffect(() => {
        if (mode === 'edit' && id && isLoaded) {
            const existingTask = tasks.find(t => t.id === Number(id));
            if (existingTask) {
                setTask(existingTask);
            } else {
                navigate('/');
            }
        }
    }, [mode, id, navigate, tasks, isLoaded]);

    const handleSubmit = (values: any) => {
        if (mode === 'create') {
            createTask({
                title: values.title,
                description: values.description,
                dueDate: new Date(values.dueDate).toISOString(),
                priority: values.priority,
                status: values.status
            });
        } else if (mode === 'edit' && id) {
            updateTask(Number(id), {
                title: values.title,
                description: values.description,
                dueDate: new Date(values.dueDate).toISOString(),
                priority: values.priority,
                status: values.status
            });
        }
        navigate('/');
    };

    const defaultValues = task ? {
        title: task.title,
        description: task.description,
        dueDate: new Date(task.dueDate).toISOString().split('T')[0],
        priority: task.priority,
        status: task.status
    } : undefined;

    return (
        <div className="p-4 max-w-3xl mx-auto">
            <h1 className="text-xl font-semibold mb-4">{mode === 'create' ? 'Add Task' : 'Edit Task'}</h1>
            <TaskForm 
                defaultValues={defaultValues}
                onSubmit={handleSubmit} 
            />
        </div>
    );
}