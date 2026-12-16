---
course: Foundations of Physics
module: 3
title: Python as Calculator
---

# Module 3: Python as Calculator

Many problems in physics involve repeated numerical calculations. For example, to study the motion of a freely falling body, we may need to calculate its displacement and velocity at several different instants of time. A computer can perform such calculations rapidly and systematically.

Python is a programming language that allows us to express these calculations as a sequence of instructions. In this module, we shall learn how to perform arithmetic operations, accept data from a user, make decisions, repeat calculations and organise instructions into functions. The examples use Python 3.

## 3.1 Introduction to Python, scripts and variables

### Introduction to Python

A computer program is a set of instructions written to perform a particular task. A programming language provides rules for writing these instructions in a form that a computer can process.

Python is a high-level, general-purpose programming language. Its instructions are relatively easy to read and write. Python is widely used in scientific computing, data analysis and the numerical solution of physical problems.

A Python interpreter reads and executes Python instructions. We can use Python in two common ways: interactive mode and script mode.

### Interactive mode

In interactive mode, an instruction is entered at the Python prompt, and the result is obtained immediately. The prompt is usually represented by `>>>`.

For example:

```text
>>> 12 + 8
20
>>> 24 / 4
6.0
```

The symbol `>>>` is displayed by the interpreter; it is not part of the instruction to be typed. Interactive mode is useful for simple calculations and for testing individual instructions.

### Script mode

A **Python script** is a file containing Python instructions. It is usually saved with the extension `.py`. The interpreter executes the instructions when the file is run. Script mode is useful when several instructions are required or when the same calculation has to be performed repeatedly.

The `print()` function displays a value or a message on the screen. Consider the following script:

```python
print("Hello, Physics!")
print(12 + 8)
```

Output:

```text
Hello, Physics!
20
```

To execute this script, open a Python editor, type the instructions without the interactive prompt, save the file as `first.py`, and run it. In IDLE, for example, a new editor window can be opened using File → New File, and the saved script can be executed using Run → Run Module. If Python 3 is installed and available from a terminal, the command `python3 first.py` executes the file. On systems where `python` is the Python 3 command, `python first.py` can be used instead.

In interactive mode, the interpreter displays the result of an expression automatically. In a script, we generally use `print()` to display the required result.

### Variables and assignment

During a calculation, it is often necessary to store numerical values so that they can be used in later instructions. A **variable** is a name used to refer to a value.

For example, consider a body of mass 5 kg moving with an acceleration of $2\,\mathrm{m\,s^{-2}}$. Newton's second law gives the force as

$$
F=ma \tag{1}
$$

The calculation can be written in Python as follows:

```python
mass = 5
acceleration = 2
force = mass * acceleration
print("Force =", force, "N")
```

Output:

```text
Force = 10 N
```

Here, `mass`, `acceleration` and `force` are variables. The symbol `=` is the **assignment operator**. In the instruction `mass = 5`, the value 5 is assigned to the name `mass`.

In the instruction `force = mass * acceleration`, Python first evaluates the expression on the right-hand side and then assigns its value to the variable on the left-hand side. The asterisk `*` represents multiplication.

Unlike some other programming languages, Python does not require us to declare the type of a variable before assigning a value to it.

A variable can be assigned a new value. For example:

```python
speed = 10
print(speed)
speed = 15
print(speed)
```

Output:

```text
10
15
```

The instruction `speed = speed + 2` means that Python takes the present value of `speed`, adds 2 to it and assigns the new value to `speed`. It is an assignment instruction, not a mathematical equation.

### Rules for naming variables

A variable name may contain letters, digits and the underscore character `_`. It must not begin with a digit. Spaces and symbols such as `+` and `-` cannot be used within a variable name. Reserved words such as `if`, `for` and `while` cannot be used as variable names.

Python is case-sensitive. Thus, `mass`, `Mass` and `MASS` are different names.

| Valid names | Invalid names | Reason for invalidity |
|---|---|---|
| `mass` | `2mass` | Begins with a digit |
| `initial_velocity` | `initial velocity` | Contains a space |
| `v2` | `v-2` | Contains a minus sign |
| `total_energy` | `for` | Reserved word |

It is good practice to choose names that indicate the physical meaning of the quantity. For example, `time` and `velocity` are more descriptive than arbitrary names when the program involves motion.

