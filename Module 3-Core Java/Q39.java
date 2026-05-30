import java.lang.reflect.Method;
import java.lang.reflect.Parameter;

class Test {

    public void display(String message, int number) {
        System.out.println("Message: " + message);
        System.out.println("Number: " + number);
    }
}

class Q39 {
    public static void main(String[] args) {

        try {

            Class<?> cls = Class.forName("Test");

            Object obj = cls.getDeclaredConstructor().newInstance();

            Method[] methods = cls.getDeclaredMethods();

            for(Method method : methods) {

                System.out.println("Method Name: " + method.getName());

                Parameter[] params = method.getParameters();

                for(Parameter p : params) {
                    System.out.println(
                        "Parameter: " +
                        p.getType().getSimpleName()
                    );
                }

                method.invoke(obj, "Hello", 100);
            }

        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}