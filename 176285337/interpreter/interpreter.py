s = input("Expression: ").strip()

parts = s.split()

if len(parts) == 3:
    try:
        x = float(parts[0])
        operator = parts[1]
        z = float(parts[2])

        match operator:
            case "+":
                print(x + z)
            case "-":
                print(x - z)
            case "*":
                print(x * z)
            case "/":
                if z != 0:
                    print(x / z)
                else:
                    print("Error: Division by zero.")
            case _:
                print("Invalid operator.")
    except ValueError:
        print("Invalid number format.")
else:
    print("Invalid expression format. Use: number operator number")