### Basic data types

A data type specifies the kind of value represented by an object. Three common types used in elementary calculations are integers, floating-point numbers and strings.

| Type | Description | Examples |
|---|---|---|
| `int` | Integer, without a fractional part | `5`, `0`, `-12` |
| `float` | Number represented using floating-point arithmetic | `9.8`, `0.25`, `2.0` |
| `str` | Sequence of characters representing text | `"Force"`, `"Physics"` |

The number `5` is an integer, while `5.0` is a floating-point number. The expression `"5"` is a string because it is enclosed in quotation marks. A string containing digits is not automatically treated as a number.

Very large and very small numbers can conveniently be written in scientific notation. For example, the speed of light $3\times10^8\,\mathrm{m\,s^{-1}}$ can be represented by `3e8`, and a length of $2\times10^{-6}\,\mathrm m$ by `2e-6`.

The `type()` function can be used to identify the type of a value.

```python
print(type(5))
print(type(5.0))
print(type("5"))
```

Output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
```

### Comments and displaying results

A comment is a part of a program intended to explain an instruction to a reader. In Python, a comment begins with `#` and continues to the end of the line. The interpreter ignores comments when executing the program.

```python
# Calculate the weight of a body in SI units
mass = 4
acceleration_due_to_gravity = 9.8
weight = mass * acceleration_due_to_gravity
print("Weight =", weight, "N")
```

Output:

```text
Weight = 39.2 N
```

Multiple values can be displayed using `print()` by separating them with commas. Python normally places a space between the displayed values. A useful feature in physics programs is to print both the numerical result and its unit. Python does not automatically check physical dimensions or convert units. The programmer must use consistent units and label the answers correctly.

## 3.2 Arithmetic operations, strings, input and conditional statements

### Arithmetic operators

An operator is a symbol that specifies an operation on one or more values. The values on which the operator acts are called operands. Python provides arithmetic operators for ordinary numerical calculations.

| Operator | Operation | Example | Result |
|---|---|---|---|
| `+` | Addition | `8 + 3` | `11` |
| `-` | Subtraction | `8 - 3` | `5` |
| `*` | Multiplication | `8 * 3` | `24` |
| `/` | Division | `8 / 4` | `2.0` |
| `%` | Modulo (remainder for positive integers) | `8 % 3` | `2` |

The division operator `/` produces a floating-point result even when both operands are integers. Division by zero is not defined and causes an error.

The modulo operator `%` is useful for finding the remainder after division. For instance, `17 % 5` gives 2 because 17 contains three complete groups of five with two remaining. When a positive integer is divided by 2, the remainder is 0 if the integer is even and 1 if it is odd.

The following program demonstrates the arithmetic operators.

```python
x = 17
y = 5
print("Sum =", x + y)
print("Difference =", x - y)
print("Product =", x * y)
print("Quotient =", x / y)
print("Remainder =", x % y)
```

Output:

```text
Sum = 22
Difference = 12
Product = 85
Quotient = 3.4
Remainder = 2
```

### Order of operations and parentheses

When an expression contains more than one arithmetic operator, Python follows rules of precedence. Parenthesised expressions are evaluated first. Among the prescribed arithmetic operators, multiplication, division and modulo have higher precedence than addition and subtraction. Operators at the same precedence level are evaluated from left to right.

For example, in the expression `2 + 3 * 4`, multiplication is performed first:

$$
2+3\times4=2+12=14
$$

In the expression `(2 + 3) * 4`, the expression within parentheses is evaluated first:

