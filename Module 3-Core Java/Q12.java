class Q12 {

    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }

    public static void main(String[] args) {

        Q12 obj = new Q12();

        System.out.println("Sum of two integers: " + obj.add(10, 20));
        System.out.println("Sum of two doubles: " + obj.add(5.5, 4.5));
        System.out.println("Sum of three integers: " + obj.add(1, 2, 3));
    }
}