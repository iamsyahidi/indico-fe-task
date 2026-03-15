import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAllTasks,
  getTasksByProject,
  createTask,
  updateTask,
  deleteTask,
} from '../../api/tasks';
import { projectKeys } from './useProjects';

// Query keys
export const taskKeys = {
  all: ['tasks'],
  byProject: (projectId) => ['projects', projectId, 'tasks'],
};

// Get all tasks (for dashboard)
export const useAllTasks = () => {
  return useQuery({
    queryKey: taskKeys.all,
    queryFn: getAllTasks,
  });
};

// Get tasks by project
export const useTasks = (projectId) => {
  return useQuery({
    queryKey: taskKeys.byProject(projectId),
    queryFn: () => getTasksByProject(projectId),
    enabled: !!projectId,
  });
};

// Create task
export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ projectId, data }) => createTask(projectId, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.byProject(variables.projectId) });
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(variables.projectId) });
    },
  });
};

// Update task (with optimistic update support)
export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateTask(id, data),
    onMutate: async ({ id, data, projectId }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: taskKeys.byProject(projectId) });

      // Snapshot previous value
      const previousTasks = queryClient.getQueryData(taskKeys.byProject(projectId));

      // Optimistically update
      if (previousTasks) {
        queryClient.setQueryData(taskKeys.byProject(projectId), (old) =>
          old.map((task) => (task.id === id ? { ...task, ...data } : task))
        );
      }

      return { previousTasks, projectId };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousTasks) {
        queryClient.setQueryData(
          taskKeys.byProject(context.projectId),
          context.previousTasks
        );
      }
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.byProject(variables.projectId) });
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
};

// Delete task
export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId }) => deleteTask(taskId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: taskKeys.byProject(variables.projectId) });
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(variables.projectId) });
    },
  });
};
