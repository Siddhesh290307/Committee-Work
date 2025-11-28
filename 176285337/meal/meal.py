def convert(s):
    parts=s.split(":")
    hour=float(parts[0])
    time=float(parts[1])
    minute=float(time/60)
    total=minute+hour
    return total



def main():
    s=input("What time is it?").strip()
    total=convert(s)



    if total>6.9 and total<11.1:
        print("breakfast time")

    elif total>11.9 and total<15.1:
        print("lunch time")
    elif total>16.9 and total<22.1:
        print("dinner time")








if __name__ == "__main__":
    main()
