a=input("camelCase:").strip()

s=""
for ch in a:
    if ch>="A" and ch<="Z":
        s=s+"_"+ch.lower()
    else:
        s=s+ch

print("snake_case:"+ s)



