amountdue=50

while amountdue>0:
    print("Amount due:",amountdue)
    insertcoin=int(input("Insert coin: "))
    if insertcoin==5 or insertcoin==10 or insertcoin==25:
        amountdue=amountdue-insertcoin
    else: amountdue=amountdue


if amountdue==0:
    print("Change owed: 0")

else:
    changeowed=0-amountdue
    print("Change owed:",changeowed)


