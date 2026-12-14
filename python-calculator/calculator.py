"""
Simple Calculator with Error Handling
-------------------------------------
A class project that teaches:
- input() and converting text to numbers with float()
- if / elif / else to choose the operation
- try / except to handle wrong input
- while True + break to keep the program running until the user quits
"""


def calculate(num1, num2, operator):
    """Return the result of num1 (operator) num2."""
    if operator == "+":
        return num1 + num2
    elif operator == "-":
        return num1 - num2
    elif operator == "*":
        return num1 * num2
    elif operator == "/":
        return num1 / num2  # may raise ZeroDivisionError
    else:
        raise ValueError("Unknown operator")


def show_result(value):
    """Print whole numbers without .0 (5.0 -> 5)."""
    if value.is_integer():
        value = int(value)
    print("Result =", value)


def main():
    print("=" * 34)
    print("        Simple Calculator")
    print("=" * 34)
    print("Operators: +  -  *  /")
    print("Type q at any time to quit.\n")

    while True:
        first = input("Enter the first number: ")
        if first.strip().lower() == "q":
            break

        operator = input("Enter an operator (+ - * /): ").strip()
        if operator.lower() == "q":
            break

        second = input("Enter the second number: ")
        if second.strip().lower() == "q":
            break

        try:
            num1 = float(first)
            num2 = float(second)
            if operator not in ["+", "-", "*", "/"]:
                print("Please choose one of these operators: + - * /\n")
                continue
            show_result(calculate(num1, num2, operator))
        except ValueError:
            print("Please enter numbers only!")
        except ZeroDivisionError:
            print("You cannot divide by zero!")

        print()  # empty line between calculations

    print("\nGoodbye! Thanks for using the calculator.")


if __name__ == "__main__":
    main()