$$
(2+3)\times4=5\times4=20
$$

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(24 / 3 * 2)
print(24 / (3 * 2))
```

Output:

```text
14
20
16.0
4.0
```

In physical formulae, parentheses are especially important when the numerator or denominator contains several terms. The expression $a=(v-u)/t$, for instance, must be written as `(v - u) / t`, not `v - u / t`.

Multiplication must always be written explicitly. The mathematical expression $ma$ is represented by `m * a`, not `ma`, which Python would interpret as a single variable name.

### Worked example: Equations of motion

A particle has initial velocity $u=4\,\mathrm{m\,s^{-1}}$ and constant acceleration $a=2\,\mathrm{m\,s^{-2}}$. Calculate its velocity and displacement after 3 s.

The equations of motion for constant acceleration are

$$
v=u+at \tag{2}
$$

and

$$
s=ut+\frac12at^2 \tag{3}
$$

Here, $v$ is the final velocity and $s$ is the displacement from the initial position. The program substitutes the given values into these equations.

```python
u = 4
a = 2
t = 3
v = u + a * t
s = u * t + 0.5 * a * t * t
print("Velocity =", v, "m/s")
print("Displacement =", s, "m")
```

Output:

```text
Velocity = 10 m/s
Displacement = 21.0 m
```

Thus, the final velocity is $10\,\mathrm{m\,s^{-1}}$ and the displacement is 21 m. The expression `t * t` represents $t^2$.

### Strings and string operations

A **string** is a sequence of characters enclosed within single or double quotation marks. Strings are used to represent names, messages, units and other textual information.

For example, `"velocity"` and `'velocity'` represent the same string. The quotation marks indicate the boundaries of the string; they are not displayed as part of it by `print()`.

The operator `+` joins two strings. This operation is called concatenation. The operator `*`, when used with a string and an integer, repeats the string a specified number of times.

```python
quantity = "Kinetic energy"
unit = "J"
message = quantity + " (" + unit + ")"
print(message)
print("-" * 15)
```

Output:

```text
Kinetic energy (J)
---------------
```

The number of characters in a string can be obtained using the `len()` function. Spaces are also counted as characters.

```python
word = "Physics"
print(len(word))
```

Output:

```text
7
```

The operation performed by `+` depends on the type of the operands. For numerical values it performs addition; for strings it performs concatenation.

```python
print(12 + 3)
print("12" + "3")
```

Output:

```text
15
123
```

A string and a number cannot be directly concatenated using `+`. The function `str()` can be used to convert a numerical value into a string when concatenation is required.

```python
force = 20
print("Force = " + str(force) + " N")
```

Output:

```text
Force = 20 N
```

Alternatively, `print("Force =", force, "N")` displays the same information without explicit conversion to a string.

### Accepting input from the user

In the preceding programs, the numerical values were written directly into the script. To perform the calculation for a different set of values, the program would have to be modified. The `input()` function allows the user to supply values while the program is running.

The following example accepts a name and displays a message.

```python
name = input("Enter your name: ")
print("Welcome,", name)
```

Sample run (the name is typed by the user after the prompt):

```text
Enter your name: Anu
Welcome, Anu
```

The `input()` function always returns a string. Therefore, if the user enters a numerical value, the resulting string must be converted to an appropriate numerical type before arithmetic operations are performed.

The `int()` function converts a suitable value, such as an integer written as a string, to an integer. The `float()` function converts a suitable numerical string to a floating-point number. In physics calculations, `float()` is usually appropriate because measured quantities can have fractional values.

```python
mass = float(input("Enter mass in kg: "))
acceleration = float(input("Enter acceleration in m/s^2: "))
force = mass * acceleration
print("Force =", force, "N")
```

Sample run:

```text
Enter mass in kg: 2.5
Enter acceleration in m/s^2: 4
Force = 10.0 N
```

The inner `input()` is evaluated first. The string entered by the user is then converted to a floating-point value by `float()` and assigned to the variable. If a nonnumerical value is entered where a number is required, the conversion fails.

### Worked example: Calculation of kinetic energy

The kinetic energy of a body of mass $m$ moving with speed $v$ is

$$
K=\frac12mv^2 \tag{4}
$$

The following program accepts the mass in kilograms and speed in metres per second and displays the kinetic energy in joules.

```python
m = float(input("Enter mass in kg: "))
v = float(input("Enter speed in m/s: "))
K = 0.5 * m * v * v
print("Kinetic energy =", K, "J")
```

Sample run:

```text
Enter mass in kg: 2
Enter speed in m/s: 3
Kinetic energy = 9.0 J
```

### Comparison operators and conditions

A program may be required to choose between different instructions depending on the supplied values. For example, a body may move in the positive or negative direction, or it may be at rest. The program must examine the sign of its velocity to identify its state of motion.

A condition is an expression that evaluates to either `True` or `False`. These are Boolean values. Comparison operators are commonly used to construct conditions.

| Operator | Meaning | Example | Value |
|---|---|---|---|
| `==` | Equal to | `5 == 5` | `True` |
| `!=` | Not equal to | `5 != 3` | `True` |
| `>` | Greater than | `5 > 8` | `False` |
| `<` | Less than | `5 < 8` | `True` |
| `>=` | Greater than or equal to | `5 >= 5` | `True` |
| `<=` | Less than or equal to | `5 <= 3` | `False` |

Note the difference between `=` and `==`. The first assigns a value, whereas the second compares two values.

The logical operators `and`, `or` and `not` can be used when a decision involves more than one condition. The expression `x > 0 and x < 10` is true only when both conditions are true. The operator `or` requires at least one condition to be true, while `not` reverses the truth value of a condition.

### Conditional statements

Conditional statements allow Python to execute a group of instructions only when a specified condition is satisfied.

The simplest form is the `if` statement:

```python
speed = 20
if speed > 15:
    print("Speed is above 15 m/s")
