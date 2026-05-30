import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;

class Server {
    public static void main(String[] args) {

        try {

            ServerSocket serverSocket = new ServerSocket(5000);

            System.out.println("Server is waiting for connection...");

            Socket socket = serverSocket.accept();

            System.out.println("Client connected");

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

                String clientMessage = in.readLine();

                System.out.println("Client: " + clientMessage);

                System.out.print("Server: ");
                String serverMessage = console.readLine();

                out.println(serverMessage);
            }

        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}