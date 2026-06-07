(async () => {
  try {
    const loginRes = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'student@careerforge.dev', password: 'careerforge123' })
    });
    const loginData = await loginRes.json();
    console.log('login', loginRes.status, loginData.token ? 'ok' : loginData);

    const createRes = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${loginData.token}` },
      body: JSON.stringify({ title: 'API created review item' })
    });
    const createData = await createRes.json();
    console.log('create', createRes.status, createData);
  } catch (err) {
    console.error(err);
  }
})();