print("Calculation finished")
```

Output:

```text
Speed is above 15 m/s
Calculation finished
```

The colon `:` marks the end of the `if` header. The instruction immediately below it is indented, normally by four spaces. Indentation identifies the group of instructions belonging to the conditional statement. If the condition is true, this group is executed. If the condition is false, it is skipped. The final `print()` instruction is not indented, so it is executed in either case.

The `if...else` statement is used when one of two alternatives must be selected.

```python
n = int(input("Enter an integer: "))
if n % 2 == 0:
    print("Even integer")
else:
    print("Odd integer")
```

Sample run:

```text
Enter an integer: 7
Odd integer
```

The condition `n % 2 == 0` checks whether the remainder is zero on division by 2. If the condition is true, the first block is executed; otherwise, the block after `else` is executed.

### The `if...elif...else` statement

When more than two alternatives are possible, an `elif` statement (meaning else if) can be used between `if` and `else`.

**Worked example: Direction of motion.** Let a body move along the $x$-axis. Its velocity is positive for motion in the positive $x$-direction and negative for motion in the negative $x$-direction. If its velocity is zero, it is instantaneously at rest.

```python
v = float(input("Enter velocity in m/s: "))
if v > 0:
    print("Motion in the positive x-direction")
elif v < 0:
    print("Motion in the negative x-direction")
else:
    print("Instantaneously at rest")
```

Sample run:

```text
Enter velocity in m/s: -4
Motion in the negative x-direction
```

Python tests the conditions in order. The first block having a true condition is executed, and the remaining alternatives are skipped. If none of the conditions is true, the `else` block is executed.

**Worked example: Avoiding division by zero.** The magnitude of average speed is the total distance travelled divided by the elapsed time. Thus,

$$
\text{Average speed}=\frac{d}{t} \tag{5}
$$

where $d$ is the total distance in metres and $t$ is the elapsed time in seconds. A physically meaningful calculation requires $d\geq 0$ and $t>0$.

```python
d = float(input("Enter distance in m: "))
t = float(input("Enter time in s: "))
if d >= 0 and t > 0:
    speed = d / t
    print("Average speed =", speed, "m/s")
else:
    print("Invalid distance or time")
```

Sample run:

```text
Enter distance in m: 30
Enter time in s: 0
Invalid distance or time
```

The division is performed only if the condition is satisfied. This prevents division by zero and avoids calculating a result from physically invalid values.

## 3.3 Loops, lists and functions

### Repeated calculations and loops

In physics, it is often necessary to calculate the value of a quantity at a number of different times or positions. Instead of writing the same instructions repeatedly, we can use a loop.

A **loop** is a programming structure that repeats a group of instructions. Each execution of the loop body is called an iteration. Python provides two commonly used loops: the `for` loop and the `while` loop.

### The `for` loop

A `for` loop executes a group of instructions for each item in a sequence of values.

The `range()` function provides a convenient sequence of integers for use in a loop. The expression `range(5)` supplies the integers 0, 1, 2, 3 and 4. Notice that the final value 5 is not included.

In general, `range(start, stop, step)` supplies integer values beginning with `start` and changing by `step`, stopping before `stop` is reached or passed. If only the stop value is specified, the start is 0 and the step is 1. If only the start and stop values are specified, the step is 1.

```python
for n in range(1, 5):
    print(n)
