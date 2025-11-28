import sys
import csv

if len(sys.argv) != 2:
    print("Usage: python script.py before.csv")
    sys.exit(1)

input_filename = sys.argv[1]

try:
    with open(input_filename, "r") as infile:
        reader = csv.reader(infile)
        header = next(reader)  # Skip header if present

        with open("after.csv", "w", newline='') as outfile:
            writer = csv.writer(outfile)
            writer.writerow(["first", "last", "house"]) 

            for name, house in reader:
                last, first = name.strip().split(", ")
                writer.writerow([first, last, house])

except FileNotFoundError:
    print(f"Could not read {input_filename}")
    sys.exit(1)

sys.exit(0)
