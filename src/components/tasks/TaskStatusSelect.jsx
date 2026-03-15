import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';

const statusOptions = ['Todo', 'In Progress', 'Done'];

const statusColors = {
  Todo: '#ed6c02',
  'In Progress': '#1976d2',
  Done: '#2e7d32',
};

const TaskStatusSelect = ({ value, onChange, disabled = false }) => {
  const handleChange = (event) => {
    onChange(event.target.value);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 130 }}>
      <Select
        value={value}
        onChange={handleChange}
        disabled={disabled}
        sx={{
          '& .MuiSelect-select': {
            py: 0.5,
            color: statusColors[value],
            fontWeight: 500,
          },
        }}
      >
        {statusOptions.map((status) => (
          <MenuItem
            key={status}
            value={status}
            sx={{ color: statusColors[status], fontWeight: 500 }}
          >
            {status}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default TaskStatusSelect;