```

Output:

```text
1
2
3
4
```

Here, the variable `n` takes each value from the range in succession. The indented `print()` statement is executed for each value.

```python
for n in range(2, 11, 2):
    print(n)
```

Output:

```text
2
4
6
8
10
```

The step is 2, so successive values differ by 2.

### Worked example: Velocity at different times

A body starts with an initial velocity of $3\,\mathrm{m\,s^{-1}}$ and moves with a constant acceleration of $2\,\mathrm{m\,s^{-2}}$. Write a program to display its velocity at each second from $t=0$ to $t=5$ s.

Using the equation $v=u+at$, we calculate the velocity for each value of $t$.

```python
u = 3
a = 2
print("Time (s)  Velocity (m/s)")
for t in range(6):
    v = u + a * t
    print(t, "        ", v)
```

Output:

```text
Time (s)  Velocity (m/s)
0          3
1          5
2          7
3          9
4          11
5          13
```

The loop executes six times. At every iteration, Python calculates the velocity for the present value of time and displays the result.

### The `while` loop

A `while` loop executes its body repeatedly as long as a specified condition remains true. The condition is tested before each iteration.

Consider the following program:

```python
n = 1
while n <= 4:
    print(n)
    n = n + 1
```

Output:

```text
1
2
3
4
```

Initially, `n` is 1. The condition `n <= 4` is true, so the loop body is executed. After printing the value, the instruction `n = n + 1` increases it by one. When `n` becomes 5, the condition is false and the loop stops.

The variable controlling the loop must be updated appropriately. If the updating instruction is omitted in this example, the value of `n` remains 1, and the loop continues indefinitely. Such a loop is called an infinite loop.

### Worked example: Repeated displacement calculation

A body initially at rest moves with a constant acceleration of $2\,\mathrm{m\,s^{-2}}$. Calculate its displacement at intervals of 1 s, continuing while the time is less than or equal to 4 s.

Since $u=0$, equation (3) becomes

$$
s=\frac12at^2
$$

```python
a = 2
t = 0
while t <= 4:
    s = 0.5 * a * t * t
    print(t, "s:", s, "m")
    t = t + 1
```

Output:

```text
0 s: 0.0 m
1 s: 1.0 m
2 s: 4.0 m
3 s: 9.0 m
4 s: 16.0 m
```

### Comparison of `for` and `while` loops

| `for` loop | `while` loop |
|---|---|
| Repeats the body for each value of a sequence. | Repeats the body while a condition is true. |
| Particularly convenient when the values or number of iterations are known. | Particularly convenient when a calculation must continue until a condition changes. |
| The loop variable receives successive values automatically. | A controlling variable often has to be updated explicitly in the loop body. |
| A loop over `range(5)` normally executes five times. | The number of iterations depends on the condition and the changes made in the body. |

### Loop control statements: `break` and `continue`

Sometimes it is necessary to stop a loop before all its usual iterations are completed, or to skip some of the instructions in a particular iteration. Python provides the `break` and `continue` statements for these purposes.

The `break` statement immediately terminates the loop in which it occurs. Execution then continues with the instructions following the loop.

**Example:** A body starts from rest with a constant acceleration of $2\,\mathrm{m\,s^{-2}}$. Find the first integer time, in the range 0 to 10 s, at which its velocity is at least $10\,\mathrm{m\,s^{-1}}$.

```python
u = 0
a = 2
for t in range(11):
    v = u + a * t
    if v >= 10:
        print("Required time =", t, "s")
        break
```

Output:

```text
Required time = 5 s
```

When the condition becomes true at $t=5$ s, the result is printed, and the `break` statement terminates the loop. No further times are examined.

The `continue` statement skips the remaining instructions of the current iteration and proceeds to the next iteration of the loop. Unlike `break`, it does not terminate the entire loop.

**Example:** Display the positive integer time values in the range 0 to 4 s, skipping zero.

```python
for t in range(5):
    if t == 0:
        continue
    print(t, "s")
