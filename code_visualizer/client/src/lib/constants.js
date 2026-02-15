export const BOILERPLATE_CODE = {
    python: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1

if __name__ == "__main__":
    my_list = [1, 3, 5, 7, 9, 11, 13]
    target_val = 7
    result = binary_search(my_list, target_val)
    print(f"Index of {target_val}: {result}")
`,
    cpp: `#include <iostream>
#include <vector>

int main() {
    std::cout << "Hello from C++ (Showcase Mode - Visualization not supported yet)" << std::endl;
    return 0;
}
`,
    java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java (Showcase Mode - Visualization not supported yet)");
    }
}
`,
    c: `#include <stdio.h>

int main() {
    printf("Hello from C (Showcase Mode - Visualization not supported yet)\\n");
    return 0;
}
`
};
