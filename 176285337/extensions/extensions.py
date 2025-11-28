s = input("File name: ").strip().lower()

if "." in s:
    last = s.rsplit(".", 1)[-1]
else:
    last = ""

if last == "gif":
    print("image/gif")
elif last in ["jpg", "jpeg"]:
    print("image/jpeg")
elif last == "png":
    print("image/png")
elif last == "pdf":
    print("application/pdf")
elif last == "txt":
    print("text/plain")
elif last == "zip":
    print("application/zip")
else:
    print("application/octet-stream")
