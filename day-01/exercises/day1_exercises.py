
# DAY 1 - PROGRAMMING FUNDAMENTALS AND PROBLEM SOLVING

# 1. Reverse a string
def reverse_string(text):
    return text[::-1]
print("1. Reverse:", reverse_string("Python"))

# 2. Check palindrome
def is_palindrome(text):
    text = text.lower().replace(" ", "")
    return text == text[::-1]
print("2. Palindrome:", is_palindrome("madam"))

# 3. Find largest number
def find_largest(numbers):
    if not numbers:
        raise ValueError("List cannot be empty")

    largest = numbers[0]
    for number in numbers:
        if number > largest:
            largest = number
    return largest
print("3. Largest:", find_largest([10, 25, 5, 40, 15]))

# 4. Find second-largest distinct number
def second_largest(numbers):
    unique_numbers = list(set(numbers))

    if len(unique_numbers) < 2:
        return None

    largest = unique_numbers[0]
    second = None

    for number in unique_numbers:
        if number > largest:
            second = largest
            largest = number
        elif number < largest:
            if second is None or number > second:
                second = number

    return second
print("4. Second Largest:", second_largest([10, 25, 5, 40, 15]))

# 5. Remove duplicates from a list
def remove_duplicates(numbers):
    result = []

    for number in numbers:
        if number not in result:
            result.append(number)

    return result
print("5. Remove Duplicates:", remove_duplicates([1, 2, 2, 3, 4, 4]))

# 6. Find missing number from 1 to n
def find_missing_number(numbers, n):
    expected_sum = n * (n + 1) // 2
    actual_sum = sum(numbers)
    return expected_sum - actual_sum
print("6. Missing Number:", find_missing_number([1, 2, 4, 5], 5))

# 7. Find duplicate numbers
def find_duplicates(numbers):
    seen = set()
    duplicates = set()

    for number in numbers:
        if number in seen:
            duplicates.add(number)
        else:
            seen.add(number)

    return sorted(duplicates)
print("7. Duplicates:", find_duplicates([1, 2, 3, 2, 4, 1]))

# 8. Character frequency
def character_frequency(text):
    frequency = {}

    for character in text:
        if character != " ":
            frequency[character] = frequency.get(character, 0) + 1

    return frequency
print("8. Character Frequency:", character_frequency("programming"))

# 9. First non-repeating character
def first_non_repeating(text):
    frequency = character_frequency(text)

    for character in text:
        if character != " " and frequency[character] == 1:
            return character

    return None
print("9. First Non-Repeating:", first_non_repeating("swiss"))


# 10. Merge two sorted arrays without using sort()
def merge_sorted_arrays(first, second):
    result = []
    i = 0
    j = 0

    while i < len(first) and j < len(second):
        if first[i] <= second[j]:
            result.append(first[i])
            i += 1
        else:
            result.append(second[j])
            j += 1

    result.extend(first[i:])
    result.extend(second[j:])

    return result
print("10. Merge Arrays:", merge_sorted_arrays([1, 3, 5], [2, 4, 6]))


# 11. Find common elements
def common_elements(first, second):
    result = []

    for item in first:
        if item in second and item not in result:
            result.append(item)

    return result
print("11. Common Elements:", common_elements([1, 2, 3], [2, 3, 4]))


# 12. Stack implementation
class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.items:
            return None
        return self.items.pop()

    def peek(self):
        if not self.items:
            return None
        return self.items[-1]

    def display(self):
        return self.items
if __name__ == "__main__":

    stack = Stack()
    stack.push(10)
    stack.push(20)
    print("12. Stack:", stack.display())
    print("    Stack Pop:", stack.pop())

# 13. Queue implementation
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if not self.items:
            return None
        return self.items.pop(0)

    def display(self):
        return self.items
if __name__ == "__main__":
    queue = Queue()
    queue.enqueue(10)
    queue.enqueue(20)
    print("13. Queue:", queue.display())
    print("    Queue Dequeue:", queue.dequeue())

# 14. Maximum subarray sum (Kadane's algorithm)
def maximum_subarray_sum(numbers):
    if not numbers:
        raise ValueError("List cannot be empty")

    current_sum = numbers[0]
    maximum_sum = numbers[0]

    for number in numbers[1:]:
        current_sum = max(number, current_sum + number)
        maximum_sum = max(maximum_sum, current_sum)

    return maximum_sum
print("14. Maximum Subarray Sum:", maximum_subarray_sum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))

# 15. Bubble sort without built-in sorting
def bubble_sort(numbers):
    result = numbers.copy()
    n = len(result)

    for i in range(n):
        swapped = False

        for j in range(0, n - i - 1):
            if result[j] > result[j + 1]:
                result[j], result[j + 1] = result[j + 1], result[j]
                swapped = True

        if not swapped:
            break

    return result
print("15. Bubble Sort:", bubble_sort([5, 2, 8, 1, 3]))



    

    
    
