import java.util.Scanner;

class Q20 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter first integer: ");
        int a = sc.nextInt();

        System.out.print("Enter second integer: ");
        int b = sc.nextInt();

        try {
            int result = a / b;
            System.out.println("Result = " + result);
        }
        catch(ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }

        sc.close();
    }
}