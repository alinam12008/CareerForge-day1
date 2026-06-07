(async () => {
  try {
    const loginRes = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'student@careerforge.dev', password: 'careerforge123' })
    });
    const loginData = await loginRes.json();
    console.log('login status', loginRes.status, loginData.token ? 'token ok' : loginData);

    const tasksRes = await fetch('http://localhost:5000/api/tasks', {
      headers: { Authorization: `Bearer ${loginData.token}` }
    });
    const tasksData = await tasksRes.json();
    console.log('tasks status', tasksRes.status, tasksData.tasks?.length);

    const taskId = tasksData.tasks?.[0]?.id;
    const updateRes = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ completed: true })
    });
    const updateData = await updateRes.json();
    console.log('update status', updateRes.status, updateData);
  } catch (err) {
    console.error(err);
  }
})();
