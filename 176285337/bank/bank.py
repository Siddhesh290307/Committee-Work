s = input("Greeting: ").strip()

words = s.split()  # Split on any whitespace, not just space

if len(words) > 0:
    first = words[0]
else:
    first = ""

if first.lower() == "hello":
    print("$0")
elif first.lower().startswith("h"):
    print("$20")
else:
    print("$100")

