const questions = [
    {
        question: "What is the expected output of the following snippet?",
        code: `a = True
b = False
a = a or b
b = a and b
a = a or b
print(a, b)`,
        options: ["False False", "True False", "False True", "True False"],
        correct: 1
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `print(len([i for i in range(0, -2)]))`,
        options: ["3", "1", "2", "0"],
        correct: 3
    },
    {
        question: "How many stars * will the following snippet send to the console?",
        code: `i = 4
while i > 0 :
      i -= 2
      print("*")
      if i == 2:
          break
else:
      print("*")`,
        options: ["two", "one", "zero", "The snippet will enter an infinite loop"],
        correct: 1
    },
    {
        question: "What is the sys.stdout stream normally associated with?",
        options: ["The printer", "The keyboard", "A null device", "The screen"],
        correct: 3
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `class X: 
     pass
class Y(X):
     pass
class Z(Y):
     pass
x = X()
z = Z()
print(isinstance(x, z), isinstance(z, X))`,
        options: ["True True", "True False", "False True", "False False"],
        correct: 2
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `class A:
    def __init__(self,name):
         self.name = name
a = A("class")
print(a)`,
        options: ["class", "name", "A number", "A string ending with a long hexadecimal number"],
        correct: 3
    },
    {
        question: "What is the expected result of executing the following code?",
        code: `class A:
      pass
class B:
      pass
class C(A, B):
      pass
print(issubclass(C, A) and issubclass(C, B))`,
        options: ["The code will print True", "The code will raise an exception", "The code will print an empty line", "The code will print False"],
        correct: 0
    },
    {
        question: "What is the expected output of the following code?",
        code: `from datetime import datetime

dt = datetime(2019, 11, 27, 11, 27, 22)
print(dt.strftime('%Y/%m/%d %H:%M:%S'))`,
        options: ["19/11/27 11:27:22", "2019/Nov/27 11:27:22", "2019/11/27 11:27:22", "2019/November/27 11:27:22"],
        correct: 2
    },
    {
        question: "What is the expected output of the following code?",
        code: `my_string_1 = 'Bond'
my_string_2 = 'James Bond'

print(my_string_1.isalpha(), my_string_2.isalpha())`,
        options: ["False True", "True True", "False False", "True False"],
        correct: 3
    },
    {
        question: "The meaning of a Keyword argument is determined by its:",
        options: ["both name and value assigned to it", "position within the argument list", "connection with existing variables", "value only"],
        correct: 0
    },
    {
        question: "Knowing that the function named f is residing in a module named m, and the code contains the following import statement: 'from m import f'. Choose the right way to invoke the function:",
        options: ["mod.f()", "The function cannot be invoked", "f()", "mod:f()"],
        correct: 2
    },
    {
        question: "The Exception class contains a property named args - what is it?",
        options: ["A dictionary", "A list", "A string", "A tuple"],
        correct: 3
    },
    {
        question: "What is PEP 8?",
        options: ["A document providing coding conventions for C code", "A release schedule document", "A document about import mechanisms", "A document that provides coding conventions and style guide for Python code"],
        correct: 3
    },
    {
        question: "What is the expected behavior of the following snippet?",
        code: `def fun(x):
    return 1 if x % 2 != 0 else 2
print(fun(fun(1)))`,
        options: ["The program will output None", "The code will cause a runtime error", "The program will output 2", "The program will output 1"],
        correct: 3
    },
    {
        question: "Which operator would you use to check whether two values are equal?",
        options: ["===", "is", "==", "="],
        correct: 2
    },
    {
        question: "What is the name of the directory/folder created by Python used to store pyc files?",
        options: ["__pycfiles", "__pyc__", "__pycache__", "__cache__"],
        correct: 2
    },
    {
        question: "What can you do if you want to tell your module users that a particular variable should not be accessed directly?",
        options: ["Start its name with _ or __", "Start its name with a capital letter", "Use its number instead of its name", "Build its name with lowercase letters only"],
        correct: 0
    },
    {
        question: "What is the expected output of the following snippet (assuming dictionary syntax)?",
        code: `d = {'one': 1, 'three': 3, 'two': 2}
for k in sorted(d.values()):
    print(k, end=' ')`,
        options: ["1 2 3", "3 1 2", "3 2 1", "2 3 1"],
        correct: 0
    },
    {
        question: "Select the true statement regarding __init__.",
        options: ["The first parameter does not have to be named self", "The first parameter must be named self", "If a class contains __init__, it can return a value", "If a class contains __init__, it cannot return any value"],
        correct: 3
    },
    {
        question: "Select the true statement about PyPI.",
        options: ["PyPI is short for Python Package Index", "PyPI is the only existing Python repository", "PyPI is short for Python Package Installer", "PyPI is not a repository"],
        correct: 0
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `t = (1, 2, 3, 4)
t = t[-2:-1]
t = t[-1]
print(t)`,
        options: ["(3)", "(3,)", "3", "33"],
        correct: 2
    },
    {
        question: "What is the expected effect of running the following code?",
        code: `class A:
     def __init__(self, v):
         self._a = v + 1
a = A(0)
print(a._a)`,
        options: ["The code will raise an AttributeError exception", "The code will output 1", "The code will output 2", "The code will output 0"],
        correct: 1
    },
    {
        question: "Which of the following functions provided by the os module are available in both Windows and Unix?",
        options: ["chdir()", "getgid()", "getgroups()", "chroot()"],
        correct: 0
    },
    {
        question: "What is the expected output of the following piece of code?",
        code: `v = 1 + 1 // 2 + 1 / 2 + 2
print(v)`,
        options: ["4.0", "3", "3.5", "4"],
        correct: 2
    },
    {
        question: "If s is a stream opened in read mode, s.readlines() will return a:",
        options: ["dictionary", "tuple", "list", "string"],
        correct: 2
    },
    {
        question: "Which of the following sentences is true about the snippet below?",
        code: `str_1 = 'string'
str_2 = str_1[:]`,
        options: ["str_1 is longer than str_2", "str_1 and str_2 are different (but equal) strings", "str_2 is longer than str_1", "str_1 and str_2 are different objects everywhere"],
        correct: 1
    },
    {
        question: "What is the expected result of executing the following code?",
        code: `class A:
     def __init__(self):
         pass
     def f(self):
         return 1
     def g():
         return self.f()
a = A()
print(a.g())`,
        options: ["The code will output True", "The code will output 0", "The code will output 1", "The code will raise an exception"],
        correct: 3
    },
    {
        question: "What is the expected output of the following code, if located in the file module.py and executed directly?",
        code: `print(__name__)`,
        options: ["main", "module.py", "__main__", "__module.py__"],
        correct: 2
    },
    {
        question: "What is the expected output of the following code?",
        code: `def a(x):
     def b():
        return x + x
     return b
x = a('x')
y = a('')
print(x() + y())`,
        options: ["xx", "xxxx", "xxxxxx", "x"],
        correct: 0
    },
    {
        question: "What is the expected behavior of the following piece of code?",
        code: `x = 16
while x > 0:
     print('*', end='')
     x //= 2`,
        options: ["The code will output *****", "The code will output ***", "The code will output *", "The code will enter an infinite loop"],
        correct: 0
    },
    {
        question: "A package directory/folder may contain a file intended to initialize the package. What is its name?",
        options: ["init.py", "__init.py__", "__init__.", "__init__.py"],
        correct: 3
    },
    {
        question: "If there is a finally: branch inside the try: block, we can say that:",
        options: ["the finally: branch will always be executed", "the finally: branch won’t be executed if any of the except: branch is executed", "the finally: branch won’t be executed if no exception is raised", "the finally: branch will be executed when there is no else: branch"],
        correct: 0
    },
    {
        question: "What value will be assigned to the x variable?",
        code: `z = 2
y = 1
x = y < z or z > y and y > z or z < y`,
        options: ["True", "False", "0", "1"],
        correct: 0
    },
    {
        question: "If you want to write a byte array’s content to a stream, which method can you use?",
        options: ["writeto()", "writefrom()", "write()", "writebytearray()"],
        correct: 2
    },
    {
        question: "What is the expected behavior of the following snippet?",
        code: `try:
   raise Exception
except BaseException:
   print("a")
except Exception:
   print("b")
except:
   print("c")`,
        options: ["The code will cause an error", "The code will output b", "The code will output c", "The code will output a"],
        correct: 3
    },
    {
        question: "What is true about the following code snippet?",
        code: `def fun(par2, par1):
    return par2 + par1
print(fun(par2 = 1, 2))`,
        options: ["The code is erroneous", "The code will output 3", "The code will output 2", "The code will output 1"],
        correct: 0
    },
    {
        question: "What is the expected output of the following piece of code?",
        code: `x, y, z = 3, 2, 1
z, y, x = x, y, z
print(x, y, z)`,
        options: ["2 1 3", "1 2 2", "3 2 1", "1 2 3"],
        correct: 3
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `d = {}
d['2'] = [1, 2]
d['1'] = [3, 4]
for x in d.keys():
    print(d[x][1], end="")`,
        options: ["24", "31", "13", "42"],
        correct: 0
    },
    {
        question: "What is the expected output of the following snippet?",
        code: `try:
   raise Exception
except BaseException:
   print("a", end='')
else:
   print("b", end='')
finally:
   print("c")`,
        options: ["bc", "a", "ab", "ac"],
        correct: 3
    },
    {
        question: "If the class constructor is declared as below, which assignment is valid?",
        code: `class Class:
     def __init__(self):
         pass`,
        options: ["object = Class()", "object = Class(1,2)", "object = Class(None)", "object = Class(1)"],
        correct: 0
    },
    {
        question: "What is the expected output of the following code?",
        code: `from datetime import timedelta
delta = timedelta(weeks = 1, days = 7, hours = 11)
print(delta)`,
        options: ["7 days, 11:00:00", "2 weeks, 11:00:00", "1 week, 7 days, 11 hours", "14 days, 11:00:00"],
        correct: 3
    },
    {
        question: "What is the expected output if the user enters 1 then 2?",
        code: `y = input()
x = input()
print(x + y)`,
        options: ["2", "21", "12", "3"],
        correct: 1
    },
    {
        question: "What is the expected behavior of the following snippet?",
        code: `my_string = 'abcdef'
def fun(s):
   del s[2]
   return s
print(fun(my_string))`,
        options: ["The program will cause an error", "The program will output abdef", "The program will output acdef", "The program will output abcef"],
        correct: 0
    },
    {
        question: "What is true about the following snippet?",
        code: `def fun(d, k, v):
    d[k] = v
my_dictionary = {}
print(fun(my_dictionary, '1', 'v'))`,
        options: ["The code is erroneous", "The code will output None", "The code will output v", "The code will output 1"],
        correct: 1
    },
    {
        question: "What is the expected output of the following code?",
        code: `class A:
     A = 1
     def __init__(self):
       self.a = 0
print(hasattr(A, 'A'))`,
        options: ["False", "1", "0", "True"],
        correct: 3
    },
    {
        question: "What is the expected behavior of the following code?",
        code: `x = """
"""
print(len(x))`,
        options: ["The code will output 2", "The code will output 3", "The code will cause an error", "The code will output 1"],
        correct: 3
    },
    {
        question: "What is the expected output of the following code (assuming Sunday is first)?",
        code: `import calendar
c = calendar.Calendar(calendar.SUNDAY)
for weekday in c.iterweekdays():
     print(weekday, end=" ")`,
        options: ["7 1 2 3 4 5 6", "6 0 1 2 3 4 5", "Su Mo Tu We Th Fr Sa", "Su"],
        correct: 1
    },
    {
        question: "What is the expected output of the following code?",
        code: `def fun(n):
    s = ''
    for i in range(n):
         s += '*'
         yield s
for x in fun(3):
     print(x, end='')`,
        options: ["****", "******", "2***", "*"],
        correct: 1
    },
    {
        question: "What is the expected output of the following code?",
        code: `t = (1, )
t = t[0] + t[0]
print(t)`,
        options: ["2", "(1, )", "(1, 1)", "1"],
        correct: 0
    },
    {
        question: "What is the expected result of executing the following code?",
        code: `class A:
    def a(self):
        print('a')
class B:
    def a(self):
        print('b')
class C(A, B):
    def c(self):
        self.a()
o = C()
o.c()`,
        options: ["The code will print c", "The code will print  a", "The code will raise an exception", "The code will print b"],
        correct: 1
    },
    {
        question: "What is the expected behavior of the following code snippet?",
        code: `my_list = [1, 2, 3, 4]
my_list = list(map(lambda x: 2*x, my_list))
print(my_list)`,
        options: ["The code will cause a runtime error", "The code will output 1 2 3 4", "The code will output 10", "The code will output [2, 4, 6, 8]"],
        correct: 3
    },
    {
        question: "What is the expected behavior of the following piece of code?",
        code: `d = {1: 0, 2: 1, 3: 2, 0: 1}
x = 0
for y in range(len(d)):
    x = d[x]
print(x)`,
        options: ["The code will output 0", "The code will output 1", "The code will cause a runtime error", "The code will output 2"],
        correct: 0
    },
    {
        question: "What pip operation would you use to check what Python packages have been installed so far?",
        options: ["show", "list", "help", "dir"],
        correct: 1
    },
    {
        question: "What is true about the following line of code?",
        code: `print(len((1, )))`,
        options: ["The code will output 0", "The code is erroneous", "The code will output 1", "The code will output 2"],
        correct: 2
    },
    {
        question: "Which line properly invokes the function defined as below?",
        code: `def fun(a, b, c=0):
    # function body`,
        options: ["fun(b=0, b=0)", "fun(a=1, b=0, c=0)", "fun(1, c=2)", "fun(0)"],
        correct: 1
    },
    {
        question: "What is the expected behavior of the following code?",
        code: `import os
os.makedirs('pictures/thumbnails')
os.rmdir('pictures')`,
        options: ["The code will delete both directories", "The code will delete the pictures directory only", "The code will raise an error", "The code will delete the thumbnails directory only"],
        correct: 2
    },
    {
        question: "What is true about the following piece of code?",
        code: `print("a", "b", "c", sep=" ' ")`,
        options: ["The code is erroneous", "The code will output abc", "The code will output a ' b ' c", "The code will output a b c"],
        correct: 2
    },
    {
        question: "What is the expected behavior of the following code?",
        code: `x = \"\\\"\"
print(len(x))`,
        options: ["The code will output 3", "The code will cause an error", "The code will output a2", "The code will output 1"],
        correct: 3
    },
    {
        question: "What is the expected output of the following code?",
        code: `class A:
     A = 1
     def __init__(self, v=2):
         self.v = v + A.A
         A.A += 1
     def set(self, v):
         self.v += v
         A.A += 1
         return
a = A()
a.set(2)
print(a.v)`,
        options: ["7", "1", "3", "5"],
        correct: 3
    },
    {
        question: "How many empty lines will the following snippet send to the console?",
        code: `my_list = [[c for c in range(r)] for r in range(3)]
for element in my_list:
    if len(element) < 2:
       print()`,
        options: ["two", "three", "zero", "one"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById('question-text');
const codeSnippet = document.getElementById('code-snippet');
const codeSnippetContainer = document.getElementById('code-snippet-container');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const feedbackArea = document.getElementById('feedback-area');
const feedbackText = document.getElementById('feedback-text');
const progressBar = document.getElementById('progress-bar');
const questionCount = document.getElementById('question-count');
const scoreDisplay = document.getElementById('score-display');
const quizContent = document.getElementById('quiz-content');
const resultScreen = document.getElementById('result-screen');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');
const totalQuestionsSpan = document.querySelector('.total');

function loadQuestion() {
    answered = false;
    const q = questions[currentQuestion];

    questionText.textContent = q.question;

    if (q.code) {
        codeSnippet.textContent = q.code;
        codeSnippetContainer.classList.remove('hidden');
    } else {
        codeSnippetContainer.classList.add('hidden');
    }

    optionsContainer.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.classList.add('option-btn');
        btn.dataset.index = index;
        btn.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(btn);
    });

    feedbackArea.classList.add('hidden');
    updateProgress();
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q = questions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    const correctIndex = q.correct;

    buttons[selectedIndex].classList.add(selectedIndex === correctIndex ? 'correct' : 'wrong');
    if (selectedIndex !== correctIndex) {
        buttons[correctIndex].classList.add('correct');
    }

    if (selectedIndex === correctIndex) {
        score++;
        feedbackText.textContent = "Correct! Good job.";
        feedbackText.style.color = "#4ade80";
    } else {
        feedbackText.textContent = "Incorrect. The correct answer is highlighted.";
        feedbackText.style.color = "#f87171";
    }

    scoreDisplay.textContent = `Score: ${score}`;
    feedbackArea.classList.remove('hidden');
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionCount.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
}

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        // Add a slight fade effect
        quizContent.style.opacity = '0';
        quizContent.style.transform = 'translateY(10px)';
        setTimeout(() => {
            loadQuestion();
            quizContent.style.opacity = '1';
            quizContent.style.transform = 'translateY(0)';
        }, 300);
    } else {
        showResult();
    }
});

function showResult() {
    quizContent.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScore.textContent = score;
    totalQuestionsSpan.textContent = `/ ${questions.length}`;

    const percentage = (score / questions.length) * 100;
    let message = "";
    if (percentage >= 90) message = "Outstanding! You are a Python Master!";
    else if (percentage >= 70) message = "Great job! You know your stuff.";
    else if (percentage >= 50) message = "Good effort! Keep practicing.";
    else message = "Keep learning! You'll get there.";

    document.getElementById('result-message').textContent = message;
}

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    scoreDisplay.textContent = `Score: 0`;
    resultScreen.classList.add('hidden');
    quizContent.classList.remove('hidden');
    loadQuestion();
});

// Initialize
loadQuestion();