```

Output:

```text
1 s
2 s
3 s
4 s
```

When `t` is zero, the `continue` statement skips the `print()` instruction. The remaining iterations are executed normally. In a `while` loop, care is needed to ensure that `continue` does not skip a necessary update of the controlling variable.

### Lists

A single variable can refer to a collection of values. A **list** is an ordered, changeable collection of items. Lists are useful in physics when a number of measurements or calculated values must be stored together.

A list is created by enclosing its items within square brackets and separating the items with commas. For example, the following list represents five velocity values in metres per second:

```python
velocities = [2, 4, 6, 8, 10]
print(velocities)
print(len(velocities))
```

Output:

```text
[2, 4, 6, 8, 10]
5
```

The function `len()` returns the number of items in the list. An empty list is represented by `[]`.

### Indexing a list

Each item in a list has a position called its index. Python begins indexing at zero. Thus, the first item has index 0, the second has index 1, and so on. Negative indices count from the end of the list, with index -1 referring to the last item.

For the list `velocities = [2, 4, 6, 8, 10]`, the indices and values are:

| Index | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Value | 2 | 4 | 6 | 8 | 10 |
| Negative index | -5 | -4 | -3 | -2 | -1 |

An individual item is accessed by writing the list name followed by the index in square brackets.

```python
velocities = [2, 4, 6, 8, 10]
print(velocities[0])
print(velocities[2])
print(velocities[-1])
```

Output:

```text
2
6
10
```

An index outside the valid range causes an error. For a list containing five items, index 5 is not a valid positive index.

Since lists are changeable, an item can be replaced using assignment. For example:

```python
readings = [4, 6, 9]
readings[1] = 7
print(readings)
```

Output:

```text
[4, 7, 9]
```

### Slicing a list

Slicing is the operation of selecting a portion of a list. The expression `values[start:stop]` produces a new list containing the items from index `start` up to, but not including, index `stop`.

If the start index is omitted, slicing begins at the first item. If the stop index is omitted, slicing continues to the end.

```python
velocities = [2, 4, 6, 8, 10]
print(velocities[1:4])
print(velocities[:3])
print(velocities[2:])
print(velocities[::2])
```

Output:

```text
[4, 6, 8]
[2, 4, 6]
[6, 8, 10]
[2, 6, 10]
```

The first expression selects items at indices 1, 2 and 3. The final expression uses a step of 2, so every second item is selected. Slicing does not change the original list.

### Appending items to a list

The method `append()` adds one item to the end of an existing list. It is especially useful for storing values calculated by a loop.

```python
readings = [2, 4, 6]
readings.append(8)
print(readings)
```

Output:

```text
[2, 4, 6, 8]
```

The method changes the list itself. It does not return the updated list as a value to assign to another variable.

**Worked example: Storing calculated displacements.** A body starts from rest and moves with an acceleration of $2\,\mathrm{m\,s^{-2}}$. Store its displacements at $t=0,1,2,3,4$ s in a list.

```python
a = 2
positions = []
for t in range(5):
    s = 0.5 * a * t * t
    positions.append(s)
print("Displacements in m:", positions)
```

Output:

```text
Displacements in m: [0.0, 1.0, 4.0, 9.0, 16.0]
```

At each iteration, the displacement is calculated and added to the end of the list. After the loop, all five values are available for further calculations.

### Using a loop with a list

A `for` loop can take values directly from a list. A separate integer index is not necessary when only the values are required.

**Worked example: Mean of measurements.** A student measures the time period of an oscillator four times. The measured values are 2.0, 2.1, 1.9 and 2.0 s. Calculate the arithmetic mean.

For $N$ measurements $T_1,T_2,\ldots,T_N$, the arithmetic mean is

$$
\overline T=\frac{T_1+T_2+\cdots+T_N}{N} \tag{6}
$$

```python
periods = [2.0, 2.1, 1.9, 2.0]
total = 0
for T in periods:
    total = total + T
mean = total / len(periods)
print("Mean period =", mean, "s")
```

Output:

```text
Mean period = 2.0 s
```

The variable `total` initially has the value zero. At each iteration, one measurement is added to it. At the end of the loop, `total` contains the sum of all measurements. Such a variable is called an accumulator. The sum is divided by the number of measurements to obtain the mean. The list is assumed to contain at least one measurement.

### Functions

When the same calculation is required at several places in a program, it is useful to write the instructions once and then use them whenever necessary.

A **function** is a named group of instructions that performs a particular task. Python provides built-in functions such as `print()`, `input()`, `int()`, `float()` and `len()`. A programmer can also define new functions using the keyword `def`.

The following program defines a function to calculate kinetic energy.

```python
def kinetic_energy(m, v):
    K = 0.5 * m * v * v
    return K

