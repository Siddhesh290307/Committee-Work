groc={}
while True:
    try:
        s=input().upper()
        if s in groc:
            groc[s]+=1
        else:
            groc[s]=1
    except EOFError:
        print()
        break


for ch in sorted(groc):
    print(groc[ch],ch)




