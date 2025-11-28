import random
def main():
    l=get_level()
    if l==1:
        i=0
        while i!=10:
            a=random.randint(0,9)
            b=random.randint(0,9)
            c=a+b
            print(a + b = )
            d=input()
            if d<







def get_level():
    while True:
        try:
            level=int(input(("Level:")))
            if level>0 and level<4:
                return level
                break
        except ValueError:
            pass








if __name__ == "__main__":
    main()
