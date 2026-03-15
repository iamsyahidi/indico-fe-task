import Chip from '@mui/material/Chip';

const priorityConfig = {
  High: { color: 'error', label: 'High' },
  Medium: { color: 'warning', label: 'Medium' },
  Low: { color: 'success', label: 'Low' },
};

const TaskPriorityChip = ({ priority, size = 'small' }) => {
  const config = priorityConfig[priority] || { color: 'default', label: priority };

  return (
    <Chip
      label={config.label}
      size={size}
      color={config.color}
      variant="outlined"
    />
  );
};

export default TaskPriorityChip;
