document.getElementById('btnData').addEventListener('click', function () {
  const agora = new Date();
  const dataFormatada = agora.toLocaleString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  alert(`Data atual: ${dataFormatada}`);
});
