def main():
        s = input("Input:")
        a=shorten(s)
        print("Output:", a)



def shorten(s):
        n = ""
        for ch in s:
            if ch == "a" or ch == "e" or ch == "i" or ch == "o" or ch == "u":
                n = n
            elif ch == "A" or ch == "E" or ch == "I" or ch == "O" or ch == "U":
                n = n
            else:
                n = n+ch
        return n



if __name__ == "__main__":
    main()
