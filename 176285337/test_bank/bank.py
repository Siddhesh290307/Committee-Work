


def main():
    s = input("Greeting: ").strip()
    a=value(s)
    print("$",a, sep="")


def value(greeting):
    words = greeting.split()

    if len(words) > 0:
        first = words[0]
    else:
        first = ""

    if first.lower() == "hello":
        return 0
    elif first.lower().startswith("h"):
        return 20
    else:
        return 100




if __name__ == "__main__":
    main()
