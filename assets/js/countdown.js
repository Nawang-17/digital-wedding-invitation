(() => {
  const target = new Date('2027-03-17T07:30:00+07:00').getTime();
  const fields = {
    days: [document.getElementById('days'), document.getElementById('heroDays')],
    hours: [document.getElementById('hours'), document.getElementById('heroHours')],
    minutes: [document.getElementById('minutes'), document.getElementById('heroMinutes')],
    seconds: [document.getElementById('seconds'), document.getElementById('heroSeconds')]
  };

  function update() {
    const remaining = Math.max(0, target - Date.now());
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor(remaining / 3600000) % 24,
      minutes: Math.floor(remaining / 60000) % 60,
      seconds: Math.floor(remaining / 1000) % 60
    };

    Object.entries(fields).forEach(([key, nodes]) => {
      const value = key === 'days'
        ? String(values[key]).padStart(3, '0')
        : String(values[key]).padStart(2, '0');
      nodes.forEach(node => {
        if (node) node.textContent = value;
      });
    });
  }

  update();
  setInterval(update, 1000);
})();
