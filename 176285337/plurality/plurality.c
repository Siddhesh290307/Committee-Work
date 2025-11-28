#include <cs50.h>
#include <stdio.h>
#include <string.h>

void vote(int a, string s[]);

int main()
{
    string s1[] = {"Alice", "Bob", "Charlie"};
    printf("%s %s %s", s1[0], s1[1], s1[2]);
    printf("\n");
    int n = get_int("Enter number of votes:");

    vote(n, s1);
    return 0;
}

void vote(int a, string s[])
{
    string s2[a];

    for (int i = 0; i < a; i++)
    {

        s2[i] = get_string("Vote:\n");
    }

    int a1 = 0, b = 0, c = 0;
    for (int i = 0; i < a; i++)
    {
        if (strcmp(s2[i], s[0]) == 0)
        {
            a1++;
        }
        else if (strcmp(s2[i], s[1]) == 0)
        {
            b++;
        }
        else if (strcmp(s2[i], s[2]) == 0)
        {
            c++;
        }
    }
    if (a1 > b)
    {
        if (a1 > c)
        {
            printf("Alice wins");
        }
        else if (c > a1)
        {
            printf("Charlie Wins");
        }
    }
    else if (b > a1)
    {
        if (b > c)
        {
            printf("Bob wins");
        }
        else if (c > b)
        {
            printf("Charlie wins");
        }
    }
    else if
    printf("\n");
}
