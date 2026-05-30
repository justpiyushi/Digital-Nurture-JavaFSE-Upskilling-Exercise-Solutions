import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

class Q22 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a string: ");
        String str = sc.nextLine();

        try {
            FileWriter fw = new FileWriter("output.txt");

            fw.write(str);

            fw.close();

            System.out.println("Data written to output.txt successfully");
        }
        catch(IOException e) {
            System.out.println("An error occurred");
        }

        sc.close();
    }
}