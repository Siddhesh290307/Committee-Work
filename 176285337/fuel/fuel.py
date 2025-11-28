while True:
    try:
        s = input("Fraction: ").strip()

        x, y = map(int, s.split('/'))
        percentage = round((x / y) * 100)


        if percentage > 100:
            continue


        if percentage <= 1:
            print("E")
        elif percentage >= 99:
            print("F")
        else:
            print(f"{percentage}%")
        break

    except ValueError:
        pass
    except ZeroDivisionError:
        pass
