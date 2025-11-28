#include <stdio.h>

int main(void)
{
    int n;
    int count = 0;
    printf("Change owed:");
    scanf("%d", &n);

    while (n < 0)
    {
        printf("Invalid number.Enter again:");
        scanf("%d", &n);
    }
    if (n == 0)
    {
        printf("No change owed");
    }
    count += (n / 25);
    n = n % 25;

    count += (n / 10);
    n = n % 10;

    count += (n / 5);
    n = n % 5;

    count += n;

    printf("\n %d", count);
}
