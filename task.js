const title = document.getElementById('poll__title');
const answers = document.getElementById('poll__answers');

const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/poll');
xhr.addEventListener('load', () => {
  const poll = JSON.parse(xhr.responseText);

  title.textContent = poll.data.title;

  poll.data.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'poll__answer';
    button.textContent = answer;

    button.addEventListener('click', () => {
      alert('Спасибо, ваш голос засчитан!');

      const vote = new XMLHttpRequest();
      vote.open('POST', 'https://students.netoservices.ru/nestjs-backend/poll');
      vote.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
      vote.addEventListener('load', () => {
        const result = JSON.parse(vote.responseText);
        const total = result.stat.reduce((sum, item) => sum + item.votes, 0);

        answers.innerHTML = result.stat
          .map((item) => {
            const percent = total ? ((item.votes / total) * 100).toFixed(2) : 0;
            return `<div>${item.answer}: ${percent}%</div>`;
          })
          .join('');
      });
      vote.send(`vote=${poll.id}&answer=${index}`);
    });

    answers.appendChild(button);
  });
});
xhr.send();
