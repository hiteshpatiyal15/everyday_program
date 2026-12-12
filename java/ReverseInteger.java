public class ReverseInteger {
    public static int reverseInteger(int number) {
        int reverseNumber = 0;
        int lastDigit;
        while (number != 0) {
            lastDigit = number % 10;
            reverseNumber = reverseNumber * 10 + lastDigit;
            number /= 10;
        }
        return reverseNumber;
    }

    public static void main(String[] args) {
        int originalNumber = -321;
        System.out.println("Original number is: " + originalNumber);
        System.out.println("Reverse of original number is: " + reverseInteger(originalNumber));
    }
}
