months = {
    "January": 1,
    "February": 2,
    "March": 3,
    "April": 4,
    "May": 5,
    "June": 6,
    "July": 7,
    "August": 8,
    "September": 9,
    "October": 10,
    "November": 11,
    "December": 12
}

while True:
    try:
        date = input("Date: ").strip()


        if "/" in date:
            parts = date.split("/")
            month = int(parts[0])
            day = int(parts[1])
            year = int(parts[2])


        else:
            for month_name in months:
                if date.startswith(month_name):
                    parts = date.replace(",", "").split()
                    month = months[month_name]
                    day = int(parts[1])
                    year = int(parts[2])
                    break

            else:
                raise ValueError




        if 1 <= month <= 12 and 1 <= day <= 31:
            print(f"{year:04}-{month:02}-{day:02}")
            break
        else:
            raise ValueError

    except (ValueError, IndexError):
        continue
