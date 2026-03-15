import Chip from '@mui/material/Chip';

const statusConfig = {
  // Project statuses - more solid colors
  Active: { color: '#fff', bgcolor: '#1976d2', borderColor: '#1565c0' },
  'On Hold': { color: '#fff', bgcolor: '#ed6c02', borderColor: '#e65100' },
  Completed: { color: '#fff', bgcolor: '#2e7d32', borderColor: '#1b5e20' },
  // Task statuses
  Todo: { color: '#fff', bgcolor: '#ed6c02', borderColor: '#e65100' },
  'In Progress': { color: '#fff', bgcolor: '#1976d2', borderColor: '#1565c0' },
  Done: { color: '#fff', bgcolor: '#2e7d32', borderColor: '#1b5e20' },
};

const StatusBadge = ({ status, size = 'small', variant = 'filled' }) => {
  const config = statusConfig[status] || { color: '#fff', bgcolor: '#757575', borderColor: '#616161' };

  if (variant === 'outlined') {
    return (
      <Chip
        label={status}
        size={size}
        variant="outlined"
        sx={{
          color: config.bgcolor,
          borderColor: config.bgcolor,
          fontWeight: 600,
          fontSize: size === 'small' ? '0.7rem' : '0.8rem',
        }}
      />
    );
  }

  return (
    <Chip
      label={status}
      size={size}
      sx={{
        color: config.color,
        bgcolor: config.bgcolor,
        fontWeight: 600,
        fontSize: size === 'small' ? '0.7rem' : '0.8rem',
        border: `1px solid ${config.borderColor}`,
        '&:hover': {
          bgcolor: config.borderColor,
        },
      }}
    />
  );
};

export default StatusBadge;
