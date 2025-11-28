#include <stdio.h>

int main(void)
{
    int n;

    printf("Height:");
    scanf("%d", &n);

    while (n <= 0)
    {
        printf("Invalid number: ");
        scanf("%d", &n);
    }

    int i, j;
    for (i = 0; i < n; i++)
    {
        for (j = 0; j < n; j++)
        {
            if (j >= n - i - 1)
            {
                printf("#");
            }
            else
                printf(" ");
        }
        printf("\n");
    }
}
