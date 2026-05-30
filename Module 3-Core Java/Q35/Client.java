import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.Socket;

class Client {
    public static void main(String[] args) {

        try {

            Socket socket = new Socket("localhost", 5000);

            BufferedReader in =
                new BufferedReader(
                    new InputStreamReader(socket.getInputStream())
                );

            PrintWriter out =
                new PrintWriter(socket.getOutputStream(), true);

            BufferedReader console =
                new BufferedReader(
                    new InputStreamReader(System.in)
                );

            while(true) {

                System.out.print("Client: ");
                String clientMessage = console.readLine();

                out.println(clientMessage);

                String serverMessage = in.readLine();

                System.out.println("Server: " + serverMessage);
            }

        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}