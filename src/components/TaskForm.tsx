import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { TaskPriority, TaskStatus } from '../types/task';

interface FormValues {
	title: string;
	description: string;
	dueDate: string;
	priority: TaskPriority;
	status: TaskStatus;
}

const schema: yup.ObjectSchema<FormValues> = yup.object({
	title: yup.string().required().max(100),
	description: yup.string().required().max(1000),
	dueDate: yup.string().required(),
	priority: yup.mixed<TaskPriority>().oneOf(['Low', 'Medium', 'High']).required(),
	status: yup.mixed<TaskStatus>().oneOf(['Pending', 'In Progress', 'Completed']).required()
});

export default function TaskForm({ defaultValues, onSubmit }: { defaultValues?: Partial<FormValues>; onSubmit: (values: FormValues) => void; }) {
	const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
		resolver: yupResolver(schema),
		defaultValues: {
			status: 'Pending',
			priority: 'Medium',
			...defaultValues
		}
	});

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<div>
				<label htmlFor="title" className="text-sm block mb-1">Title</label>
				<input id='title' {...register('title')} className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700" />
				{errors.title && <p className="text-xs text-rose-600 mt-1">{errors.title.message}</p>}
			</div>
			<div>
				<label htmlFor='description' className="text-sm block mb-1">Description</label>
				<textarea id='description' {...register('description')} rows={4} className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700" />
				{errors.description && <p className="text-xs text-rose-600 mt-1">{errors.description.message}</p>}
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				<div>
					<label htmlFor='dueDate' className="text-sm block mb-1">Due date</label>
					<input id='dueDate' type="date" {...register('dueDate')} className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700" />
					{errors.dueDate && <p className="text-xs text-rose-600 mt-1">{errors.dueDate.message}</p>}
				</div>
				<div>
					<label className="text-sm block mb-1">Priority</label>
					<select {...register('priority')} className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700">
						<option value="Low">Low</option>
						<option value="Medium">Medium</option>
						<option value="High">High</option>
					</select>
					{errors.priority && <p className="text-xs text-rose-600 mt-1">{errors.priority.message}</p>}
				</div>
				<div>
					<label className="text-sm block mb-1">Status</label>
					<select {...register('status')} className="w-full rounded border px-3 py-2 bg-slate-50 border-slate-300 dark:bg-gray-800 dark:border-gray-700">
						<option value="Pending">Pending</option>
						<option value="In Progress">In Progress</option>
						<option value="Completed">Completed</option>
					</select>
					{errors.status && <p className="text-xs text-rose-600 mt-1">{errors.status.message}</p>}
				</div>
			</div>
			<div className="pt-2">
				<button type="submit" className="rounded bg-blue-600 hover:bg-blue-700 text-white px-4 py-2">Save</button>
			</div>
		</form>
	);
}


