process.on('uncaughtException', (err) => {
  console.error('Необработанная ошибка:', err);
});