import java.util.Random;
import java.util.Scanner;

class Q10 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Random rand = new Random();

        int number = rand.nextInt(100) + 1;
        int guess;

        do {
            System.out.print("Enter your guess: ");
            guess = sc.nextInt();

            if(guess > number) {
                System.out.println("Too high!");
            }
            else if(guess < number) {
                System.out.println("Too low!");
            }
            else {
                System.out.println("Correct guess!");
            }

        } while(guess != number);

        sc.close();
    }
}