import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

class BankDAO {

    String url = "jdbc:mysql://localhost:3306/testdb";
    String user = "root";
    String password = "root";

    void transfer(int fromAccount, int toAccount, double amount) {

        try {

            Connection con = DriverManager.getConnection(url, user, password);

            con.setAutoCommit(false);

            String debitQuery =
                "UPDATE accounts SET balance = balance - ? WHERE id = ?";

            PreparedStatement debitStmt =
                con.prepareStatement(debitQuery);

            debitStmt.setDouble(1, amount);
            debitStmt.setInt(2, fromAccount);

            debitStmt.executeUpdate();

            String creditQuery =
                "UPDATE accounts SET balance = balance + ? WHERE id = ?";

            PreparedStatement creditStmt =
                con.prepareStatement(creditQuery);

            creditStmt.setDouble(1, amount);
            creditStmt.setInt(2, toAccount);

            creditStmt.executeUpdate();

            con.commit();

            System.out.println("Transaction successful");

            con.close();
        }
        catch(Exception e) {
            System.out.println("Transaction failed");

            try {
                Connection con =
                    DriverManager.getConnection(url, user, password);

                con.rollback();
            }
            catch(Exception ex) {
                System.out.println(ex);
            }
        }
    }
}

class Q33 {
    public static void main(String[] args) {

        BankDAO dao = new BankDAO();

        dao.transfer(1, 2, 5000);
    }
}