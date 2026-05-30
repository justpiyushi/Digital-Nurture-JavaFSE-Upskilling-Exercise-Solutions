import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

class StudentDAO {

    String url = "jdbc:mysql://localhost:3306/testdb";
    String user = "root";
    String password = "root";

    void insertStudent(int id, String name, int age) {

        try {

            Connection con = DriverManager.getConnection(url, user, password);

            String query = "INSERT INTO students VALUES (?, ?, ?)";

            PreparedStatement ps = con.prepareStatement(query);

            ps.setInt(1, id);
            ps.setString(2, name);
            ps.setInt(3, age);

            ps.executeUpdate();

            System.out.println("Student inserted successfully");

            con.close();
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }

    void updateStudent(int id, String name) {

        try {

            Connection con = DriverManager.getConnection(url, user, password);

            String query = "UPDATE students SET name = ? WHERE id = ?";

            PreparedStatement ps = con.prepareStatement(query);

            ps.setString(1, name);
            ps.setInt(2, id);

            ps.executeUpdate();

            System.out.println("Student updated successfully");

            con.close();
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}

class Q32 {
    public static void main(String[] args) {

        StudentDAO dao = new StudentDAO();

        dao.insertStudent(1, "Piyush", 20);

        dao.updateStudent(1, "Rahul");
    }
}