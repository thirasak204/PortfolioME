document.querySelectorAll('.link').forEach(link => {
  link.addEventListener('click', (e) => {
    document.querySelectorAll('.link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

