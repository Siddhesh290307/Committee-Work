#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string a = get_string("Enter text:");
    int l1 = 0;
    int s1 = 0;
    int a1 = 0;

    for (int i = 0; a[i] != '\0'; i++)
    {
        if (a[i] == ' ' || a[i] == '?' || a[i] == '.' || a[i] == '!' || a[i] == ',')
        {
            l1++;
        }
        else if (a[i] == '?' || a[i] == '.' || a[i] == '!')
        {
            s1++;
        }
        else if ((a[i] >= 'a' && a[i] <= 'z') || (a[i] >= 'A' && a[i] <= 'Z'))
        {
            a1++;
        }
    }
    int s = (s1 / l1) * 100;
    int l = (a1 / l1) * 100;

    float index = (0.0588 * l) - (0.296 * s) - 15.8;

    if (index < 1)
    {
        printf("Before Grade 1");
    }
    if (index >= 1 && index <= 2)
    {
        printf("Grade 2");
    }
    if (index > 2 && index <= 3)
    {
        printf("Grade 3");
    }
    if (index > 3 && index <= 5)
    {
        printf("Grade 5");
    }
    if (index > 5 && index <= 7)
    {
        printf("Grade 7");
    }
    if (index > 7 && index <= 8)
    {
        printf("Grade 8");
    }
    if (index > 8 && index <= 9)
    {
        printf("Grade 9");
    }
    if (index > 9 && index <= 10)
    {
        printf("Grade 10");
    }
    if (index >= 16)
    {
        printf("Grade 16+");
    }
}
