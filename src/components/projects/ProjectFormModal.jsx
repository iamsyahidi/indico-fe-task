import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import ProjectForm from './ProjectForm';

const ProjectFormModal = ({ 
  open, 
  onClose, 
  project = null, 
  onSubmit,
  isLoading = false,
}) => {
  const isEditMode = !!project;

  const handleSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {isEditMode ? 'Edit Project' : 'Create New Project'}
      </DialogTitle>
      <DialogContent>
        <ProjectForm
          defaultValues={project}
          onSubmit={handleSubmit}
          onCancel={onClose}
          isLoading={isLoading}
          submitLabel={isEditMode ? 'Update' : 'Create'}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ProjectFormModal;
