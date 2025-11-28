total=float(0.00)
while True:
    try:
        s = input("Item: ").title()
        items = {"Baja Taco": 4.25, "Burrito": 7.50, "Bowl": 8.50, "Nachos": 11.00, "Quesadilla": 8.50,
                 "Super Burrito": 8.50, "Super Quesadilla": 9.50, "Taco": 3.00, "Tortilla Salad": 8.00}

        for ch in items:
            if s == ch:
                total = total+float(items[ch])
                print(f"${total:.2f}")
    except EOFError:
        print()
        break
