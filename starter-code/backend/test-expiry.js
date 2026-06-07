(async () => {
  try {
    const loginRes = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'student@careerforge.dev', password: 'careerforge123' })
    });
    const loginData = await loginRes.json();
    console.log('login', loginRes.status);

    await new Promise((resolve) => setTimeout(resolve, 35000));

    const updateRes = await fetch('http://localhost:5000/api/tasks/1', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ completed: true })
    });
    const updateText = await updateRes.text();
    console.log('update', updateRes.status, updateText);
  } catch (err) {
    console.error(err);
  }
})();
