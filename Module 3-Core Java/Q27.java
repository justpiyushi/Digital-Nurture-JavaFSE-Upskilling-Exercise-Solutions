import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Q27 {
    public static void main(String[] args) {

        List<String> list = new ArrayList<>();

        list.add("Banana");
        list.add("Apple");
        list.add("Orange");
        list.add("Mango");

        Collections.sort(list, (a, b) -> a.compareTo(b));

        System.out.println("Sorted List:");

        for(String s : list) {
            System.out.println(s);
        }
    }
}