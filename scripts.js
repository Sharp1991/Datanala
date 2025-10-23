const ctx = document.getElementById('policyChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Health', 'Education', 'Infrastructure', 'Agriculture'],
    datasets: [{
      label: 'Number of Policies',
      data: [5, 3, 7, 2],
    }]
  }
});
