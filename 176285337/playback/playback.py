n = input("Enter text:")

s = ""

for ch in n:
    if ch == " ":
        s = s+"..."
    else:
       s = s+ch


print(s)
