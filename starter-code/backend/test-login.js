(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'student@careerforge.dev', password: 'careerforge123' })
    });

    const text = await res.text();
    console.log(text);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();
