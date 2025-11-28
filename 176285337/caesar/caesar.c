#include <cs50.h>
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>


int main(int argc, string arg[])
{

    if (argc != 2)
    {
        printf("Usage: ./caesar key\n");
        return 1;
    }

    for (int i = 0; arg[1][i] != '\0'; i++)
    {
        if (!isdigit(arg[1][i]))
        {
            printf("Usage: ./caesar key\n");
            return 1;
        }
    }

    int key = atoi(arg[1]);
    string text = get_string("Enter text:");
    printf("ciphertext:");

    for (int i = 0; text[i] != '\0'; i++)
    {
        char c = text[i];

        if (isupper(c))
        {
            printf("%c", ((c - 'A' + key) % 26) + 'A');
        }
        else if (islower(c))
        {
            printf("%c", ((c - 'a' + key) % 26) + 'a');
        }

        else
        {
            printf("%c", c);
        }
    }
    printf("\n");
    return 0;
}
