#include <iostream>
using namespace std;
int main() {
    int n;
    long long factorial = 1; // Use long long to handle larger factorials

    cout << "Enter a non-negative integer: ";
    cin >> n;

    if (n < 0) {
        cout << "Factorial is not defined for negative numbers." << endl;
    } else if (n == 0) {
        cout << "Factorial of 0 = 1" << endl;
    } else {
        for (int i = 1; i <= n; ++i) {
            factorial *= i;
        }
        std::cout << "Factorial of " << n << " = " << factorial << endl;
    }

    return 0;
}