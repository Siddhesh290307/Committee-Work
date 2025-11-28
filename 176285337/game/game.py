import random

while True:
    try:
        n=int(input("Level: "))
        if(n>0):
            break
    except ValueError:
        pass
    

a=random.randint(1,n)

while True:
    try:
        b=int(input("Guess:"))
        if(b>a):
            print("Too large!")
        elif(b<a):
            print("Too small!")
        else:
            print("Just right!")
            break
    except ValueError:
        pass


