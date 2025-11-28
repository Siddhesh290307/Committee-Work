#include <cs50.h>
#include <stdio.h>

int main(void)
{

    for (int i = 0; i < 26; i++)
    {
    }
    string s1 = get_string("Player 1:");
    string s2 = get_string("Player 2:");

    int count = 0;
    int count1 = 0;

    for (int i = 0; s1[i] != '\0'; i++)
    {
        if (s1[i] == 'a' || s1[i] == 'A')
        {
            count = count + 1;
        }
        if (s1[i] == 'b' || s1[i] == 'B')
        {
            count = count + 3;
        }
        if (s1[i] == 'c' || s1[i] == 'C')
        {
            count = count + 3;
        }
        if (s1[i] == 'd' || s1[i] == 'D')
        {
            count = count + 2;
        }
        if (s1[i] == 'e' || s1[i] == 'E')
        {
            count = count + 1;
        }
        if (s1[i] == 'f' || s1[i] == 'F')
        {
            count = count + 4;
        }
        if (s1[i] == 'g' || s1[i] == 'G')
        {
            count = count + 2;
        }
        if (s1[i] == 'h' || s1[i] == 'H')
        {
            count = count + 4;
        }
        if (s1[i] == 'i' || s1[i] == 'I')
        {
            count = count + 1;
        }
        if (s1[i] == 'j' || s1[i] == 'J')
        {
            count = count + 8;
        }
        if (s1[i] == 'k' || s1[i] == 'K')
        {
            count = count + 5;
        }
        if (s1[i] == 'l' || s1[i] == 'L')
        {
            count = count + 1;
        }
        if (s1[i] == 'm' || s1[i] == 'M')
        {
            count = count + 3;
        }
        if (s1[i] == 'n' || s1[i] == 'N')
        {
            count = count + 1;
        }
        if (s1[i] == 'o' || s1[i] == 'O')
        {
            count = count + 1;
        }
        if (s1[i] == 'p' || s1[i] == 'P')
        {
            count = count + 3;
        }
        if (s1[i] == 'q' || s1[i] == 'Q')
        {
            count = count + 10;
        }
        if (s1[i] == 'r' || s1[i] == 'R')
        {
            count = count + 1;
        }
        if (s1[i] == 's' || s1[i] == 'S')
        {
            count = count + 1;
        }
        if (s1[i] == 't' || s1[i] == 'T')
        {
            count = count + 1;
        }
        if (s1[i] == 'u' || s1[i] == 'U')
        {
            count = count + 1;
        }
        if (s1[i] == 'v' || s1[i] == 'V')
        {
            count = count + 4;
        }
        if (s1[i] == 'w' || s1[i] == 'W')
        {
            count = count + 4;
        }
        if (s1[i] == 'x' || s1[i] == 'X')
        {
            count = count + 8;
        }
        if (s1[i] == 'y' || s1[i] == 'Y')
        {
            count = count + 4;
        }
        if (s1[i] == 'z' || s1[i] == 'Z')
        {
            count = count + 10;
        }
    }
    for (int i = 0; s2[i] != '\0'; i++)
    {
        if (s2[i] == 'a' || s2[i] == 'A')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'b' || s2[i] == 'B')
        {
            count1 = count1 + 3;
        }
        if (s2[i] == 'c' || s2[i] == 'C')
        {
            count1 = count1 + 3;
        }
        if (s2[i] == 'd' || s2[i] == 'D')
        {
            count1 = count1 + 2;
        }
        if (s2[i] == 'e' || s2[i] == 'E')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'f' || s2[i] == 'F')
        {
            count1 = count1 + 4;
        }
        if (s2[i] == 'g' || s2[i] == 'G')
        {
            count1 = count1 + 2;
        }
        if (s2[i] == 'h' || s2[i] == 'H')
        {
            count1 = count1 + 4;
        }
        if (s2[i] == 'i' || s2[i] == 'I')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'j' || s2[i] == 'J')
        {
            count1 = count1 + 8;
        }
        if (s2[i] == 'k' || s2[i] == 'K')
        {
            count1 = count1 + 5;
        }
        if (s2[i] == 'l' || s2[i] == 'L')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'm' || s2[i] == 'M')
        {
            count1 = count1 + 3;
        }
        if (s2[i] == 'n' || s2[i] == 'N')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'o' || s2[i] == 'O')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'p' || s2[i] == 'P')
        {
            count1 = count1 + 3;
        }
        if (s2[i] == 'q' || s2[i] == 'Q')
        {
            count1 = count1 + 10;
        }
        if (s2[i] == 'r' || s2[i] == 'R')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 's' || s2[i] == 'S')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 't' || s2[i] == 'T')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'u' || s2[i] == 'U')
        {
            count1 = count1 + 1;
        }
        if (s2[i] == 'v' || s2[i] == 'V')
        {
            count1 = count1 + 4;
        }
        if (s2[i] == 'w' || s2[i] == 'W')
        {
            count1 = count1 + 4;
        }
        if (s2[i] == 'x' || s2[i] == 'X')
        {
            count1 = count1 + 8;
        }
        if (s2[i] == 'y' || s2[i] == 'Y')
        {
            count1 = count1 + 4;
        }
        if (s2[i] == 'z' || s2[i] == 'Z')
        {
            count1 = count1 + 10;
        }
    }

    if (count > count1)
    {
        printf("\nPlayer 1 wins\n");
    }
    else if (count1 > count)
    {
        printf("\nPlayer 2 wins\n");
    }
    else
        printf("\nIt's a tie\n");
}
