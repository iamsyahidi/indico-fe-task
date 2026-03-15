import { http, HttpResponse, delay } from 'msw';
import { projects, tasks, users, generateId, updateProjectTaskCount } from './data';

export const handlers = [
  // ==================== AUTH ====================
  
  // POST /api/auth/login
  http.post('/api/auth/login', async ({ request }) => {
    await delay(500);
    const { email, password } = await request.json();
    
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }
    
    const { password: _, ...userWithoutPassword } = user;
    return HttpResponse.json({
      token: `mock-jwt-token-${user.id}`,
      user: userWithoutPassword,
    });
  }),
  
  // GET /api/auth/me
  http.get('/api/auth/me', async ({ request }) => {
    await delay(300);
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const token = authHeader.split(' ')[1];
    const userId = token.split('-').pop();
    const user = users.find((u) => u.id === userId);
    
    if (!user) {
      return HttpResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const { password: _, ...userWithoutPassword } = user;
    return HttpResponse.json(userWithoutPassword);
  }),

  // ==================== PROJECTS ====================
  
  // GET /api/projects
  http.get('/api/projects', async () => {
    await delay(500);
    return HttpResponse.json(projects);
  }),
  
  // POST /api/projects
  http.post('/api/projects', async ({ request }) => {
    await delay(500);
    const data = await request.json();
    
    const newProject = {
      id: generateId(),
      name: data.name,
      description: data.description || '',
      status: data.status || 'Active',
      dueDate: data.dueDate || null,
      taskCount: 0,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };
    
    projects.push(newProject);
    return HttpResponse.json(newProject, { status: 201 });
  }),
  
  // GET /api/projects/:id
  http.get('/api/projects/:id', async ({ params }) => {
    await delay(300);
    const { id } = params;
    const project = projects.find((p) => p.id === id);
    
    if (!project) {
      return HttpResponse.json(
        { message: 'Project not found' },
        { status: 404 }
      );
    }
    
    return HttpResponse.json(project);
  }),
  
  // PUT /api/projects/:id
  http.put('/api/projects/:id', async ({ params, request }) => {
    await delay(500);
    const { id } = params;
    const data = await request.json();
    const projectIndex = projects.findIndex((p) => p.id === id);
    
    if (projectIndex === -1) {
      return HttpResponse.json(
        { message: 'Project not found' },
        { status: 404 }
      );
    }
    
    projects[projectIndex] = {
      ...projects[projectIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    
    return HttpResponse.json(projects[projectIndex]);
  }),
  
  // DELETE /api/projects/:id
  http.delete('/api/projects/:id', async ({ params }) => {
    await delay(500);
    const { id } = params;
    const projectIndex = projects.findIndex((p) => p.id === id);
    
    if (projectIndex === -1) {
      return HttpResponse.json(
        { message: 'Project not found' },
        { status: 404 }
      );
    }
    
    // Remove project and its tasks
    projects.splice(projectIndex, 1);
    const taskIndicesToRemove = tasks
      .map((t, index) => (t.projectId === id ? index : -1))
      .filter((i) => i !== -1)
      .reverse();
    taskIndicesToRemove.forEach((index) => tasks.splice(index, 1));
    
    return new HttpResponse(null, { status: 204 });
  }),

  // ==================== TASKS ====================
  
  // GET /api/projects/:id/tasks
  http.get('/api/projects/:id/tasks', async ({ params }) => {
    await delay(400);
    const { id } = params;
    const project = projects.find((p) => p.id === id);
    
    if (!project) {
      return HttpResponse.json(
        { message: 'Project not found' },
        { status: 404 }
      );
    }
    
    const projectTasks = tasks.filter((t) => t.projectId === id);
    return HttpResponse.json(projectTasks);
  }),
  
  // GET /api/tasks (all tasks for dashboard)
  http.get('/api/tasks', async () => {
    await delay(400);
    return HttpResponse.json(tasks);
  }),
  
  // POST /api/projects/:id/tasks
  http.post('/api/projects/:id/tasks', async ({ params, request }) => {
    await delay(500);
    const { id } = params;
    const data = await request.json();
    
    const project = projects.find((p) => p.id === id);
    if (!project) {
      return HttpResponse.json(
        { message: 'Project not found' },
        { status: 404 }
      );
    }
    
    const newTask = {
      id: generateId(),
      projectId: id,
      title: data.title,
      assignee: data.assignee || '',
      priority: data.priority || 'Medium',
      status: data.status || 'Todo',
      dueDate: data.dueDate || null,
      createdAt: new Date().toISOString(),
    };
    
    tasks.push(newTask);
    updateProjectTaskCount(id);
    
    return HttpResponse.json(newTask, { status: 201 });
  }),
  
  // PATCH /api/tasks/:id
  http.patch('/api/tasks/:id', async ({ params, request }) => {
    await delay(300);
    const { id } = params;
    const data = await request.json();
    const taskIndex = tasks.findIndex((t) => t.id === id);
    
    if (taskIndex === -1) {
      return HttpResponse.json(
        { message: 'Task not found' },
        { status: 404 }
      );
    }
    
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...data,
    };
    
    return HttpResponse.json(tasks[taskIndex]);
  }),
  
  // DELETE /api/tasks/:id
  http.delete('/api/tasks/:id', async ({ params }) => {
    await delay(500);
    const { id } = params;
    const taskIndex = tasks.findIndex((t) => t.id === id);
    
    if (taskIndex === -1) {
      return HttpResponse.json(
        { message: 'Task not found' },
        { status: 404 }
      );
    }
    
    const projectId = tasks[taskIndex].projectId;
    tasks.splice(taskIndex, 1);
    updateProjectTaskCount(projectId);
    
    return new HttpResponse(null, { status: 204 });
  }),
];
