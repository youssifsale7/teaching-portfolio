# Teaching Portfolio: Class Projects & Lesson Games

Beginner programming projects that I build step by step with my students at Agyal Integrated School, and web games I made so they can practise each lesson.

**Live site:** https://youssifsale7.github.io/teaching-portfolio/

## Projects

| Project | Language | What students practise |
|---|---|---|
| [To-Do List](todo-list/) | HTML, CSS, JavaScript | DOM, events, arrays of objects, input checks, localStorage |
| [Quiz Game](quiz-game/) | HTML, CSS, JavaScript | Arrays, functions, conditions, keeping score, switching screens |
| [Python Calculator](python-calculator/calculator.py) | Python | input(), if / elif / else, try / except, while True and break |

### To-Do List
Add tasks, mark them as done, filter by status and delete them. Empty tasks are rejected, and the list is saved in the browser, so it stays after a reload.

**Demo:** https://youssifsale7.github.io/teaching-portfolio/todo-list/

### Quiz Game
Eight questions on Python, HTML, CSS and JavaScript basics. Each answer shows instant feedback with a short explanation, and the game ends with a final score.

**Demo:** https://youssifsale7.github.io/teaching-portfolio/quiz-game/

### Python Calculator
A terminal calculator that handles wrong input instead of crashing.

```text
Enter the first number: ten
Enter an operator (+ - * /): +
Enter the second number: 5
Please enter numbers only!

Enter the first number: 8
Enter an operator (+ - * /): /
Enter the second number: 0
You cannot divide by zero!

Enter the first number: 12
Enter an operator (+ - * /): *
Enter the second number: 3
Result = 36
```

**Run it:**

```bash
cd python-calculator
python calculator.py
```

## Lesson Games

Web games I made so students can practise each lesson. Every game has stations, points, combos and lives, and each wrong answer explains why.

| Game | Grade and lesson | Play |
|---|---|---|
| Crash Shield | Prep 3 · Python error handling (try / except) | [Play](https://youssifsale7.github.io/teaching-portfolio/games/crash-shield/) |
| Signal Decoder | Sec 1 · Binary and hexadecimal | [Play](https://youssifsale7.github.io/teaching-portfolio/games/signal-decoder/) |
| Fix the Website | Prep 2 · UX and UI design | [Play](https://youssifsale7.github.io/teaching-portfolio/games/fix-the-website/) |
| Setup Quest | Prep 1 · Installing programs and hardware | [Play](https://youssifsale7.github.io/teaching-portfolio/games/setup-quest/) |

## How I teach these projects

1. Start with a real problem, for example "the program crashed when I typed a word".
2. Build the project in small steps and test after each one.
3. Ask students to predict the output before running the code.
4. Finish with a challenge, such as adding a new feature or a new question.

## Run locally

Download the repository and open `index.html` in any browser. The Python calculator needs Python 3.