result = kinetic_energy(2, 3)
print("Kinetic energy =", result, "J")
```

Output:

```text
Kinetic energy = 9.0 J
```

In the first line, `def` indicates the beginning of the function definition. `kinetic_energy` is the function name. The names `m` and `v` in parentheses are the **parameters**. They receive the values supplied when the function is called. The function body is indented.

The instruction `return K` terminates the function call and sends the calculated value back to the calling part of the program. The function is called by writing its name followed by the required values in parentheses.

In the call `kinetic_energy(2, 3)`, the values 2 and 3 are called **arguments**. During this call, the parameter `m` receives 2 and `v` receives 3. The function calculates 9.0 and returns it. The returned value is assigned to `result` and displayed.

The body of a function is not executed simply by defining the function. It is executed when the function is called. The same function can be called repeatedly with different arguments.

```python
def force(m, a):
    return m * a

print("First force =", force(2, 3), "N")
print("Second force =", force(4, 5), "N")
```

Output:

```text
First force = 6 N
Second force = 20 N
```

The variables created within a function are normally local to that function. For example, the parameters `m` and `a` in the function `force()` are available within its body. A function can communicate its result to other parts of the program using `return`.

### Difference between `return` and `print()`

The `print()` function displays information. The `return` statement sends a value back to the caller so that it can be stored or used in another calculation. Displaying a numerical result inside a function does not automatically return that number. A function without a `return` statement giving a value returns the special value `None`.

For example, the result returned by `force(2, 3)` can be multiplied by a distance to calculate work. This would not be possible merely by printing the force inside the function.

### Worked example: Functions and loops in a physical calculation

A body has a mass of 2 kg and moves in a straight line with a constant acceleration of $2\,\mathrm{m\,s^{-2}}$ from rest. Calculate its velocity and kinetic energy at each second from 0 to 4 s.

Using equations (2) and (4), define separate functions for velocity and kinetic energy. Then call the functions within a loop for the successive times.

```python
def velocity(u, a, t):
    return u + a * t

def kinetic_energy(m, v):
    return 0.5 * m * v * v

m = 2
u = 0
a = 2
print("Time (s), Velocity (m/s), Energy (J)")
for t in range(5):
    v = velocity(u, a, t)
    K = kinetic_energy(m, v)
    print(t, v, K)
