class Game {
  constructor(container) {
    this.container = container;
    this.wordElement = container.querySelector('.word');
    this.winsElement = container.querySelector('.status__wins');
    this.lossElement = container.querySelector('.status__loss');
    this.timerElement = container.querySelector('.status__timer');

    this.reset();

    this.registerEvents();
  }

  reset() {
    this.setNewWord();
    this.winsElement.textContent = 0;
    this.lossElement.textContent = 0;
  }
startTimer(wordLength) {
    if (this.timer) {
        clearInterval(this.timer);
    }

    let timeLeft = wordLength;
    this.updateTimerDisplay(timeLeft, wordLength); //  передаём wordLength

    this.timer = setInterval(() => {
        timeLeft--;
        this.updateTimerDisplay(timeLeft, wordLength); // передаём здесь тоже

        if (timeLeft <= 0) {
            clearInterval(this.timer);
            this.fail();
        }
    }, 1000);
}

updateTimerDisplay(timeLeft, wordLength) {
    this.timerElement.textContent = timeLeft;

    this.timerElement.className = 'status__timer';

    if (timeLeft <= 3) {
        this.timerElement.classList.add('danger');
    } else if (timeLeft <= Math.floor(wordLength / 2)) {
        this.timerElement.classList.add('warning');
    }
}

registerEvents() {
    document.addEventListener('keydown', (event) => {
        // Получаем введённую букву с клавиатуры
        const pressedKey = event.key.toLowerCase();
        
        // Получаем ожидаемый символ (текущий, который нужно ввести)
        const currentChar = this.currentSymbol.textContent.toLowerCase();
        
        // Сравниваем без учёта регистра
        if (pressedKey === currentChar) {
            this.success();
        } else {
            this.fail();
        }
    });
}

  success() {
    if(this.currentSymbol.classList.contains("symbol_current")) this.currentSymbol.classList.remove("symbol_current");
    this.currentSymbol.classList.add('symbol_correct');
    this.currentSymbol = this.currentSymbol.nextElementSibling;

    if (this.currentSymbol !== null) {
      this.currentSymbol.classList.add('symbol_current');
      return;
    }

    if (++this.winsElement.textContent === 10) {
      alert('Победа!');
      this.reset();
    }
    this.setNewWord();
  }

  fail() {
    if (++this.lossElement.textContent === 5) {
      alert('Вы проиграли!');
      this.reset();
    }
    this.setNewWord();
  }

  setNewWord() {
    const word = this.getWord();
    this.startTimer(word.length); // ← Запускаем таймер!
    this.renderWord(word);
  }

  getWord() {
    const words = [
        'bob',
        'awesome',
        'netology',
        'hello',
        'kitty',
        'rock',
        'youtube',
        'popcorn',
        'cinema',
        'love',
        'javascript'
      ],
      index = Math.floor(Math.random() * words.length);

    return words[index];
  }

  renderWord(word) {
    const html = [...word]
      .map(
        (s, i) =>
          `<span class="symbol ${i === 0 ? 'symbol_current': ''}">${s}</span>`
      )
      .join('');
    this.wordElement.innerHTML = html;

    this.currentSymbol = this.wordElement.querySelector('.symbol_current');
  }
}

new Game(document.getElementById('game'))