```

Output:

```text
Time (s), Velocity (m/s), Energy (J)
0 0 0.0
1 2 4.0
2 4 16.0
3 6 36.0
4 8 64.0
```

The first function calculates the velocity at a specified time. The second function receives that velocity and calculates the kinetic energy. The loop avoids rewriting either calculation for each time. This method illustrates how elementary programming can be used to apply physical laws systematically.

# Questions

## Short Answer Questions (2 Marks)

1. What is a computer program?
2. What is a Python interpreter?
3. Distinguish between interactive mode and script mode in Python.
4. What is a Python script? State its usual file extension.
5. What is the purpose of the `print()` function?
6. Define a variable in Python.
7. Explain the assignment operator with an example.
8. State any two rules for naming Python variables.
9. What is meant by the statement that Python is case-sensitive?
10. Identify the data types of `8`, `8.0` and `"8"`.
11. What is the purpose of a comment in a Python script? How is it written?
12. Write a Python expression for the force $F=ma$.
13. Name the five basic arithmetic operators `+`, `-`, `*`, `/` and `%`.
14. What is the result of `17 % 4`? Explain.
15. Find the values of `6 + 4 * 2` and `(6 + 4) * 2`.
16. Write a Python expression for $s=ut+\frac12at^2$.
17. Define a string. Give one example.
18. What is string concatenation? Give an example.
19. Predict the output of `print("ab" * 3)`.
20. Distinguish between the values of `12 + 3` and `"12" + "3"`.
21. What is the purpose of the `input()` function? What type of value does it return?
22. Why is `float(input())` useful in physics calculations?
23. Distinguish between `=` and `==` in Python.
24. What are Boolean values? Give an example of a comparison expression.
25. Explain the purpose of an `if` statement.
26. What is the importance of indentation in Python?
27. Distinguish between `if...else` and `if...elif...else` statements.
28. What is a loop? What is an iteration?
29. Write the sequence of values supplied by `range(2, 8, 2)`.
30. What is the difference between a `for` loop and a `while` loop?
31. What is an infinite loop? Give one possible cause.
32. Explain the purpose of the `break` statement.
33. Explain the purpose of the `continue` statement.
34. Define a list. Give an example.
35. For the list `a = [10, 20, 30, 40]`, find `a[0]` and `a[-1]`.
36. For the list `a = [2, 4, 6, 8, 10]`, find the result of `a[1:4]`.
37. What is the purpose of the `append()` method?
38. What is the purpose of `len()` when applied to a list?
39. Define a function in Python.
40. Distinguish between parameters and arguments of a function.
41. What is the purpose of the `return` statement?
42. Distinguish between `return` and `print()`.
43. Write a Python function that accepts a mass and returns its weight for $g=9.8\,\mathrm{m\,s^{-2}}$.

## Short Essay Questions (6 Marks)

1. Explain interactive and script modes of Python. Describe how a simple script is written, saved and executed.
2. Explain variable assignment, the rules for variable names and the integer, floating-point and string data types with examples.
3. Describe the five basic arithmetic operations in Python. Explain operator precedence and the use of parentheses with suitable examples.
4. Write a Python program that calculates the final velocity and displacement of a body moving with constant acceleration, using values of initial velocity, acceleration and time supplied in the script. Explain the instructions and give sample output.
5. Explain string concatenation and repetition. Distinguish numerical addition from string concatenation and illustrate the use of `str()` with an example.
6. Explain the use of `input()`, `int()` and `float()` with examples. Write a program to accept mass and acceleration from the user and calculate force.
7. Explain the comparison operators and `if...else` statements. Write a program to determine whether an integer is even or odd.
8. Explain the working of `if...elif...else` with a program that identifies the direction of motion of a body from the sign of its velocity.
9. Write a Python program to accept distance and time and calculate average speed only if the distance is nonnegative and the time is positive. Explain the condition used in the program.
10. Explain the `for` loop and the use of `range()`. Write a program to display the velocity of a uniformly accelerated body at each second from 0 to 5 s.
11. Explain the `while` loop. Write a program to display the displacement of a body starting from rest with constant acceleration at each second from 0 to 5 s.
12. Distinguish between `for` and `while` loops, explaining their operation with simple examples.
13. Explain the `break` and `continue` statements with suitable programs.
14. Explain the creation, indexing and slicing of lists with examples.
15. Explain how the `append()` method is used. Write a program to calculate and store the values of $v=u+at$ for five successive integer times in a list.
16. Write and explain a Python program to calculate the arithmetic mean of the readings in a nonempty list using a `for` loop.
17. Explain the definition and calling of a function in Python. Illustrate the use of parameters, arguments and `return` with a program for calculating kinetic energy.
18. Write a Python function to calculate gravitational potential energy $U=mgh$. Call the function for two different heights and display the results with units. Explain how the returned values are used.
19. Write a program containing a function that returns the displacement of a uniformly accelerated body for given values of $u$, $a$ and $t$. Use a loop to display the displacements at five successive times.
20. Trace the execution of the following program and write its output. Explain the effect of `continue` and `append()`.

    ```python
    values = []
    for n in range(1, 6):
        if n % 2 == 0:
            continue
        values.append(n * n)
    print(values)
    ```

## Essay Questions (12 Marks)

1. Explain variables, basic data types, arithmetic operators and the order of operations in Python. Write a program to accept the mass and speed of a body, calculate its kinetic energy and display the result only if the supplied mass is positive and speed is nonnegative. Explain the program with a sample run.
2. Explain the use of conditional statements and loops in Python with suitable examples. Write a program using a `while` loop to calculate the velocity of a body starting from rest at successive integer times. Use `break` to stop the calculation when the velocity first reaches or exceeds a specified value. Explain the program and give sample output.
3. Explain list creation, indexing, slicing and appending. Write a Python program to calculate and store displacements of a uniformly accelerated body at successive integer times, display the first and last calculated displacements and select the first three values using slicing. Explain the program with a sample output.
4. Explain functions, parameters, arguments and return statements. Write a program using separate functions for velocity and kinetic energy to display these quantities for a uniformly accelerated body at successive integer times. Explain the function calls, the loop and the output using a suitable numerical example.
